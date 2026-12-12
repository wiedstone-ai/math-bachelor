/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Geometri Analitik & Analisis Vektor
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
        case 'lab-ag-conic': return renderConicLab(container);
        case 'lab-ag-plane': return renderPlaneLab(container);
        case 'lab-ag-curve': return renderCurveLab(container);
        case 'lab-ag-dir': return renderDirLab(container);
        case 'lab-ag-green': return renderGreenLab(container);
        case 'lab-ag-flux': return renderFluxLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Conic Sections Eccentricity
function renderConicLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Eksentrisitas (e): <strong id="con-e-val">0.60</strong><input type="range" id="con-e" min="0" max="1.4" step="0.1" value="0.6"></label>
        </div>
        <canvas class="lab-canvas" id="con-canvas"></canvas>
        <div class="lab-stats" id="con-stats"></div>
    `;
    const eEl = container.querySelector('#con-e'), canvas = container.querySelector('#con-canvas'), statsEl = container.querySelector('#con-stats');
    function update() {
        const e = +eEl.value; container.querySelector('#con-e-val').textContent = e.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(width, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, height); ctx.stroke();

        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.6;
        if (e < 1) {
            const a = 90, b = a * Math.sqrt(1 - e * e);
            ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (Math.abs(e - 1) < 0.01) {
            ctx.beginPath();
            for (let y = -90; y <= 90; y += 3) { const x = (y * y) / 80 - 40; y === -90 ? ctx.moveTo(cx + x, cy - y) : ctx.lineTo(cx + x, cy - y); }
            ctx.stroke();
        } else {
            const a = 40, b = a * Math.sqrt(e * e - 1);
            for (const sgn of [-1, 1]) {
                ctx.beginPath();
                for (let t = -1.3; t <= 1.3; t += 0.1) {
                    const x = sgn * a * Math.cosh(t), y = b * Math.sinh(t);
                    t === -1.3 ? ctx.moveTo(cx + x, cy - y) : ctx.lineTo(cx + x, cy - y);
                }
                ctx.stroke();
            }
        }
        const label = e === 0 ? 'Lingkaran (e = 0)' : e < 1 ? 'Elips (0 < e < 1)' : Math.abs(e - 1) < 0.01 ? 'Parabola (e = 1)' : 'Hiperbola (e > 1)';
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">Jenis Irisan Kerucut: <strong>${label}</strong></span>`;
    }
    eEl.addEventListener('input', update);
    update();
}

// 2. Point-to-Line Projection
function renderPlaneLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Koordinat x titik P: <strong id="pln-x-val">2.0</strong><input type="range" id="pln-x" min="-2" max="4" step="0.5" value="2"></label>
        </div>
        <canvas class="lab-canvas" id="pln-canvas"></canvas>
        <div class="lab-stats" id="pln-stats"></div>
    `;
    const xEl = container.querySelector('#pln-x'), canvas = container.querySelector('#pln-canvas'), statsEl = container.querySelector('#pln-stats');
    function update() {
        const px = +xEl.value, py = 3;
        container.querySelector('#pln-x-val').textContent = px.toFixed(1);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const s = 26, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;
        // Line x + y = 2 => y = 2 - x
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(mapX(-6), mapY(8)); ctx.lineTo(mapX(6), mapY(-4)); ctx.stroke();
        const dist = Math.abs(px + py - 2) / Math.SQRT2;
        const fx = px - (px + py - 2) / 2, fy = py - (px + py - 2) / 2;
        ctx.strokeStyle = '#e11d48'; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(mapX(px), mapY(py)); ctx.lineTo(mapX(fx), mapY(fy)); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(px), mapY(py), 5, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Jarak Terpendek dari P(${px.toFixed(1)}, 3) ke x + y = 2 adalah <strong>${dist.toFixed(2)}</strong></span>`;
    }
    xEl.addEventListener('input', update);
    update();
}

// 3. Parametric Curve Tangent Vector T(t)
function renderCurveLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Parameter Waktu (t): <strong id="crv-t-val">1.0</strong><input type="range" id="crv-t" min="0" max="6.28" step="0.2" value="1.0"></label>
        </div>
        <canvas class="lab-canvas" id="crv-canvas"></canvas>
    `;
    const tEl = container.querySelector('#crv-t'), canvas = container.querySelector('#crv-canvas');
    function update() {
        const t0 = +tEl.value; container.querySelector('#crv-t-val').textContent = t0.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2;
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.2; ctx.beginPath();
        for (let t = 0; t <= 6.35; t += 0.08) {
            const x = cx + 110 * Math.cos(t), y = cy - 75 * Math.sin(2 * t);
            t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        const px = cx + 110 * Math.cos(t0), py = cy - 75 * Math.sin(2 * t0);
        const dx = -110 * Math.sin(t0), dy = -150 * Math.cos(2 * t0), mag = Math.hypot(dx, dy) || 1;
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (dx / mag) * 45, py + (dy / mag) * 45); ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
    }
    tEl.addEventListener('input', update);
    update();
}

// 4. Directional Derivative Lab
function renderDirLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Sudut Arah Jalan u (θ): <strong id="dir-a-val">30°</strong><input type="range" id="dir-a" min="0" max="360" step="10" value="30"></label>
        </div>
        <canvas class="lab-canvas" id="dir-canvas"></canvas>
        <div class="lab-stats" id="dir-stats"></div>
    `;
    const aEl = container.querySelector('#dir-a'), canvas = container.querySelector('#dir-canvas'), statsEl = container.querySelector('#dir-stats');
    function update() {
        const deg = +aEl.value, rad = (deg * Math.PI) / 180;
        container.querySelector('#dir-a-val').textContent = `${deg}°`;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(cx, cy, 70, 0, Math.PI * 2); ctx.stroke();
        // Gradient fixed at 0 deg with mag 5
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 85, cy); ctx.stroke();
        // Direction u
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 60 * Math.cos(rad), cy - 60 * Math.sin(rad)); ctx.stroke();
        const du = 5 * Math.cos(rad);
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Turunan Berarah D_u f = ||∇f|| cos(θ) = <strong>${du.toFixed(2)}</strong></span>`;
    }
    aEl.addEventListener('input', update);
    update();
}

// 5. Green's Theorem Lab
function renderGreenLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jari-jari Lingkaran C (R): <strong id="grn-r-val">2.0</strong><input type="range" id="grn-r" min="1" max="4" step="0.5" value="2"></label>
        </div>
        <div id="grn-out" class="callout callout-info" style="text-align:center;"></div>
    `;
    const rEl = container.querySelector('#grn-r'), outEl = container.querySelector('#grn-out');
    function update() {
        const R = +rEl.value; container.querySelector('#grn-r-val').textContent = R.toFixed(1);
        const area = Math.PI * R * R;
        outEl.innerHTML = `Untuk F = (-y, x) di lingkaran berjari-jari R = ${R.toFixed(1)}:<br>Luas = πR² = <strong>${area.toFixed(2)}</strong> → Sirkulasi Pinggiran = ∬ 2 dA = <strong>${(2 * area).toFixed(2)}</strong>`;
    }
    rEl.addEventListener('input', update);
    update();
}

// 6. Gauss Flux Lab
function renderFluxLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Kekuatan Sumber di Pusat (Q): <strong id="flx-q-val">3</strong><input type="range" id="flx-q" min="1" max="8" value="3"></label>
        </div>
        <canvas class="lab-canvas" id="flx-canvas"></canvas>
        <div class="lab-stats" id="flx-stats"></div>
    `;
    const qEl = container.querySelector('#flx-q'), canvas = container.querySelector('#flx-canvas'), statsEl = container.querySelector('#flx-stats');
    function update() {
        const Q = +qEl.value; container.querySelector('#flx-q-val').textContent = Q;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2, R = 70;
        ctx.fillStyle = 'rgba(225, 29, 72, 0.1)'; ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const rays = Q * 4;
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.6;
        for (let i = 0; i < rays; i++) {
            const a = (i / rays) * Math.PI * 2;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + (R + 25) * Math.cos(a), cy + (R + 25) * Math.sin(a)); ctx.stroke();
        }
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Total Garis Fluks Menembus Permukaan Tertutup = <strong>${rays}</strong> (sebanding dengan sumber Q=${Q})</span>`;
    }
    qEl.addEventListener('input', update);
    update();
}
