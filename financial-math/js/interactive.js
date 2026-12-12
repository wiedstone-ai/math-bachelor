/**
 * interactive.js — Simulator & Ilustrasi Visual Interaktif (HTML5 Canvas)
 * Memberikan pengalaman belajar intuitif untuk setiap tahap silabus.
 */

// Helper: Standard Normal CDF & PDF
function normPDF(x) {
    return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

function normCDF(x) {
    const t = 1 / (1 + 0.2316419 * Math.abs(x));
    const d = 0.3989423 * Math.exp(-x * x / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return x > 0 ? 1 - p : p;
}

// Helper: Box-Muller Gaussian RNG
function randn() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 640;
    const height = 280;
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
        case 'lab-tvm': return renderTvmLab(container);
        case 'lab-prob': return renderProbLab(container);
        case 'lab-capm': return renderCapmLab(container);
        case 'lab-portfolio': return renderPortfolioLab(container);
        case 'lab-timeseries': return renderTimeSeriesLab(container);
        case 'lab-options': return renderOptionsLab(container);
        case 'lab-blackscholes': return renderBlackScholesLab(container);
        case 'lab-montecarlo': return renderMonteCarloLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab interaktif belum tersedia.</p>';
    }
}

// 1. TVM Lab
function renderTvmLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Modal Awal (Juta Rp): <strong id="tvm-pv-val">10</strong>
                <input type="range" id="tvm-pv" min="1" max="100" value="10">
            </label>
            <label>Bunga / Tahun (%): <strong id="tvm-r-val">12%</strong>
                <input type="range" id="tvm-r" min="1" max="30" value="12">
            </label>
            <label>Durasi (Tahun): <strong id="tvm-t-val">15</strong>
                <input type="range" id="tvm-t" min="1" max="30" value="15">
            </label>
        </div>
        <canvas class="lab-canvas" id="tvm-canvas"></canvas>
        <div class="lab-stats" id="tvm-stats"></div>
    `;

    const pvEl = container.querySelector('#tvm-pv');
    const rEl = container.querySelector('#tvm-r');
    const tEl = container.querySelector('#tvm-t');
    const canvas = container.querySelector('#tvm-canvas');
    const statsEl = container.querySelector('#tvm-stats');

    function update() {
        const pv = +pvEl.value;
        const r = +rEl.value / 100;
        const tMax = +tEl.value;

        container.querySelector('#tvm-pv-val').textContent = pv;
        container.querySelector('#tvm-r-val').textContent = `${rEl.value}%`;
        container.querySelector('#tvm-t-val').textContent = tMax;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        const maxY = pv * Math.exp(r * tMax) * 1.05;
        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Tahun (t)', 'Nilai (Juta Rp)');

        const mapX = t => pad.left + (t / tMax) * plotW;
        const mapY = v => height - pad.bottom - (v / maxY) * plotH;

        const drawCurve = (fn, color, dashed = false) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2.5;
            ctx.setLineDash(dashed ? [5, 5] : []);
            ctx.beginPath();
            for (let i = 0; i <= 60; i++) {
                const t = (i / 60) * tMax;
                const x = mapX(t);
                const y = mapY(fn(t));
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
            ctx.setLineDash([]);
        };

        drawCurve(t => pv * (1 + r * t), '#64748b', true);
        drawCurve(t => pv * Math.pow(1 + r, t), '#38bdf8', false);
        drawCurve(t => pv * Math.exp(r * t), '#10b981', false);

        const fvSimple = pv * (1 + r * tMax);
        const fvAnnual = pv * Math.pow(1 + r, tMax);
        const fvCont = pv * Math.exp(r * tMax);

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#64748b">Bunga Sederhana: <strong>Rp${fvSimple.toFixed(1)} Jt</strong></span>
            <span class="badge-dot" style="--dot:#38bdf8">Majemuk Tahunan: <strong>Rp${fvAnnual.toFixed(1)} Jt</strong></span>
            <span class="badge-dot" style="--dot:#10b981">Majemuk Kontinu: <strong>Rp${fvCont.toFixed(1)} Jt</strong></span>
        `;
    }

    [pvEl, rEl, tEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 2. Probability Lab (Normal vs Fat Tail)
function renderProbLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Volatilitas / Std Dev (σ): <strong id="prob-sig-val">1.0</strong>
                <input type="range" id="prob-sig" min="0.5" max="2.5" step="0.1" value="1.0">
            </label>
            <label>Ketebalan Ekor (Fat Tail): <strong id="prob-tail-val">Sedang</strong>
                <input type="range" id="prob-tail" min="0" max="1" step="0.05" value="0.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="prob-canvas"></canvas>
        <div class="lab-stats" id="prob-stats"></div>
    `;

    const sigEl = container.querySelector('#prob-sig');
    const tailEl = container.querySelector('#prob-tail');
    const canvas = container.querySelector('#prob-canvas');
    const statsEl = container.querySelector('#prob-stats');

    function update() {
        const sigma = +sigEl.value;
        const tail = +tailEl.value;
        container.querySelector('#prob-sig-val').textContent = sigma.toFixed(1);
        container.querySelector('#prob-tail-val').textContent = tail < 0.3 ? 'Rendah' : tail < 0.7 ? 'Sedang' : 'Ekstrem';

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Return (Standar Deviasi)', 'Kepadatan Probabilitas');

        const xMin = -5, xMax = 5;
        const mapX = x => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
        const maxY = 0.55;
        const mapY = y => height - pad.bottom - (y / maxY) * plotH;

        // Normal curve
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
            const x = xMin + (i / 120) * (xMax - xMin);
            const y = normPDF(x / sigma) / sigma;
            i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();

        // Fat tail mixture curve (Normal + wider tail component)
        const fatPDF = x => (1 - tail * 0.35) * (normPDF(x / sigma) / sigma) + (tail * 0.35) * (normPDF(x / (sigma * 2.4)) / (sigma * 2.4));
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
            const x = xMin + (i / 120) * (xMax - xMin);
            const y = fatPDF(x);
            i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#38bdf8">Distribusi Normal (Teori Klasik)</span>
            <span class="badge-dot" style="--dot:#f43f5e">Distribusi Fat-Tail (Realita Pasar: risiko crash lebih tinggi)</span>
        `;
    }

    [sigEl, tailEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 3. CAPM Lab
function renderCapmLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Beta (β) Saham: <strong id="capm-beta-val">1.2</strong>
                <input type="range" id="capm-beta" min="-0.5" max="2.5" step="0.1" value="1.2">
            </label>
            <label>Noise (Risiko Spesifik): <strong id="capm-noise-val">1.5%</strong>
                <input type="range" id="capm-noise" min="0.2" max="4.0" step="0.2" value="1.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="capm-canvas"></canvas>
        <div class="lab-stats" id="capm-stats"></div>
    `;

    const betaEl = container.querySelector('#capm-beta');
    const noiseEl = container.querySelector('#capm-noise');
    const canvas = container.querySelector('#capm-canvas');
    const statsEl = container.querySelector('#capm-stats');

    const baseMarket = Array.from({ length: 45 }, () => randn() * 2.2);
    const baseEps = Array.from({ length: 45 }, () => randn());

    function update() {
        const beta = +betaEl.value;
        const noise = +noiseEl.value;
        container.querySelector('#capm-beta-val').textContent = beta.toFixed(1);
        container.querySelector('#capm-noise-val').textContent = `${noise.toFixed(1)}%`;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Return Pasar (%)', 'Return Saham (%)');

        const mapX = x => pad.left + ((x + 6) / 12) * plotW;
        const mapY = y => height - pad.bottom - ((y + 10) / 20) * plotH;

        // Zero lines
        ctx.strokeStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.moveTo(mapX(-6), mapY(0)); ctx.lineTo(mapX(6), mapY(0));
        ctx.moveTo(mapX(0), mapY(-10)); ctx.lineTo(mapX(0), mapY(10));
        ctx.stroke();

        // Scatter points
        ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
        baseMarket.forEach((rm, i) => {
            const ri = beta * rm + noise * baseEps[i];
            ctx.beginPath();
            ctx.arc(mapX(rm), mapY(ri), 4, 0, Math.PI * 2);
            ctx.fill();
        });

        // Regression line
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(mapX(-5.5), mapY(beta * -5.5));
        ctx.lineTo(mapX(5.5), mapY(beta * 5.5));
        ctx.stroke();

        const karakter = beta > 1.1 ? 'Agresif (lebih volatil dari pasar)' : beta < 0.8 && beta >= 0 ? 'Defensif' : beta < 0 ? 'Berkebalikan dengan pasar' : 'Sejalan dengan pasar';
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#f59e0b">Karakteristik Saham: <strong>${karakter}</strong></span>`;
    }

    [betaEl, noiseEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 4. Portfolio Efficient Frontier Lab
function renderPortfolioLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Korelasi Antar Aset (ρ): <strong id="port-rho-val">0.0</strong>
                <input type="range" id="port-rho" min="-0.9" max="1.0" step="0.1" value="0.0">
            </label>
            <label>Bobot Aset Berisiko (%): <strong id="port-w-val">50%</strong>
                <input type="range" id="port-w" min="0" max="100" step="5" value="50">
            </label>
        </div>
        <canvas class="lab-canvas" id="port-canvas"></canvas>
        <div class="lab-stats" id="port-stats"></div>
    `;

    const rhoEl = container.querySelector('#port-rho');
    const wEl = container.querySelector('#port-w');
    const canvas = container.querySelector('#port-canvas');
    const statsEl = container.querySelector('#port-stats');

    const r1 = 8, s1 = 10;  // Aset 1 (Konservatif)
    const r2 = 16, s2 = 22; // Aset 2 (Agresif)

    function update() {
        const rho = +rhoEl.value;
        const w2 = +wEl.value / 100;
        const w1 = 1 - w2;
        container.querySelector('#port-rho-val').textContent = rho.toFixed(1);
        container.querySelector('#port-w-val').textContent = `${wEl.value}%`;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 24, bottom: 36, left: 52 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Risiko / Volatilitas Portofolio (%)', 'Expected Return (%)');

        const mapX = s => pad.left + (s / 25) * plotW;
        const mapY = r => height - pad.bottom - ((r - 5) / 14) * plotH;

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
            const wb = i / 50;
            const wa = 1 - wb;
            const rp = wa * r1 + wb * r2;
            const sp = Math.sqrt(wa * wa * s1 * s1 + wb * wb * s2 * s2 + 2 * wa * wb * rho * s1 * s2);
            i === 0 ? ctx.moveTo(mapX(sp), mapY(rp)) : ctx.lineTo(mapX(sp), mapY(rp));
        }
        ctx.stroke();

        const curR = w1 * r1 + w2 * r2;
        const curS = Math.sqrt(w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2 + 2 * w1 * w2 * rho * s1 * s2);
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(mapX(curS), mapY(curR), 6.5, 0, Math.PI * 2);
        ctx.fill();

        const sharpe = (curR - 3) / curS;
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#10b981">Return: <strong>${curR.toFixed(1)}%</strong> | Risiko: <strong>${curS.toFixed(1)}%</strong> | Sharpe (Rf=3%): <strong>${sharpe.toFixed(2)}</strong></span>
        `;
    }

    [rhoEl, wEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 5. Time Series Lab (Random Walk vs Mean Reversion)
function renderTimeSeriesLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Kekuatan Mean-Reversion (θ): <strong id="ts-theta-val">0.15</strong>
                <input type="range" id="ts-theta" min="0.02" max="0.40" step="0.02" value="0.15">
            </label>
            <button class="btn btn-sm btn-secondary" id="ts-regen">Acak Ulang Jalur</button>
        </div>
        <canvas class="lab-canvas" id="ts-canvas"></canvas>
        <div class="lab-stats">
            <span class="badge-dot" style="--dot:#38bdf8">Random Walk (Harga Saham Acak)</span>
            <span class="badge-dot" style="--dot:#10b981">Mean-Reverting (Suku Bunga / Spread)</span>
        </div>
    `;

    const thetaEl = container.querySelector('#ts-theta');
    const regenBtn = container.querySelector('#ts-regen');
    const canvas = container.querySelector('#ts-canvas');

    function update() {
        const theta = +thetaEl.value;
        container.querySelector('#ts-theta-val').textContent = theta.toFixed(2);

        const steps = 100;
        const rw = [100];
        const mr = [100];
        for (let i = 1; i <= steps; i++) {
            const z1 = randn() * 2.5;
            const z2 = randn() * 2.5;
            rw.push(rw[i - 1] + z1);
            mr.push(mr[i - 1] + theta * (100 - mr[i - 1]) + z2);
        }

        const all = [...rw, ...mr];
        const minV = Math.min(...all) - 2;
        const maxV = Math.max(...all) + 2;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu (Hari)', 'Nilai');

        const mapX = i => pad.left + (i / steps) * plotW;
        const mapY = v => height - pad.bottom - ((v - minV) / (maxV - minV)) * plotH;

        // Mean line
        ctx.strokeStyle = '#cbd5e1';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(100));
        ctx.lineTo(mapX(steps), mapY(100));
        ctx.stroke();
        ctx.setLineDash([]);

        const drawPath = (arr, color) => {
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            arr.forEach((v, i) => i === 0 ? ctx.moveTo(mapX(i), mapY(v)) : ctx.lineTo(mapX(i), mapY(v)));
            ctx.stroke();
        };

        drawPath(rw, '#38bdf8');
        drawPath(mr, '#10b981');
    }

    thetaEl.addEventListener('input', update);
    regenBtn.addEventListener('click', update);
    update();
}

// 6. Options Payoff Lab
function renderOptionsLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Strategi:
                <select id="opt-type">
                    <option value="long_call">Long Call (Beli Hak Beli)</option>
                    <option value="long_put">Long Put (Beli Hak Jual)</option>
                    <option value="short_call">Short Call (Jual Hak Beli)</option>
                    <option value="straddle">Long Straddle (Call + Put)</option>
                </select>
            </label>
            <label>Strike Price (K): <strong id="opt-k-val">100</strong>
                <input type="range" id="opt-k" min="70" max="130" step="5" value="100">
            </label>
            <label>Premi: <strong id="opt-prem-val">8</strong>
                <input type="range" id="opt-prem" min="2" max="20" step="1" value="8">
            </label>
        </div>
        <canvas class="lab-canvas" id="opt-canvas"></canvas>
        <div class="lab-stats" id="opt-stats"></div>
    `;

    const typeEl = container.querySelector('#opt-type');
    const kEl = container.querySelector('#opt-k');
    const premEl = container.querySelector('#opt-prem');
    const canvas = container.querySelector('#opt-canvas');
    const statsEl = container.querySelector('#opt-stats');

    function update() {
        const type = typeEl.value;
        const K = +kEl.value;
        const prem = +premEl.value;
        container.querySelector('#opt-k-val').textContent = K;
        container.querySelector('#opt-prem-val').textContent = prem;

        const profit = S => {
            if (type === 'long_call') return Math.max(S - K, 0) - prem;
            if (type === 'long_put') return Math.max(K - S, 0) - prem;
            if (type === 'short_call') return prem - Math.max(S - K, 0);
            return Math.max(S - K, 0) + Math.max(K - S, 0) - prem * 2;
        };

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Harga Saham saat Jatuh Tempo (S_T)', 'Profit / Rugi Bersih');

        const sMin = 50, sMax = 150;
        const mapX = s => pad.left + ((s - sMin) / (sMax - sMin)) * plotW;
        const mapY = p => height - pad.bottom - ((p + 40) / 80) * plotH;

        // Zero profit line
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(sMin), mapY(0));
        ctx.lineTo(mapX(sMax), mapY(0));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let s = sMin; s <= sMax; s += 2) {
            const x = mapX(s);
            const y = mapY(profit(s));
            s === sMin ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();

        const bepText = type === 'long_call' ? `BEP: ${K + prem}`
            : type === 'long_put' ? `BEP: ${K - prem}`
            : type === 'short_call' ? `BEP: ${K + prem} (Maks Profit: +${prem})`
            : `BEP Bawah: ${K - prem * 2} | BEP Atas: ${K + prem * 2}`;
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#10b981"><strong>Titik Impas (Break-Even):</strong> ${bepText}</span>`;
    }

    [typeEl, kEl, premEl].forEach(el => el.addEventListener('change', update));
    [kEl, premEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 7. Black-Scholes & Greeks Lab
function renderBlackScholesLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Harga Spot (S₀): <strong id="bs-s-val">100</strong>
                <input type="range" id="bs-s" min="60" max="140" value="100">
            </label>
            <label>Volatilitas (σ %): <strong id="bs-vol-val">25%</strong>
                <input type="range" id="bs-vol" min="5" max="60" value="25">
            </label>
            <label>Waktu Jatuh Tempo (Tahun): <strong id="bs-t-val">0.5</strong>
                <input type="range" id="bs-t" min="0.1" max="2.0" step="0.1" value="0.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="bs-canvas"></canvas>
        <div class="lab-stats" id="bs-stats"></div>
    `;

    const sEl = container.querySelector('#bs-s');
    const volEl = container.querySelector('#bs-vol');
    const tEl = container.querySelector('#bs-t');
    const canvas = container.querySelector('#bs-canvas');
    const statsEl = container.querySelector('#bs-stats');

    const K = 100, r = 0.05;

    function bsCall(S, sigma, T) {
        const d1 = (Math.log(S / K) + (r + 0.5 * sigma * sigma) * T) / (sigma * Math.sqrt(T));
        const d2 = d1 - sigma * Math.sqrt(T);
        const call = S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
        const delta = normCDF(d1);
        const gamma = normPDF(d1) / (S * sigma * Math.sqrt(T));
        return { call, delta, gamma };
    }

    function update() {
        const S = +sEl.value;
        const sigma = +volEl.value / 100;
        const T = +tEl.value;
        container.querySelector('#bs-s-val').textContent = S;
        container.querySelector('#bs-vol-val').textContent = `${volEl.value}%`;
        container.querySelector('#bs-t-val').textContent = T.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Harga Saham (S) — Strike K=100', 'Harga Opsi Call');

        const mapX = s => pad.left + ((s - 60) / 80) * plotW;
        const mapY = c => height - pad.bottom - (c / 50) * plotH;

        // Intrinsic value
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let s = 60; s <= 140; s += 2) {
            const val = Math.max(s - K, 0);
            s === 60 ? ctx.moveTo(mapX(s), mapY(val)) : ctx.lineTo(mapX(s), mapY(val));
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Black-Scholes curve
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let s = 60; s <= 140; s += 2) {
            const res = bsCall(s, sigma, T);
            s === 60 ? ctx.moveTo(mapX(s), mapY(res.call)) : ctx.lineTo(mapX(s), mapY(res.call));
        }
        ctx.stroke();

        const cur = bsCall(S, sigma, T);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(mapX(S), mapY(cur.call), 6, 0, Math.PI * 2);
        ctx.fill();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#f43f5e">Harga Call: <strong>${cur.call.toFixed(2)}</strong></span>
            <span class="badge-dot" style="--dot:#38bdf8">Delta (Δ): <strong>${cur.delta.toFixed(3)}</strong></span>
            <span class="badge-dot" style="--dot:#10b981">Gamma (Γ): <strong>${cur.gamma.toFixed(4)}</strong></span>
        `;
    }

    [sEl, volEl, tEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 8. Monte Carlo & Kelly Criterion Lab
function renderMonteCarloLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Jalur Simulasi: <strong id="mc-n-val">40</strong>
                <input type="range" id="mc-n" min="10" max="150" step="10" value="40">
            </label>
            <label>Volatilitas (σ %): <strong id="mc-vol-val">25%</strong>
                <input type="range" id="mc-vol" min="10" max="60" step="5" value="25">
            </label>
            <button class="btn btn-sm btn-secondary" id="mc-run">Jalankan Simulasi</button>
        </div>
        <canvas class="lab-canvas" id="mc-canvas"></canvas>
        <div class="lab-stats" id="mc-stats"></div>
    `;

    const nEl = container.querySelector('#mc-n');
    const volEl = container.querySelector('#mc-vol');
    const runBtn = container.querySelector('#mc-run');
    const canvas = container.querySelector('#mc-canvas');
    const statsEl = container.querySelector('#mc-stats');

    function update() {
        const M = +nEl.value;
        const sigma = +volEl.value / 100;
        container.querySelector('#mc-n-val').textContent = M;
        container.querySelector('#mc-vol-val').textContent = `${volEl.value}%`;

        const S0 = 100, K = 100, r = 0.05, T = 1.0, steps = 50;
        const dt = T / steps;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Langkah Waktu (1 Tahun)', 'Harga Saham (S_t)');

        const paths = [];
        let minP = 100, maxP = 100;
        let payoffSum = 0;

        for (let m = 0; m < M; m++) {
            const p = [S0];
            for (let t = 1; t <= steps; t++) {
                const prev = p[t - 1];
                const next = prev * Math.exp((r - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * randn());
                p.push(next);
                if (next < minP) minP = next;
                if (next > maxP) maxP = next;
            }
            paths.push(p);
            payoffSum += Math.max(p[steps] - K, 0);
        }

        const mapX = i => pad.left + (i / steps) * plotW;
        const mapY = v => height - pad.bottom - ((v - minP * 0.95) / (maxP * 1.05 - minP * 0.95)) * plotH;

        paths.forEach((p, idx) => {
            ctx.strokeStyle = `hsla(${(idx * 27) % 360}, 75%, 60%, 0.45)`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            p.forEach((v, i) => i === 0 ? ctx.moveTo(mapX(i), mapY(v)) : ctx.lineTo(mapX(i), mapY(v)));
            ctx.stroke();
        });

        const mcCallPrice = Math.exp(-r * T) * (payoffSum / M);
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#38bdf8">Estimasi Harga Call (K=100, T=1th): <strong>${mcCallPrice.toFixed(2)}</strong> (dari ${M} jalur acak)</span>
        `;
    }

    nEl.addEventListener('input', update);
    volEl.addEventListener('input', update);
    runBtn.addEventListener('click', update);
    update();
}
