/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Fungsi Variabel Kompleks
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

function drawArgandAxes(ctx, w, h) {
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-ca-argand': return renderArgandLab(container);
        case 'lab-ca-cr': return renderCrLab(container);
        case 'lab-ca-exp': return renderExpLab(container);
        case 'lab-ca-cauchy': return renderCauchyLab(container);
        case 'lab-ca-laurent': return renderLaurentLab(container);
        case 'lab-ca-residue': return renderResidueLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Argand Multiplication Lab
function renderArgandLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Sudut z₁ (θ₁): <strong id="arg-t1-val">30°</strong><input type="range" id="arg-t1" min="0" max="180" step="10" value="30"></label>
            <label>Sudut z₂ (θ₂): <strong id="arg-t2-val">45°</strong><input type="range" id="arg-t2" min="0" max="180" step="10" value="45"></label>
        </div>
        <canvas class="lab-canvas" id="arg-canvas"></canvas>
        <div class="lab-stats" id="arg-stats"></div>
    `;
    const t1El = container.querySelector('#arg-t1'), t2El = container.querySelector('#arg-t2');
    const canvas = container.querySelector('#arg-canvas'), statsEl = container.querySelector('#arg-stats');
    function update() {
        const t1 = +t1El.value, t2 = +t2El.value, ts = t1 + t2;
        container.querySelector('#arg-t1-val').textContent = `${t1}°`;
        container.querySelector('#arg-t2-val').textContent = `${t2}°`;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height); drawArgandAxes(ctx, width, height);
        const cx = width / 2, cy = height / 2, drawZ = (deg, r, col) => {
            const rad = (deg * Math.PI) / 180, x = cx + r * Math.cos(rad), y = cy - r * Math.sin(rad);
            ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
            ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        };
        drawZ(t1, 60, '#0284c7'); drawZ(t2, 60, '#059669'); drawZ(ts, 90, '#e11d48');
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Sudut hasil perkalian z₁·z₂ = θ₁ + θ₂ = <strong>${ts}°</strong></span>`;
    }
    [t1El, t2El].forEach(e => e.addEventListener('input', update));
    update();
}

// 2. Conformal Mapping w = z^2
function renderCrLab(container) {
    container.innerHTML = `<canvas class="lab-canvas" id="cr-canvas"></canvas><div class="lab-stats"><span class="badge-dot" style="--dot:#0284c7">Pemetaan Konformal w = z² mempertahankan sudut potong 90° antara kurva biru dan hijau!</span></div>`;
    const canvas = container.querySelector('#cr-canvas');
    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height); drawArgandAxes(ctx, width, height);
    const s = 26, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;
    for (const c of [0.5, 1.0, 1.5]) {
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.8; ctx.beginPath();
        for (let y = -2; y <= 2; y += 0.1) { const u = c * c - y * y, v = 2 * c * y; y === -2 ? ctx.moveTo(mapX(u), mapY(v)) : ctx.lineTo(mapX(u), mapY(v)); }
        ctx.stroke();
        ctx.strokeStyle = '#10b981'; ctx.beginPath();
        for (let x = -2; x <= 2; x += 0.1) { const u = x * x - c * c, v = 2 * x * c; x === -2 ? ctx.moveTo(mapX(u), mapY(v)) : ctx.lineTo(mapX(u), mapY(v)); }
        ctx.stroke();
    }
}

// 3. Complex Exponential Spiral
function renderExpLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Bagian Real (a): <strong id="exp-a-val">0.15</strong><input type="range" id="exp-a" min="-0.3" max="0.3" step="0.05" value="0.15"></label>
        </div>
        <canvas class="lab-canvas" id="exp-canvas"></canvas>
    `;
    const aEl = container.querySelector('#exp-a'), canvas = container.querySelector('#exp-canvas');
    function update() {
        const a = +aEl.value; container.querySelector('#exp-a-val').textContent = a.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height); drawArgandAxes(ctx, width, height);
        const cx = width / 2, cy = height / 2;
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.4; ctx.beginPath();
        for (let t = 0; t <= 12; t += 0.1) {
            const r = 35 * Math.exp(a * t);
            const x = cx + r * Math.cos(t), y = cy - r * Math.sin(t);
            t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    aEl.addEventListener('input', update);
    update();
}

// 4. Cauchy Contour Pole Position
function renderCauchyLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Posisi Kutub z₀ (pada sumbu real): <strong id="cau-z-val">0.5</strong>
                <input type="range" id="cau-z" min="-2.5" max="2.5" step="0.25" value="0.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="cau-canvas"></canvas>
        <div class="lab-stats" id="cau-stats"></div>
    `;
    const zEl = container.querySelector('#cau-z'), canvas = container.querySelector('#cau-canvas'), statsEl = container.querySelector('#cau-stats');
    function update() {
        const z0 = +zEl.value; container.querySelector('#cau-z-val').textContent = z0.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height); drawArgandAxes(ctx, width, height);
        const cx = width / 2, cy = height / 2, R = 65; // R = 1.5
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
        const px = cx + (z0 / 1.5) * R;
        const inside = Math.abs(z0) < 1.5;
        ctx.fillStyle = inside ? '#e11d48' : '#64748b'; ctx.beginPath(); ctx.arc(px, cy, 6, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = inside
            ? `<span class="badge-dot" style="--dot:#e11d48">z₀ di DALAM kontur |z|=1,5 → ∮ 1/(z-z₀) dz = <strong>2πi</strong></span>`
            : `<span class="badge-dot" style="--dot:#64748b">z₀ di LUAR kontur |z|=1,5 → ∮ 1/(z-z₀) dz = <strong>0</strong> (Cauchy-Goursat)</span>`;
    }
    zEl.addEventListener('input', update);
    update();
}

// 5. Laurent / Taylor Convergence Radius
function renderLaurentLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jarak Singularitas Terdekat |z₀|: <strong id="lau-r-val">1.5</strong>
                <input type="range" id="lau-r" min="0.5" max="2.5" step="0.25" value="1.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="lau-canvas"></canvas>
        <div class="lab-stats" id="lau-stats"></div>
    `;
    const rEl = container.querySelector('#lau-r'), canvas = container.querySelector('#lau-canvas'), statsEl = container.querySelector('#lau-stats');
    function update() {
        const R = +rEl.value; container.querySelector('#lau-r-val').textContent = R.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height); drawArgandAxes(ctx, width, height);
        const cx = width / 2, cy = height / 2, pxR = R * 42;
        ctx.fillStyle = 'rgba(245, 158, 11, 0.2)'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, pxR, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(cx + pxR, cy, 5.5, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">Jari-jari konvergensi Deret Taylor mentok tepat di singularitas: <strong>R = ${R.toFixed(2)}</strong></span>`;
    }
    rEl.addEventListener('input', update);
    update();
}

// 6. Residue Theorem Multi-Pole Lab
function renderResidueLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jari-jari Kontur R: <strong id="resd-r-val">1.5</strong>
                <input type="range" id="resd-r" min="0.5" max="3.0" step="0.25" value="1.5">
            </label>
        </div>
        <div id="resd-out" class="callout callout-info" style="text-align:center;"></div>
    `;
    const rEl = container.querySelector('#resd-r'), outEl = container.querySelector('#resd-out');
    // Poles at z=1 (Res=2) and z=2.2 (Res=3)
    function update() {
        const R = +rEl.value; container.querySelector('#resd-r-val').textContent = R.toFixed(2);
        let sumRes = 0; const active = [];
        if (R > 1.0) { sumRes += 2; active.push('z=1 (Res=2)'); }
        if (R > 2.2) { sumRes += 3; active.push('z=2,2 (Res=3)'); }
        outEl.innerHTML = `Kutub di dalam |z|=${R.toFixed(2)}: <strong>${active.length ? active.join(', ') : 'Tidak ada'}</strong><br>Nilai Integral Kontur = 2πi × (${sumRes}) = <strong>${2 * sumRes}πi</strong>`;
    }
    rEl.addEventListener('input', update);
    update();
}
