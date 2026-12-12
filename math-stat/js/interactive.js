/**
 * interactive.js — 7 Lab Simulator Interaktif untuk Statistika Matematika
 */

function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 640;
    const height = 270;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, width, height };
}

function drawAxes(ctx, pad, width, height, xLabel, yLabel) {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, height - pad.bottom);
    ctx.lineTo(width - pad.right, height - pad.bottom);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '11px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(xLabel, (pad.left + width - pad.right) / 2, height - 6);
    ctx.save();
    ctx.translate(14, (pad.top + height - pad.bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();
}

function normPDF(x, mu = 0, sig = 1) {
    const z = (x - mu) / sig;
    return Math.exp(-0.5 * z * z) / (sig * Math.sqrt(2 * Math.PI));
}

function normCDF(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989423 * Math.exp(-x * x / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return x > 0 ? 1 - p : p;
}

function fact(n) {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-ms-taylor': return renderTaylorLab(container);
        case 'lab-ms-pdfcdf': return renderPdfCdfLab(container);
        case 'lab-ms-mgf': return renderMgfLab(container);
        case 'lab-ms-families': return renderFamiliesLab(container);
        case 'lab-ms-joint': return renderJointLab(container);
        case 'lab-ms-mle': return renderMleLab(container);
        case 'lab-ms-hypothesis': return renderHypothesisLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Taylor / Maclaurin Lab
function renderTaylorLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Orde Polinomial Maclaurin (N): <strong id="tay-n-val">2</strong>
                <input type="range" id="tay-n" min="1" max="7" value="2">
            </label>
        </div>
        <canvas class="lab-canvas" id="tay-canvas"></canvas>
        <div class="lab-stats" id="tay-stats"></div>
    `;
    const nEl = container.querySelector('#tay-n');
    const canvas = container.querySelector('#tay-canvas');
    const statsEl = container.querySelector('#tay-stats');

    function approxExp(x, N) {
        let sum = 0;
        for (let k = 0; k <= N; k++) sum += Math.pow(x, k) / fact(k);
        return sum;
    }

    function update() {
        const N = +nEl.value;
        container.querySelector('#tay-n-val').textContent = N;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (-2 s/d +2,5)', 'f(x)');

        const xMin = -2, xMax = 2.5, yMin = -1, yMax = 12;
        const mapX = x => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
        const mapY = y => height - pad.bottom - ((y - yMin) / (yMax - yMin)) * plotH;

        // Exact e^x
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
            const x = xMin + (i / 90) * (xMax - xMin);
            const y = Math.exp(x);
            i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();

        // Taylor approx
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
            const x = xMin + (i / 90) * (xMax - xMin);
            const y = approxExp(x, N);
            i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();
        ctx.setLineDash([]);

        const errAt2 = Math.abs(Math.exp(2) - approxExp(2, N));
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#059669">Kurva Asli eˣ</span>
            <span class="badge-dot" style="--dot:#f59e0b">Polinomial Maclaurin Orde-${N} | Galat di x=2: <strong>${errAt2.toFixed(4)}</strong></span>
        `;
    }

    nEl.addEventListener('input', update);
    update();
}

// 2. PDF vs CDF Area Lab
function renderPdfCdfLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Batas Bawah (a): <strong id="pdf-a-val">-1.0</strong>
                <input type="range" id="pdf-a" min="-3" max="2.5" step="0.1" value="-1.0">
            </label>
            <label>Batas Atas (b): <strong id="pdf-b-val">1.0</strong>
                <input type="range" id="pdf-b" min="-2.5" max="3" step="0.1" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="pdf-canvas"></canvas>
        <div class="lab-stats" id="pdf-stats"></div>
    `;
    const aEl = container.querySelector('#pdf-a');
    const bEl = container.querySelector('#pdf-b');
    const canvas = container.querySelector('#pdf-canvas');
    const statsEl = container.querySelector('#pdf-stats');

    function update() {
        let a = +aEl.value;
        let b = +bEl.value;
        if (a > b) { b = a; bEl.value = b; }
        container.querySelector('#pdf-a-val').textContent = a.toFixed(1);
        container.querySelector('#pdf-b-val').textContent = b.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Nilai X (Standar Normal)', 'Densitas f(x)');

        const xMin = -3.5, xMax = 3.5, yMax = 0.45;
        const mapX = x => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
        const mapY = y => height - pad.bottom - (y / yMax) * plotH;

        // Shaded integral area [a, b]
        ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
        ctx.beginPath();
        ctx.moveTo(mapX(a), mapY(0));
        for (let i = 0; i <= 50; i++) {
            const x = a + (i / 50) * (b - a);
            ctx.lineTo(mapX(x), mapY(normPDF(x)));
        }
        ctx.lineTo(mapX(b), mapY(0));
        ctx.closePath();
        ctx.fill();

        // PDF curve
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
            const x = xMin + (i / 100) * (xMax - xMin);
            i === 0 ? ctx.moveTo(mapX(x), mapY(normPDF(x))) : ctx.lineTo(mapX(x), mapY(normPDF(x)));
        }
        ctx.stroke();

        const prob = normCDF(b) - normCDF(a);
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#10b981">Luas Area P(${a.toFixed(1)} ≤ X ≤ ${b.toFixed(1)}) = <strong>${(prob * 100).toFixed(1)}%</strong> (${prob.toFixed(4)})</span>
        `;
    }

    [aEl, bEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 3. MGF Lab
function renderMgfLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Mean Distribusi Normal (μ): <strong id="mgf-mu-val">1.0</strong>
                <input type="range" id="mgf-mu" min="-1" max="2" step="0.2" value="1.0">
            </label>
            <label>Varians (σ²): <strong id="mgf-var-val">1.0</strong>
                <input type="range" id="mgf-var" min="0.2" max="2.0" step="0.2" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="mgf-canvas"></canvas>
        <div class="lab-stats" id="mgf-stats"></div>
    `;
    const muEl = container.querySelector('#mgf-mu');
    const varEl = container.querySelector('#mgf-var');
    const canvas = container.querySelector('#mgf-canvas');
    const statsEl = container.querySelector('#mgf-stats');

    function update() {
        const mu = +muEl.value;
        const sig2 = +varEl.value;
        container.querySelector('#mgf-mu-val').textContent = mu.toFixed(1);
        container.querySelector('#mgf-var-val').textContent = sig2.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 't (-1 s/d +1)', 'M_X(t)');

        const tMin = -1, tMax = 1, yMax = 8;
        const mapX = t => pad.left + ((t - tMin) / (tMax - tMin)) * plotW;
        const mapY = y => height - pad.bottom - (Math.min(y, yMax) / yMax) * plotH;

        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
            const t = tMin + (i / 80) * (tMax - tMin);
            const y = Math.exp(mu * t + 0.5 * sig2 * t * t);
            i === 0 ? ctx.moveTo(mapX(t), mapY(y)) : ctx.lineTo(mapX(t), mapY(y));
        }
        ctx.stroke();

        // Tangent at t = 0 (slope = mu)
        ctx.strokeStyle = '#e11d48';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(-0.6), mapY(1 + mu * -0.6));
        ctx.lineTo(mapX(0.6), mapY(1 + mu * 0.6));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(mapX(0), mapY(1), 5, 0, Math.PI * 2);
        ctx.fill();

        const ex2 = sig2 + mu * mu;
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#e11d48">Kemiringan di t=0 (M'(0)) = E[X] = <strong>${mu.toFixed(1)}</strong></span>
            <span class="badge-dot" style="--dot:#0284c7">M''(0) = E[X²] = <strong>${ex2.toFixed(2)}</strong></span>
        `;
    }

    [muEl, varEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 4. Distribution Families Lab
function renderFamiliesLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Keluarga Distribusi:
                <select id="fam-type">
                    <option value="exp">Eksponensial Exp(λ)</option>
                    <option value="chi">Chi-Square χ²(k)</option>
                    <option value="norm">Normal N(μ=4, σ²)</option>
                </select>
            </label>
            <label>Parameter (λ / k / σ): <strong id="fam-p-val">1.0</strong>
                <input type="range" id="fam-p" min="0.5" max="6" step="0.5" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="fam-canvas"></canvas>
        <div class="lab-stats" id="fam-stats"></div>
    `;
    const typeEl = container.querySelector('#fam-type');
    const pEl = container.querySelector('#fam-p');
    const canvas = container.querySelector('#fam-canvas');
    const statsEl = container.querySelector('#fam-stats');

    function gammaApprox(z) {
        if (z === 0.5) return Math.sqrt(Math.PI);
        if (z === 1) return 1;
        return (z - 1) * gammaApprox(z - 1);
    }

    function update() {
        const type = typeEl.value;
        const param = +pEl.value;
        container.querySelector('#fam-p-val').textContent = param.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (0 s/d 10)', 'f(x)');

        const xMax = 10, yMax = 1.2;
        const mapX = x => pad.left + (x / xMax) * plotW;
        const mapY = y => height - pad.bottom - (Math.min(y, yMax) / yMax) * plotH;

        ctx.strokeStyle = type === 'exp' ? '#e11d48' : type === 'chi' ? '#d97706' : '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 1; i <= 100; i++) {
            const x = (i / 100) * xMax;
            let y = 0;
            if (type === 'exp') {
                y = param * Math.exp(-param * x);
            } else if (type === 'chi') {
                const k = Math.max(2, Math.round(param * 2));
                const g = gammaApprox(k / 2);
                y = (Math.pow(x, k / 2 - 1) * Math.exp(-x / 2)) / (Math.pow(2, k / 2) * g);
            } else {
                y = normPDF(x, 4, Math.max(0.5, param * 0.5));
            }
            i === 1 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:${ctx.strokeStyle}">Kurva PDF ${type.toUpperCase()}</span>`;
    }

    typeEl.addEventListener('change', update);
    pEl.addEventListener('input', update);
    update();
}

// 5. Joint Bivariate Normal Lab
function renderJointLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Korelasi (ρ): <strong id="jnt-rho-val">0.6</strong>
                <input type="range" id="jnt-rho" min="-0.9" max="0.9" step="0.1" value="0.6">
            </label>
        </div>
        <canvas class="lab-canvas" id="jnt-canvas"></canvas>
        <div class="lab-stats" id="jnt-stats"></div>
    `;
    const rhoEl = container.querySelector('#jnt-rho');
    const canvas = container.querySelector('#jnt-canvas');
    const statsEl = container.querySelector('#jnt-stats');

    function randn() {
        let u = 0, v = 0;
        while (u === 0) u = Math.random();
        while (v === 0) v = Math.random();
        return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }

    const z1 = Array.from({ length: 120 }, () => randn());
    const z2 = Array.from({ length: 120 }, () => randn());

    function update() {
        const rho = +rhoEl.value;
        container.querySelector('#jnt-rho-val').textContent = rho.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Variabel X', 'Variabel Y');

        const mapX = x => pad.left + ((x + 3.5) / 7) * plotW;
        const mapY = y => height - pad.bottom - ((y + 3.5) / 7) * plotH;

        ctx.fillStyle = 'rgba(217, 119, 6, 0.65)';
        for (let i = 0; i < z1.length; i++) {
            const x = z1[i];
            const y = rho * x + Math.sqrt(1 - rho * rho) * z2[i];
            ctx.beginPath();
            ctx.arc(mapX(x), mapY(y), 3.6, 0, Math.PI * 2);
            ctx.fill();
        }

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">Korelasi ρ = <strong>${rho.toFixed(1)}</strong></span>`;
    }

    rhoEl.addEventListener('input', update);
    update();
}

// 6. MLE Log-Likelihood Lab
function renderMleLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Dugaan Parameter Mean (μ̂): <strong id="mle-mu-val">5.0</strong>
                <input type="range" id="mle-mu" min="1" max="9" step="0.2" value="5.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="mle-canvas"></canvas>
        <div class="lab-stats" id="mle-stats"></div>
    `;
    const muEl = container.querySelector('#mle-mu');
    const canvas = container.querySelector('#mle-canvas');
    const statsEl = container.querySelector('#mle-stats');

    // Fixed sample data with mean = 6.0
    const sample = [4.5, 5.5, 6.0, 6.5, 7.5];
    const logLik = mu => sample.reduce((acc, x) => acc - 0.5 * Math.pow(x - mu, 2), 0);

    function update() {
        const muHat = +muEl.value;
        container.querySelector('#mle-mu-val').textContent = muHat.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Parameter μ (Sampel Mean = 6.0)', 'Log-Likelihood ℓ(μ)');

        const mapX = m => pad.left + ((m - 1) / 8) * plotW;
        const mapY = l => height - pad.bottom - ((l + 70) / 70) * plotH;

        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let m = 1; m <= 9; m += 0.1) {
            const x = mapX(m);
            const y = mapY(logLik(m));
            m === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Peak at 6.0
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(mapX(6), mapY(logLik(6)), 5, 0, Math.PI * 2);
        ctx.fill();

        // Current slider guess
        const curL = logLik(muHat);
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(mapX(muHat), mapY(curL), 6, 0, Math.PI * 2);
        ctx.fill();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#059669">Puncak MLE Optimal: <strong>μ̂ = 6.0</strong></span>
            <span class="badge-dot" style="--dot:#e11d48">Dugaan Anda (μ̂=${muHat.toFixed(1)}): ℓ = <strong>${curL.toFixed(2)}</strong></span>
        `;
    }

    muEl.addEventListener('input', update);
    update();
}

// 7. Hypothesis Testing Lab (H0 vs H1)
function renderHypothesisLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Besar Efek (Jarak H₁ dari H₀): <strong id="hyp-eff-val">2.0</strong>
                <input type="range" id="hyp-eff" min="0.5" max="4.0" step="0.2" value="2.0">
            </label>
            <label>Batas Kritis (Z_crit): <strong id="hyp-crit-val">1.65</strong>
                <input type="range" id="hyp-crit" min="0.5" max="3.0" step="0.05" value="1.65">
            </label>
        </div>
        <canvas class="lab-canvas" id="hyp-canvas"></canvas>
        <div class="lab-stats" id="hyp-stats"></div>
    `;
    const effEl = container.querySelector('#hyp-eff');
    const critEl = container.querySelector('#hyp-crit');
    const canvas = container.querySelector('#hyp-canvas');
    const statsEl = container.querySelector('#hyp-stats');

    function update() {
        const eff = +effEl.value;
        const crit = +critEl.value;
        container.querySelector('#hyp-eff-val').textContent = eff.toFixed(1);
        container.querySelector('#hyp-crit-val').textContent = crit.toFixed(2);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Statistik Uji Z', 'Densitas');

        const xMin = -3, xMax = 6.5, yMax = 0.45;
        const mapX = x => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
        const mapY = y => height - pad.bottom - (y / yMax) * plotH;

        const drawBell = (mu, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            for (let i = 0; i <= 100; i++) {
                const x = xMin + (i / 100) * (xMax - xMin);
                const y = normPDF(x, mu, 1);
                i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
            }
            ctx.stroke();
        };

        drawBell(0, '#0284c7');
        drawBell(eff, '#e11d48');

        // Critical threshold line
        ctx.strokeStyle = '#0f172a';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(crit), pad.top);
        ctx.lineTo(mapX(crit), height - pad.bottom);
        ctx.stroke();
        ctx.setLineDash([]);

        const alpha = 1 - normCDF(crit);
        const power = 1 - normCDF(crit - eff);
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#0284c7">Error Tipe I (α): <strong>${(alpha * 100).toFixed(1)}%</strong></span>
            <span class="badge-dot" style="--dot:#e11d48">Power Uji (1 - β): <strong>${(power * 100).toFixed(1)}%</strong></span>
        `;
    }

    [effEl, critEl].forEach(el => el.addEventListener('input', update));
    update();
}
