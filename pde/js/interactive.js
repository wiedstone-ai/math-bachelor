/**
 * interactive.js — 6 Lab Simulator Interaktif untuk PDE & Deret Fourier
 */

function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 640;
    const height = 250;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, width, height };
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-pde-class': return renderClassLab(container);
        case 'lab-pde-fourier': return renderFourierLab(container);
        case 'lab-pde-heat': return renderHeatLab(container);
        case 'lab-pde-wave': return renderWaveLab(container);
        case 'lab-pde-laplace': return renderLaplaceLab(container);
        case 'lab-pde-fdm': return renderFdmLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. PDE Classifier
function renderClassLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>A: <strong id="pc-a-val">1</strong><input type="range" id="pc-a" min="-2" max="2" value="1"></label>
            <label>B: <strong id="pc-b-val">0</strong><input type="range" id="pc-b" min="-4" max="4" value="0"></label>
            <label>C: <strong id="pc-c-val">1</strong><input type="range" id="pc-c" min="-2" max="2" value="1"></label>
        </div>
        <div id="pc-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const aEl = container.querySelector('#pc-a'), bEl = container.querySelector('#pc-b'), cEl = container.querySelector('#pc-c'), resEl = container.querySelector('#pc-res');
    function update() {
        const A = +aEl.value, B = +bEl.value, C = +cEl.value;
        container.querySelector('#pc-a-val').textContent = A;
        container.querySelector('#pc-b-val').textContent = B;
        container.querySelector('#pc-c-val').textContent = C;
        const D = B * B - 4 * A * C;
        const tipe = D < 0 ? 'ELIPTIK (Contoh: Laplace)' : D === 0 ? 'PARABOLIK (Contoh: Panas)' : 'HIPERBOLIK (Contoh: Gelombang)';
        resEl.innerHTML = `Diskriminan B² - 4AC = <strong>${D}</strong> → Tipe PDE: <strong>${tipe}</strong>`;
    }
    [aEl, bEl, cEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 2. Fourier Square Wave Approximation
function renderFourierLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Suku Harmonik (N): <strong id="fou-n-val">3</strong><input type="range" id="fou-n" min="1" max="15" value="3"></label>
        </div>
        <canvas class="lab-canvas" id="fou-canvas"></canvas>
    `;
    const nEl = container.querySelector('#fou-n'), canvas = container.querySelector('#fou-canvas');
    function update() {
        const N = +nEl.value; container.querySelector('#fou-n-val').textContent = N;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 30, plotW = width - 2 * pad, mapX = x => pad + ((x + Math.PI) / (2 * Math.PI)) * plotW;
        const mapY = y => height / 2 - y * 65;

        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(pad, height / 2); ctx.lineTo(width - pad, height / 2); ctx.stroke();
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
            const x = -Math.PI + (i / 200) * 2 * Math.PI;
            let sum = 0;
            for (let k = 0; k < N; k++) { const m = 2 * k + 1; sum += (4 / Math.PI) * (Math.sin(m * x) / m); }
            i === 0 ? ctx.moveTo(mapX(x), mapY(sum)) : ctx.lineTo(mapX(x), mapY(sum));
        }
        ctx.stroke();
    }
    nEl.addEventListener('input', update);
    update();
}

// 3. Heat Diffusion 1D
function renderHeatLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Waktu t: <strong id="ht-t-val">0.10</strong><input type="range" id="ht-t" min="0" max="1.0" step="0.05" value="0.10"></label>
        </div>
        <canvas class="lab-canvas" id="ht-canvas"></canvas>
    `;
    const tEl = container.querySelector('#ht-t'), canvas = container.querySelector('#ht-canvas');
    function update() {
        const t = +tEl.value; container.querySelector('#ht-t-val').textContent = t.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 36, plotW = width - 2 * pad, plotH = height - 60;
        const mapX = x => pad + x * plotW, mapY = u => height - 30 - u * plotH;
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
            const x = i / 80;
            const u = Math.sin(Math.PI * x) * Math.exp(-3 * t) + 0.4 * Math.sin(3 * Math.PI * x) * Math.exp(-27 * t);
            i === 0 ? ctx.moveTo(mapX(x), mapY(u)) : ctx.lineTo(mapX(x), mapY(u));
        }
        ctx.stroke();
    }
    tEl.addEventListener('input', update);
    update();
}

// 4. Standing Wave Lab
function renderWaveLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Mode Harmonik (n): <strong id="wv-n-val">2</strong><input type="range" id="wv-n" min="1" max="4" value="2"></label>
            <label>Fase Waktu (t): <strong id="wv-t-val">0.0</strong><input type="range" id="wv-t" min="0" max="6.28" step="0.2" value="0"></label>
        </div>
        <canvas class="lab-canvas" id="wv-canvas"></canvas>
    `;
    const nEl = container.querySelector('#wv-n'), tEl = container.querySelector('#wv-t'), canvas = container.querySelector('#wv-canvas');
    function update() {
        const n = +nEl.value, t = +tEl.value;
        container.querySelector('#wv-n-val').textContent = n;
        container.querySelector('#wv-t-val').textContent = t.toFixed(1);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 36, plotW = width - 2 * pad;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(pad, height / 2); ctx.lineTo(width - pad, height / 2); ctx.stroke();
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.6; ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
            const x = i / 80, u = Math.sin(n * Math.PI * x) * Math.cos(t);
            const px = pad + x * plotW, py = height / 2 - u * 80;
            i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.stroke();
    }
    [nEl, tEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 5. Laplace 2D Heatmap
function renderLaplaceLab(container) {
    container.innerHTML = `<canvas class="lab-canvas" id="lap-canvas"></canvas><div class="lab-stats"><span class="badge-dot" style="--dot:#e11d48">Sisi Atas = 100°C (Merah), Sisi Kiri/Kanan/Bawah = 0°C (Biru). Suhu di tengah meluruh mulus!</span></div>`;
    const canvas = container.querySelector('#lap-canvas');
    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height);
    const size = 180, sx = (width - size) / 2, sy = (height - size) / 2, N = 20, cell = size / N;
    for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
            const x = (c + 0.5) / N, y = 1 - (r + 0.5) / N;
            const temp = (4 / Math.PI) * Math.sin(Math.PI * x) * (Math.sinh(Math.PI * y) / Math.sinh(Math.PI));
            const hue = (1 - Math.min(1, Math.max(0, temp))) * 220;
            ctx.fillStyle = `hsl(${hue}, 85%, 60%)`;
            ctx.fillRect(sx + c * cell, sy + r * cell, cell + 0.5, cell + 0.5);
        }
    }
}

// 6. FDM 5-Point Stencil
function renderFdmLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Suhu Atas: <strong id="fdm-t-val">100</strong><input type="range" id="fdm-t" min="0" max="100" step="10" value="100"></label>
            <label>Suhu Bawah: <strong id="fdm-b-val">20</strong><input type="range" id="fdm-b" min="0" max="100" step="10" value="20"></label>
            <label>Suhu Kiri: <strong id="fdm-l-val">40</strong><input type="range" id="fdm-l" min="0" max="100" step="10" value="40"></label>
            <label>Suhu Kanan: <strong id="fdm-r-val">60</strong><input type="range" id="fdm-r" min="0" max="100" step="10" value="60"></label>
        </div>
        <div id="fdm-res" class="callout callout-info" style="text-align:center; font-size:1.05rem;"></div>
    `;
    const els = ['t', 'b', 'l', 'r'].map(k => container.querySelector(`#fdm-${k}`));
    const resEl = container.querySelector('#fdm-res');
    function update() {
        const vals = els.map(e => +e.value);
        ['t', 'b', 'l', 'r'].forEach((k, i) => container.querySelector(`#fdm-${k}-val`).textContent = vals[i]);
        const avg = vals.reduce((a, b) => a + b, 0) / 4;
        resEl.innerHTML = `Suhu Titik Tengah u_{i,j} = (${vals.join(' + ')}) / 4 = <strong>${avg.toFixed(1)}°</strong>`;
    }
    els.forEach(e => e.addEventListener('input', update));
    update();
}
