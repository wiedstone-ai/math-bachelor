/**
 * interactive.js — 7 Lab Simulator Interaktif untuk ODE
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
        case 'lab-ode-slope': return renderSlopeLab(container);
        case 'lab-ode-logistic': return renderLogisticLab(container);
        case 'lab-ode-rc': return renderRcLab(container);
        case 'lab-ode-osc': return renderOscLab(container);
        case 'lab-ode-resonance': return renderResonanceLab(container);
        case 'lab-ode-step': return renderStepLab(container);
        case 'lab-ode-euler': return renderEulerLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Slope Field Lab: dy/dx = x - y
function renderSlopeLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Syarat Awal y(0): <strong id="slp-y0-val">2.0</strong>
                <input type="range" id="slp-y0" min="-2" max="4" step="0.5" value="2">
            </label>
        </div>
        <canvas class="lab-canvas" id="slp-canvas"></canvas>
        <div class="lab-stats" id="slp-stats"></div>
    `;
    const y0El = container.querySelector('#slp-y0');
    const canvas = container.querySelector('#slp-canvas');
    const statsEl = container.querySelector('#slp-stats');

    function update() {
        const y0 = +y0El.value;
        container.querySelector('#slp-y0-val').textContent = y0.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'x (0 s/d 4)', 'y (dy/dx = x - y)');

        const mapX = x => pad.left + (x / 4) * plotW;
        const mapY = y => height - pad.bottom - ((y + 2.5) / 7) * plotH;

        // Draw slope field arrows
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        for (let x = 0.2; x <= 3.8; x += 0.4) {
            for (let y = -2; y <= 4; y += 0.6) {
                const m = x - y;
                const ang = Math.atan(m);
                const len = 0.14;
                const dx = Math.cos(ang) * len;
                const dy = Math.sin(ang) * len;
                ctx.beginPath();
                ctx.moveTo(mapX(x - dx), mapY(y - dy));
                ctx.lineTo(mapX(x + dx), mapY(y + dy));
                ctx.stroke();
            }
        }

        // Exact solution y(x) = x - 1 + (y0 + 1)*e^(-x)
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let x = 0; x <= 4; x += 0.08) {
            const y = x - 1 + (y0 + 1) * Math.exp(-x);
            x === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">Kurva Solusi IVP dengan y(0) = <strong>${y0.toFixed(1)}</strong> mengikuti arah panah medan kemiringan!</span>`;
    }

    y0El.addEventListener('input', update);
    update();
}

// 2. Logistic Growth Lab
function renderLogisticLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Laju Pertumbuhan (r): <strong id="log-r-val">0.8</strong>
                <input type="range" id="log-r" min="0.2" max="1.6" step="0.1" value="0.8">
            </label>
            <label>Kapasitas Maksimum (K): <strong id="log-k-val">100</strong>
                <input type="range" id="log-k" min="40" max="140" step="10" value="100">
            </label>
        </div>
        <canvas class="lab-canvas" id="log-canvas"></canvas>
        <div class="lab-stats" id="log-stats"></div>
    `;
    const rEl = container.querySelector('#log-r');
    const kEl = container.querySelector('#log-k');
    const canvas = container.querySelector('#log-canvas');
    const statsEl = container.querySelector('#log-stats');

    function update() {
        const r = +rEl.value;
        const K = +kEl.value;
        const P0 = 5;
        container.querySelector('#log-r-val').textContent = r.toFixed(1);
        container.querySelector('#log-k-val').textContent = K;

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu (t)', 'Populasi / Pasar P(t)');

        const mapX = t => pad.left + (t / 10) * plotW;
        const mapY = p => height - pad.bottom - (p / 150) * plotH;

        // Carrying capacity K line
        ctx.strokeStyle = '#e11d48';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(K));
        ctx.lineTo(mapX(10), mapY(K));
        ctx.stroke();
        ctx.setLineDash([]);

        // Logistic curve
        const A = (K - P0) / P0;
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let t = 0; t <= 10; t += 0.2) {
            const p = K / (1 + A * Math.exp(-r * t));
            t === 0 ? ctx.moveTo(mapX(t), mapY(p)) : ctx.lineTo(mapX(t), mapY(p));
        }
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">Kurva-S Logistik melandai dan berhenti di batas K = <strong>${K}</strong></span>`;
    }

    [rEl, kEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 3. RC Circuit Transient Lab
function renderRcLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Konstanta Waktu (τ = R·C): <strong id="rc-tau-val">2.0</strong> detik
                <input type="range" id="rc-tau" min="0.5" max="5.0" step="0.5" value="2.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="rc-canvas"></canvas>
        <div class="lab-stats" id="rc-stats"></div>
    `;
    const tauEl = container.querySelector('#rc-tau');
    const canvas = container.querySelector('#rc-canvas');
    const statsEl = container.querySelector('#rc-stats');

    function update() {
        const tau = +tauEl.value;
        container.querySelector('#rc-tau-val').textContent = tau.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu t (detik)', 'Tegangan Kapasitor (V)');

        const mapX = t => pad.left + (t / 12) * plotW;
        const mapY = v => height - pad.bottom - (v / 14) * plotH;

        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(12));
        ctx.lineTo(mapX(12), mapY(12));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let t = 0; t <= 12; t += 0.2) {
            const v = 12 * (1 - Math.exp(-t / tau));
            t === 0 ? ctx.moveTo(mapX(t), mapY(v)) : ctx.lineTo(mapX(t), mapY(v));
        }
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Pada t = τ (${tau.toFixed(1)}s), tegangan mencapai 63,2% dari 12V (<strong>7,58 V</strong>)</span>`;
    }

    tauEl.addEventListener('input', update);
    update();
}

// 4. Damped Oscillation Lab (m=1, k=4 => critical c = 4)
function renderOscLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Koefisien Redaman (c): <strong id="osc-c-val">0.8</strong>
                <input type="range" id="osc-c" min="0" max="6.0" step="0.4" value="0.8">
            </label>
        </div>
        <canvas class="lab-canvas" id="osc-canvas"></canvas>
        <div class="lab-stats" id="osc-stats"></div>
    `;
    const cEl = container.querySelector('#osc-c');
    const canvas = container.querySelector('#osc-canvas');
    const statsEl = container.querySelector('#osc-stats');

    function update() {
        const c = +cEl.value;
        container.querySelector('#osc-c-val').textContent = c.toFixed(1);

        // Simulate y'' + c y' + 4 y = 0, y(0)=1, y'(0)=0 via small step RK2
        const dt = 0.02, tMax = 10;
        const pts = [];
        let y = 1, v = 0;
        for (let t = 0; t <= tMax; t += dt) {
            pts.push({ t, y });
            const a = -c * v - 4 * y;
            y += v * dt;
            v += a * dt;
        }

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu t (detik)', 'Simpangan Pegas y(t)');

        const mapX = t => pad.left + (t / tMax) * plotW;
        const mapY = val => height - pad.bottom - ((val + 1.2) / 2.4) * plotH;

        ctx.strokeStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(0));
        ctx.lineTo(mapX(tMax), mapY(0));
        ctx.stroke();

        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(mapX(p.t), mapY(p.y)) : ctx.lineTo(mapX(p.t), mapY(p.y)));
        ctx.stroke();

        const regime = c === 0 ? 'Undamped (Osilasi Abadi)'
            : c < 4 ? 'Underdamped (Berosilasi Mengecil)'
                : c === 4 ? 'Critically Damped (Berhenti Tercepat!)'
                    : 'Overdamped (Kembali Pelan)';
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Status Sistem: <strong>${regime}</strong></span>`;
    }

    cEl.addEventListener('input', update);
    update();
}

// 5. Resonance Lab
function renderResonanceLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Frekuensi Dorongan Luar (ω) — Alami ω₀=2.0: <strong id="res-w-val">1.6</strong>
                <input type="range" id="res-w" min="0.6" max="3.0" step="0.1" value="1.6">
            </label>
        </div>
        <canvas class="lab-canvas" id="res-canvas"></canvas>
        <div class="lab-stats" id="res-stats"></div>
    `;
    const wEl = container.querySelector('#res-w');
    const canvas = container.querySelector('#res-canvas');
    const statsEl = container.querySelector('#res-stats');

    function update() {
        const w = +wEl.value;
        const w0 = 2.0;
        container.querySelector('#res-w-val').textContent = w.toFixed(1);

        const dt = 0.03, tMax = 20;
        const pts = [];
        let y = 0, v = 0;
        for (let t = 0; t <= tMax; t += dt) {
            pts.push({ t, y });
            const a = Math.cos(w * t) - w0 * w0 * y;
            y += v * dt;
            v += a * dt;
        }

        const maxY = Math.max(2.5, ...pts.map(p => Math.abs(p.y))) * 1.1;
        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu t', 'Amplitudo Getaran');

        const mapX = t => pad.left + (t / tMax) * plotW;
        const mapY = val => height - pad.bottom - ((val + maxY) / (2 * maxY)) * plotH;

        ctx.strokeStyle = Math.abs(w - w0) < 0.15 ? '#e11d48' : '#d97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(mapX(p.t), mapY(p.y)) : ctx.lineTo(mapX(p.t), mapY(p.y)));
        ctx.stroke();

        statsEl.innerHTML = Math.abs(w - w0) < 0.15
            ? `<span class="badge-dot" style="--dot:#e11d48"><strong>RESONANSI!</strong> ω ≈ ω₀ membuat amplitudo terus membesar!</span>`
            : `<span class="badge-dot" style="--dot:#d97706">Frekuensi ω = <strong>${w.toFixed(1)}</strong> (Coba geser tepat ke 2.0!)</span>`;
    }

    wEl.addEventListener('input', update);
    update();
}

// 6. Laplace Step Response Lab
function renderStepLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Kecepatan Respon (a pada 1/(s+a)): <strong id="stp-a-val">1.0</strong>
                <input type="range" id="stp-a" min="0.3" max="3.0" step="0.1" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="stp-canvas"></canvas>
        <div class="lab-stats" id="stp-stats"></div>
    `;
    const aEl = container.querySelector('#stp-a');
    const canvas = container.querySelector('#stp-canvas');
    const statsEl = container.querySelector('#stp-stats');

    function update() {
        const a = +aEl.value;
        container.querySelector('#stp-a-val').textContent = a.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Waktu t (Saklar ON di t=1)', 'Output y(t)');

        const mapX = t => pad.left + (t / 8) * plotW;
        const mapY = y => height - pad.bottom - (y / 1.3) * plotH;

        // Step input
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(0));
        ctx.lineTo(mapX(1), mapY(0));
        ctx.lineTo(mapX(1), mapY(1));
        ctx.lineTo(mapX(8), mapY(1));
        ctx.stroke();
        ctx.setLineDash([]);

        // System response
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let t = 0; t <= 8; t += 0.1) {
            const y = t < 1 ? 0 : 1 - Math.exp(-a * (t - 1));
            t === 0 ? ctx.moveTo(mapX(t), mapY(y)) : ctx.lineTo(mapX(t), mapY(y));
        }
        ctx.stroke();

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">Respon Laplace terhadap Step Input u(t-1)</span>`;
    }

    aEl.addEventListener('input', update);
    update();
}

// 7. Euler Numerical Method Lab
function renderEulerLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Ukuran Langkah Euler (h): <strong id="eul-h-val">0.50</strong>
                <input type="range" id="eul-h" min="0.1" max="1.0" step="0.1" value="0.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="eul-canvas"></canvas>
        <div class="lab-stats" id="eul-stats"></div>
    `;
    const hEl = container.querySelector('#eul-h');
    const canvas = container.querySelector('#eul-canvas');
    const statsEl = container.querySelector('#eul-stats');

    function update() {
        const h = +hEl.value;
        container.querySelector('#eul-h-val').textContent = h.toFixed(2);

        const tMax = 3;
        const pts = [{ t: 0, y: 1 }];
        let t = 0, y = 1;
        while (t < tMax - 1e-6) {
            const step = Math.min(h, tMax - t);
            y = y + step * y; // y' = y
            t += step;
            pts.push({ t, y });
        }

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 't (0 s/d 3)', 'y(t) untuk y\' = y, y(0) = 1');

        const mapX = vt => pad.left + (vt / tMax) * plotW;
        const mapY = vy => height - pad.bottom - (vy / 22) * plotH;

        // Exact e^t
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let vt = 0; vt <= tMax; vt += 0.05) {
            vt === 0 ? ctx.moveTo(mapX(vt), mapY(Math.exp(vt))) : ctx.lineTo(mapX(vt), mapY(Math.exp(vt)));
        }
        ctx.stroke();

        // Euler polyline
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(mapX(p.t), mapY(p.y)) : ctx.lineTo(mapX(p.t), mapY(p.y)));
        ctx.stroke();

        const exactEnd = Math.exp(3);
        const eulerEnd = pts[pts.length - 1].y;
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#059669">Eksak e³ = <strong>${exactEnd.toFixed(2)}</strong></span>
            <span class="badge-dot" style="--dot:#e11d48">Euler (h=${h.toFixed(2)}) = <strong>${eulerEnd.toFixed(2)}</strong> (Galat: ${Math.abs(exactEnd - eulerEnd).toFixed(2)})</span>
        `;
    }

    hEl.addEventListener('input', update);
    update();
}
