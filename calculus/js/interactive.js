/**
 * interactive.js — 7 Lab Simulator Interaktif untuk Kalkulus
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

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-calc-limit': return renderLimitLab(container);
        case 'lab-calc-deriv': return renderDerivLab(container);
        case 'lab-calc-opt': return renderOptLab(container);
        case 'lab-calc-integral': return renderIntegralLab(container);
        case 'lab-calc-tech': return renderSurplusLab(container);
        case 'lab-calc-series': return renderSeriesLab(container);
        case 'lab-calc-multi': return renderMultiLab(container);
        case 'lab-calc-jacobian': return renderJacobianLab(container);
        case 'lab-calc-vectorfield': return renderVectorFieldLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Limit Lab
function renderLimitLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Posisi x (dekati x = 2): <strong id="lim-x-val">1.20</strong>
                <input type="range" id="lim-x" min="0" max="4" step="0.05" value="1.2">
            </label>
        </div>
        <canvas class="lab-canvas" id="lim-canvas"></canvas>
        <div class="lab-stats" id="lim-stats"></div>
    `;
    const xEl = container.querySelector('#lim-x');
    const canvas = container.querySelector('#lim-canvas');
    const statsEl = container.querySelector('#lim-stats');

    function update() {
        const xVal = +xEl.value;
        const isHole = Math.abs(xVal - 2) < 0.001;
        container.querySelector('#lim-x-val').textContent = xVal.toFixed(2);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (0 s/d 4)', 'f(x) = (x² - 4)/(x - 2)');

        const mapX = x => pad.left + (x / 4) * plotW;
        const mapY = y => height - pad.bottom - (y / 7) * plotH;

        // Line y = x + 2
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(2));
        ctx.lineTo(mapX(4), mapY(6));
        ctx.stroke();

        // Hole at (2, 4)
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(mapX(2), mapY(4), 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (!isHole) {
            const yVal = xVal + 2;
            ctx.fillStyle = '#0284c7';
            ctx.beginPath();
            ctx.arc(mapX(xVal), mapY(yVal), 5.5, 0, Math.PI * 2);
            ctx.fill();
            statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Saat x = <strong>${xVal.toFixed(2)}</strong>, f(x) = <strong>${yVal.toFixed(2)}</strong> (menuju Limit L = 4)</span>`;
        } else {
            statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Tepat di x = 2, f(2) = 0/0 (lubang!), tetapi Limitnya tetap <strong>4</strong>!</span>`;
        }
    }

    xEl.addEventListener('input', update);
    update();
}

// 2. Derivative Tangent Lab
function renderDerivLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Titik x pada kurva f(x) = x²: <strong id="der-x-val">1.0</strong>
                <input type="range" id="der-x" min="-2.5" max="2.5" step="0.1" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="der-canvas"></canvas>
        <div class="lab-stats" id="der-stats"></div>
    `;
    const xEl = container.querySelector('#der-x');
    const canvas = container.querySelector('#der-canvas');
    const statsEl = container.querySelector('#der-stats');

    function update() {
        const x0 = +xEl.value;
        const y0 = x0 * x0;
        const slope = 2 * x0;
        container.querySelector('#der-x-val').textContent = x0.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (-3 s/d +3)', 'f(x) = x²');

        const mapX = x => pad.left + ((x + 3) / 6) * plotW;
        const mapY = y => height - pad.bottom - ((y + 1) / 10) * plotH;

        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = -3; x <= 3; x += 0.1) {
            x === -3 ? ctx.moveTo(mapX(x), mapY(x * x)) : ctx.lineTo(mapX(x), mapY(x * x));
        }
        ctx.stroke();

        // Tangent line
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        const xA = x0 - 1.2, xB = x0 + 1.2;
        ctx.moveTo(mapX(xA), mapY(y0 + slope * (xA - x0)));
        ctx.lineTo(mapX(xB), mapY(y0 + slope * (xB - x0)));
        ctx.stroke();

        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(mapX(x0), mapY(y0), 5.5, 0, Math.PI * 2);
        ctx.fill();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Di x=${x0.toFixed(1)}, Kemiringan Garis Singgung f'(x) = <strong>${slope.toFixed(1)}</strong></span>`;
    }

    xEl.addEventListener('input', update);
    update();
}

// 3. Optimization Lab (Profit Curve)
function renderOptLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Produksi (q): <strong id="opt-q-val">25</strong>
                <input type="range" id="opt-q" min="0" max="80" value="25">
            </label>
        </div>
        <canvas class="lab-canvas" id="opt-canvas"></canvas>
        <div class="lab-stats" id="opt-stats"></div>
    `;
    const qEl = container.querySelector('#opt-q');
    const canvas = container.querySelector('#opt-canvas');
    const statsEl = container.querySelector('#opt-stats');

    const profit = q => 80 * q - q * q - 50;

    function update() {
        const q = +qEl.value;
        container.querySelector('#opt-q-val').textContent = q;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Jumlah Produksi (q)', 'Keuntungan π(q)');

        const mapX = x => pad.left + (x / 80) * plotW;
        const mapY = y => height - pad.bottom - ((y + 100) / 1800) * plotH;

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 80; i += 2) {
            i === 0 ? ctx.moveTo(mapX(i), mapY(profit(i))) : ctx.lineTo(mapX(i), mapY(profit(i)));
        }
        ctx.stroke();

        // Peak at q=40
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(mapX(40), mapY(profit(40)), 5, 0, Math.PI * 2);
        ctx.fill();

        const pVal = profit(q);
        const deriv = 80 - 2 * q;
        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(mapX(q), mapY(pVal), 6, 0, Math.PI * 2);
        ctx.fill();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#e11d48">Laba π(${q}) = <strong>${pVal}</strong> | Turunan π'(${q}) = <strong>${deriv}</strong></span>
            <span class="badge-dot" style="--dot:#f59e0b">Puncak Laba Maksimum di q = <strong>40</strong> (saat π'=0)</span>
        `;
    }

    qEl.addEventListener('input', update);
    update();
}

// 4. Riemann Sum Integral Lab
function renderIntegralLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Irisan Persegi Panjang (N): <strong id="int-n-val">8</strong>
                <input type="range" id="int-n" min="4" max="60" value="8">
            </label>
        </div>
        <canvas class="lab-canvas" id="int-canvas"></canvas>
        <div class="lab-stats" id="int-stats"></div>
    `;
    const nEl = container.querySelector('#int-n');
    const canvas = container.querySelector('#int-canvas');
    const statsEl = container.querySelector('#int-stats');

    function update() {
        const N = +nEl.value;
        container.querySelector('#int-n-val').textContent = N;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (0 s/d 3)', 'f(x) = x²');

        const mapX = x => pad.left + (x / 3) * plotW;
        const mapY = y => height - pad.bottom - (y / 10) * plotH;

        const dx = 3 / N;
        let riemannSum = 0;
        for (let i = 0; i < N; i++) {
            const xMid = (i + 0.5) * dx;
            const h = xMid * xMid;
            riemannSum += h * dx;

            const rx = mapX(i * dx);
            const rw = mapX((i + 1) * dx) - rx;
            const ry = mapY(h);
            const rh = mapY(0) - ry;
            ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
            ctx.strokeStyle = '#059669';
            ctx.lineWidth = 1;
            ctx.fillRect(rx, ry, rw, rh);
            ctx.strokeRect(rx, ry, rw, rh);
        }

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let x = 0; x <= 3; x += 0.1) {
            x === 0 ? ctx.moveTo(mapX(x), mapY(x * x)) : ctx.lineTo(mapX(x), mapY(x * x));
        }
        ctx.stroke();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#10b981">Luas Riemann (${N} batang): <strong>${riemannSum.toFixed(4)}</strong> | Luas Integral Eksak ∫₀³ x² dx = <strong>9.0000</strong></span>
        `;
    }

    nEl.addEventListener('input', update);
    update();
}

// 5. Consumer & Producer Surplus Lab
function renderSurplusLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Harga Keseimbangan Pasar (p*): <strong id="sur-p-val">50</strong>
                <input type="range" id="sur-p" min="20" max="80" step="5" value="50">
            </label>
        </div>
        <canvas class="lab-canvas" id="sur-canvas"></canvas>
        <div class="lab-stats" id="sur-stats"></div>
    `;
    const pEl = container.querySelector('#sur-p');
    const canvas = container.querySelector('#sur-canvas');
    const statsEl = container.querySelector('#sur-stats');

    function update() {
        const pStar = +pEl.value;
        const qStar = (100 - pStar) / 2;
        container.querySelector('#sur-p-val').textContent = pStar;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Kuantitas (q)', 'Harga (P)');

        const mapX = q => pad.left + (q / 50) * plotW;
        const mapY = p => height - pad.bottom - (p / 110) * plotH;

        // Consumer surplus triangle
        ctx.fillStyle = 'rgba(2, 132, 199, 0.25)';
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(100));
        ctx.lineTo(mapX(qStar), mapY(pStar));
        ctx.lineTo(mapX(0), mapY(pStar));
        ctx.closePath();
        ctx.fill();

        // Demand line P = 100 - 2q
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(100));
        ctx.lineTo(mapX(50), mapY(0));
        ctx.stroke();

        // Price line
        ctx.strokeStyle = '#e11d48';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(pStar));
        ctx.lineTo(mapX(50), mapY(pStar));
        ctx.stroke();
        ctx.setLineDash([]);

        const cs = 0.5 * (100 - pStar) * qStar;
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Luas Surplus Konsumen (Area Biru) = <strong>${cs.toFixed(0)}</strong></span>`;
    }

    pEl.addEventListener('input', update);
    update();
}

// 6. Infinite Geometric Series Lab
function renderSeriesLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Rasio Deret (r): <strong id="ser-r-val">0.60</strong>
                <input type="range" id="ser-r" min="-0.85" max="1.05" step="0.05" value="0.60">
            </label>
        </div>
        <canvas class="lab-canvas" id="ser-canvas"></canvas>
        <div class="lab-stats" id="ser-stats"></div>
    `;
    const rEl = container.querySelector('#ser-r');
    const canvas = container.querySelector('#ser-canvas');
    const statsEl = container.querySelector('#ser-stats');

    function update() {
        const r = +rEl.value;
        container.querySelector('#ser-r-val').textContent = r.toFixed(2);

        const terms = 18;
        const partials = [];
        let sum = 0;
        for (let n = 0; n < terms; n++) {
            sum += 10 * Math.pow(r, n);
            partials.push(sum);
        }

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Jumlah Suku (n)', 'Jumlah Parsial S_n (a = 10)');

        const maxY = Math.max(40, ...partials) * 1.1;
        const mapX = n => pad.left + (n / (terms - 1)) * plotW;
        const mapY = y => height - pad.bottom - (Math.max(0, y) / maxY) * plotH;

        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        partials.forEach((v, i) => i === 0 ? ctx.moveTo(mapX(i), mapY(v)) : ctx.lineTo(mapX(i), mapY(v)));
        ctx.stroke();

        const conv = Math.abs(r) < 1;
        statsEl.innerHTML = conv
            ? `<span class="badge-dot" style="--dot:#059669"><strong>KONVERGEN!</strong> Jumlah tak hingga S_∞ = 10 / (1 - ${r.toFixed(2)}) = <strong>${(10 / (1 - r)).toFixed(2)}</strong></span>`
            : `<span class="badge-dot" style="--dot:#e11d48"><strong>DIVERGEN!</strong> Karena |r| ≥ 1, penjumlahan terus meledak tak terbatas.</span>`;
    }

    rEl.addEventListener('input', update);
    update();
}

// 7. Multivariable Contour & Gradient Lab
function renderMultiLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Posisi x: <strong id="mul-x-val">1.5</strong>
                <input type="range" id="mul-x" min="-2.5" max="2.5" step="0.25" value="1.5">
            </label>
            <label>Posisi y: <strong id="mul-y-val">1.0</strong>
                <input type="range" id="mul-y" min="-2.5" max="2.5" step="0.25" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="mul-canvas"></canvas>
        <div class="lab-stats" id="mul-stats"></div>
    `;
    const xEl = container.querySelector('#mul-x');
    const yEl = container.querySelector('#mul-y');
    const canvas = container.querySelector('#mul-canvas');
    const statsEl = container.querySelector('#mul-stats');

    function update() {
        const x = +xEl.value;
        const y = +yEl.value;
        container.querySelector('#mul-x-val').textContent = x.toFixed(2);
        container.querySelector('#mul-y-val').textContent = y.toFixed(2);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x', 'y — Peta Kontur f(x,y) = x² + y²');

        const mapX = vx => pad.left + ((vx + 3) / 6) * plotW;
        const mapY = vy => height - pad.bottom - ((vy + 3) / 6) * plotH;

        const cx = mapX(0), cy = mapY(0);
        [0.8, 1.5, 2.2, 2.9].forEach(rad => {
            ctx.strokeStyle = '#fda4af';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.ellipse(cx, cy, (rad / 6) * plotW, (rad / 6) * plotH, 0, 0, Math.PI * 2);
            ctx.stroke();
        });

        const px = mapX(x), py = mapY(y);
        const gx = 2 * x, gy = 2 * y;
        const tx = mapX(x + gx * 0.25), ty = mapY(y + gy * 0.25);

        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = '#e11d48';
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, Math.PI * 2);
        ctx.fill();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">f(${x.toFixed(1)}, ${y.toFixed(1)}) = <strong>${(x * x + y * y).toFixed(2)}</strong> | Vektor Gradien ∇f = <strong>(${gx.toFixed(1)}, ${gy.toFixed(1)})</strong></span>`;
    }

    [xEl, yEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 8. Jacobian Polar Transformation Lab
function renderJacobianLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jari-jari (r): <strong id="jac-r-val">2.0</strong>
                <input type="range" id="jac-r" min="0.5" max="3.5" step="0.25" value="2.0">
            </label>
            <label>Sudut (θ°): <strong id="jac-t-val">45°</strong>
                <input type="range" id="jac-t" min="15" max="75" step="5" value="45">
            </label>
        </div>
        <canvas class="lab-canvas" id="jac-canvas"></canvas>
        <div class="lab-stats" id="jac-stats"></div>
    `;
    const rEl = container.querySelector('#jac-r');
    const tEl = container.querySelector('#jac-t');
    const canvas = container.querySelector('#jac-canvas');
    const statsEl = container.querySelector('#jac-stats');

    function update() {
        const r = +rEl.value;
        const deg = +tEl.value;
        const rad = (deg * Math.PI) / 180;
        const dr = 0.6, dth = 0.25;

        container.querySelector('#jac-r-val').textContent = r.toFixed(2);
        container.querySelector('#jac-t-val').textContent = `${deg}°`;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x = r cos(θ)', 'y = r sin(θ)');

        const mapX = x => pad.left + (x / 4.5) * plotW;
        const mapY = y => height - pad.bottom - (y / 4.5) * plotH;

        // Polar rings
        [1, 2, 3, 4].forEach(ring => {
            ctx.strokeStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(mapX(0), mapY(0), (ring / 4.5) * plotW, -Math.PI / 2, 0);
            ctx.stroke();
        });

        // Polar element dA = r dr dθ
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mapX(r * Math.cos(rad)), mapY(r * Math.sin(rad)));
        ctx.lineTo(mapX((r + dr) * Math.cos(rad)), mapY((r + dr) * Math.sin(rad)));
        ctx.lineTo(mapX((r + dr) * Math.cos(rad + dth)), mapY((r + dr) * Math.sin(rad + dth)));
        ctx.lineTo(mapX(r * Math.cos(rad + dth)), mapY(r * Math.sin(rad + dth)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">Makin besar jari-jari r=<strong>${r.toFixed(2)}</strong>, makin lebar kotak juringnya: Luas dA = <strong>r</strong>·dr·dθ!</span>`;
    }

    [rEl, tEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 9. Vector Field (Divergence vs Curl) Lab
function renderVectorFieldLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jenis Medan Vektor F(x, y):
                <select id="vf-type">
                    <option value="curl">Pusaran Rotasi: F = (-y, x) → Curl ≠ 0, Div = 0</option>
                    <option value="div">Sumber Memancar: F = (x, y) → Div ≠ 0, Curl = 0</option>
                    <option value="uniform">Aliran Lurus: F = (1, 0) → Div = 0, Curl = 0</option>
                </select>
            </label>
        </div>
        <canvas class="lab-canvas" id="vf-canvas"></canvas>
        <div class="lab-stats" id="vf-stats"></div>
    `;
    const typeEl = container.querySelector('#vf-type');
    const canvas = container.querySelector('#vf-canvas');
    const statsEl = container.querySelector('#vf-stats');

    function update() {
        const type = typeEl.value;
        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (-3 s/d +3)', 'y (-3 s/d +3)');

        const mapX = x => pad.left + ((x + 3) / 6) * plotW;
        const mapY = y => height - pad.bottom - ((y + 3) / 6) * plotH;

        for (let x = -2.5; x <= 2.5; x += 0.85) {
            for (let y = -2.5; y <= 2.5; y += 0.85) {
                let vx = 0, vy = 0;
                if (type === 'curl') { vx = -y; vy = x; }
                else if (type === 'div') { vx = x; vy = y; }
                else { vx = 1.5; vy = 0; }

                const mag = Math.hypot(vx, vy) || 1;
                const scale = Math.min(0.45, mag * 0.16);
                const dx = (vx / mag) * scale;
                const dy = (vy / mag) * scale;

                const sx = mapX(x), sy = mapY(y);
                const ex = mapX(x + dx), ey = mapY(y + dy);

                ctx.strokeStyle = type === 'curl' ? '#e11d48' : type === 'div' ? '#0284c7' : '#059669';
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(ex, ey);
                ctx.stroke();

                ctx.fillStyle = ctx.strokeStyle;
                ctx.beginPath();
                ctx.arc(ex, ey, 2.3, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const desc = type === 'curl'
            ? 'Curl = <strong>2</strong> (berputar membentuk pusaran), Divergensi = <strong>0</strong>'
            : type === 'div'
                ? 'Divergensi = <strong>2</strong> (memancar keluar dari pusat), Curl = <strong>0</strong>'
                : 'Aliran seragam: Divergensi = <strong>0</strong>, Curl = <strong>0</strong>';
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">${desc}</span>`;
    }

    typeEl.addEventListener('change', update);
    update();
}
