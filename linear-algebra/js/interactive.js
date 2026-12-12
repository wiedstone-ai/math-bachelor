/**
 * interactive.js — 7 Lab Simulator Interaktif untuk Aljabar Linear I & II
 */

function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 640;
    const height = 260;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, width, height };
}

function drawAxes2D(ctx, width, height) {
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, height / 2); ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0); ctx.lineTo(width / 2, height);
    ctx.stroke();
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-la-spl': return renderSplLab(container);
        case 'lab-la-det': return renderDetLab(container);
        case 'lab-la-span': return renderSpanLab(container);
        case 'lab-la-trans': return renderTransLab(container);
        case 'lab-la-eigen': return renderEigenLab(container);
        case 'lab-la-proj': return renderProjLab(container);
        case 'lab-la-svd': return renderSvdLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. SPL 2-Lines Intersection
function renderSplLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Kemiringan Garis 2 (m₂): <strong id="spl-m-val">-1.0</strong><input type="range" id="spl-m" min="-2" max="2" step="0.5" value="-1"></label>
            <label>Titik Potong Y Garis 2 (c₂): <strong id="spl-c-val">2.0</strong><input type="range" id="spl-c" min="-3" max="3" step="0.5" value="2"></label>
        </div>
        <canvas class="lab-canvas" id="spl-canvas"></canvas>
        <div class="lab-stats" id="spl-stats"></div>
    `;
    const mEl = container.querySelector('#spl-m'), cEl = container.querySelector('#spl-c');
    const canvas = container.querySelector('#spl-canvas'), statsEl = container.querySelector('#spl-stats');

    function update() {
        const m2 = +mEl.value, c2 = +cEl.value;
        const m1 = 1, c1 = 0; // y = x
        container.querySelector('#spl-m-val').textContent = m2.toFixed(1);
        container.querySelector('#spl-c-val').textContent = c2.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);

        const s = 26, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;
        const drawLine = (m, c, col) => {
            ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath();
            ctx.moveTo(mapX(-10), mapY(m * -10 + c));
            ctx.lineTo(mapX(10), mapY(m * 10 + c));
            ctx.stroke();
        };
        drawLine(m1, c1, '#0284c7');
        drawLine(m2, c2, '#059669');

        if (Math.abs(m1 - m2) < 0.01) {
            statsEl.innerHTML = Math.abs(c1 - c2) < 0.01
                ? `<span class="badge-dot" style="--dot:#059669">Garis berimpit → <strong>Tak hingga solusi!</strong></span>`
                : `<span class="badge-dot" style="--dot:#e11d48">Garis sejajar → <strong>Tidak ada solusi (SPL tak konsisten)</strong></span>`;
        } else {
            const ix = (c2 - c1) / (m1 - m2), iy = m1 * ix + c1;
            ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(ix), mapY(iy), 5.5, 0, Math.PI * 2); ctx.fill();
            statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Solusi Unik: <strong>(${ix.toFixed(2)}, ${iy.toFixed(2)})</strong></span>`;
        }
    }
    [mEl, cEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 2. Determinant Area Lab
function renderDetLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Vektor v₁ = (a, 1) → a: <strong id="det-a-val">3.0</strong><input type="range" id="det-a" min="-3" max="4" step="0.5" value="3"></label>
            <label>Vektor v₂ = (1, d) → d: <strong id="det-d-val">2.5</strong><input type="range" id="det-d" min="-2" max="4" step="0.5" value="2.5"></label>
        </div>
        <canvas class="lab-canvas" id="det-canvas"></canvas>
        <div class="lab-stats" id="det-stats"></div>
    `;
    const aEl = container.querySelector('#det-a'), dEl = container.querySelector('#det-d');
    const canvas = container.querySelector('#det-canvas'), statsEl = container.querySelector('#det-stats');

    function update() {
        const a = +aEl.value, d = +dEl.value;
        container.querySelector('#det-a-val').textContent = a.toFixed(1);
        container.querySelector('#det-d-val').textContent = d.toFixed(1);

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);

        const s = 26, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.28)'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(0));
        ctx.lineTo(mapX(a), mapY(1));
        ctx.lineTo(mapX(a + 1), mapY(1 + d));
        ctx.lineTo(mapX(1), mapY(d));
        ctx.closePath(); ctx.fill(); ctx.stroke();

        const det = a * d - 1 * 1;
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">det(A) = (${a.toFixed(1)})(${d.toFixed(1)}) - 1 = <strong>${det.toFixed(2)}</strong> (Luas = ${Math.abs(det).toFixed(2)})</span>`;
    }
    [aEl, dEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 3. Linear Combination Span Lab
function renderSpanLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Skalar c₁: <strong id="sp-c1-val">1.5</strong><input type="range" id="sp-c1" min="-2" max="2" step="0.25" value="1.5"></label>
            <label>Skalar c₂: <strong id="sp-c2-val">1.0</strong><input type="range" id="sp-c2" min="-2" max="2" step="0.25" value="1.0"></label>
        </div>
        <canvas class="lab-canvas" id="sp-canvas"></canvas>
        <div class="lab-stats" id="sp-stats"></div>
    `;
    const c1El = container.querySelector('#sp-c1'), c2El = container.querySelector('#sp-c2');
    const canvas = container.querySelector('#sp-canvas'), statsEl = container.querySelector('#sp-stats');

    function update() {
        const c1 = +c1El.value, c2 = +c2El.value;
        container.querySelector('#sp-c1-val').textContent = c1.toFixed(2);
        container.querySelector('#sp-c2-val').textContent = c2.toFixed(2);
        const rx = c1 * 2 + c2 * 0.5, ry = c1 * 0.5 + c2 * 2;

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);
        const s = 24, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;

        const drawVec = (x, y, col) => {
            ctx.strokeStyle = col; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(mapX(0), mapY(0)); ctx.lineTo(mapX(x), mapY(y)); ctx.stroke();
            ctx.fillStyle = col; ctx.beginPath(); ctx.arc(mapX(x), mapY(y), 4, 0, Math.PI * 2); ctx.fill();
        };
        drawVec(c1 * 2, c1 * 0.5, '#0284c7');
        drawVec(c2 * 0.5, c2 * 2, '#d97706');
        drawVec(rx, ry, '#e11d48');
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Hasil c₁v₁ + c₂v₂ = <strong>(${rx.toFixed(2)}, ${ry.toFixed(2)})</strong></span>`;
    }
    [c1El, c2El].forEach(e => e.addEventListener('input', update));
    update();
}

// 4. 2D Linear Transformation Lab
function renderTransLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jenis Transformasi:
                <select id="tr-type">
                    <option value="rot">Rotasi 45°</option>
                    <option value="shear">Shearing (Geser Miring)</option>
                    <option value="scale">Skala (2x, 0.5y)</option>
                    <option value="refl">Refleksi Sumbu-Y</option>
                </select>
            </label>
        </div>
        <canvas class="lab-canvas" id="tr-canvas"></canvas>
    `;
    const typeEl = container.querySelector('#tr-type'), canvas = container.querySelector('#tr-canvas');
    function update() {
        const t = typeEl.value;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);
        const s = 45, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;

        const sq = [[0, 0], [1, 0], [1, 1], [0, 1]];
        const tr = ([x, y]) => {
            if (t === 'rot') { const c = Math.SQRT1_2; return [c * x - c * y, c * x + c * y]; }
            if (t === 'shear') return [x + 0.8 * y, y];
            if (t === 'scale') return [2 * x, 0.5 * y];
            return [-x, y];
        };

        const drawPoly = (pts, col, fill) => {
            ctx.fillStyle = fill; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
            pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y)));
            ctx.closePath(); ctx.fill(); ctx.stroke();
        };
        drawPoly(sq, '#94a3b8', 'rgba(148,163,184,0.2)');
        drawPoly(sq.map(tr), '#0284c7', 'rgba(2,132,199,0.28)');
    }
    typeEl.addEventListener('change', update);
    update();
}

// 5. Eigenvector Visualizer
function renderEigenLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Sudut Vektor Uji v (derajat): <strong id="eig-ang-val">45°</strong><input type="range" id="eig-ang" min="0" max="180" step="5" value="45"></label>
        </div>
        <canvas class="lab-canvas" id="eig-canvas"></canvas>
        <div class="lab-stats" id="eig-stats"></div>
    `;
    const angEl = container.querySelector('#eig-ang'), canvas = container.querySelector('#eig-canvas'), statsEl = container.querySelector('#eig-stats');

    function update() {
        const deg = +angEl.value, rad = (deg * Math.PI) / 180;
        container.querySelector('#eig-ang-val').textContent = `${deg}°`;
        const vx = Math.cos(rad), vy = Math.sin(rad);
        // Matrix A = [[2, 1], [1, 2]] -> eigenvectors at 45° (λ=3) and 135° (λ=1)
        const ax = 2 * vx + 1 * vy, ay = 1 * vx + 2 * vy;

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);
        const s = 34, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;

        const drawV = (x, y, col) => {
            ctx.strokeStyle = col; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(mapX(0), mapY(0)); ctx.lineTo(mapX(x), mapY(y)); ctx.stroke();
        };
        drawV(ax, ay, '#e11d48');
        drawV(vx, vy, '#0284c7');

        const isEigen = deg === 45 || deg === 135;
        statsEl.innerHTML = isEigen
            ? `<span class="badge-dot" style="--dot:#059669"><strong>VEKTOR EIGEN DITEMUKAN!</strong> Av sejajar sempurna dengan v (λ = ${deg === 45 ? 3 : 1})</span>`
            : `<span class="badge-dot" style="--dot:#e11d48">Av (Merah) berputar menjauhi v (Biru). Coba geser ke <strong>45°</strong> atau <strong>135°</strong>!</span>`;
    }
    angEl.addEventListener('input', update);
    update();
}

// 6. Orthogonal Projection Lab
function renderProjLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Sudut Vektor u: <strong id="prj-a-val">50°</strong><input type="range" id="prj-a" min="10" max="150" step="5" value="50"></label>
        </div>
        <canvas class="lab-canvas" id="prj-canvas"></canvas>
        <div class="lab-stats" id="prj-stats"></div>
    `;
    const aEl = container.querySelector('#prj-a'), canvas = container.querySelector('#prj-canvas'), statsEl = container.querySelector('#prj-stats');
    function update() {
        const deg = +aEl.value, rad = (deg * Math.PI) / 180;
        container.querySelector('#prj-a-val').textContent = `${deg}°`;
        const ux = 3 * Math.cos(rad), uy = 3 * Math.sin(rad);

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        drawAxes2D(ctx, width, height);
        const s = 32, mapX = x => width / 2 + x * s, mapY = y => height / 2 - y * s;

        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(mapX(0), mapY(0)); ctx.lineTo(mapX(4), mapY(0)); ctx.stroke();
        ctx.strokeStyle = '#d97706';
        ctx.beginPath(); ctx.moveTo(mapX(0), mapY(0)); ctx.lineTo(mapX(ux), mapY(uy)); ctx.stroke();
        ctx.strokeStyle = '#e11d48'; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(mapX(ux), mapY(uy)); ctx.lineTo(mapX(ux), mapY(0)); ctx.stroke();
        ctx.setLineDash([]);

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Proyeksi Ortogonal pada sumbu-x = <strong>(${ux.toFixed(2)}, 0)</strong></span>`;
    }
    aEl.addEventListener('input', update);
    update();
}

// 7. SVD Rank-k Lab
function renderSvdLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Komponen Singular Dipertahankan (Rank k): <strong id="svd-k-val">2</strong><input type="range" id="svd-k" min="1" max="5" value="2"></label>
        </div>
        <canvas class="lab-canvas" id="svd-canvas"></canvas>
        <div class="lab-stats" id="svd-stats"></div>
    `;
    const kEl = container.querySelector('#svd-k'), canvas = container.querySelector('#svd-canvas'), statsEl = container.querySelector('#svd-stats');
    const sigmas = [55, 25, 11, 6, 3];
    function update() {
        const k = +kEl.value;
        container.querySelector('#svd-k-val').textContent = k;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const pad = { top: 20, right: 20, bottom: 32, left: 48 };
        const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
        const slotW = plotW / sigmas.length;
        sigmas.forEach((sv, idx) => {
            const w = slotW * 0.5, x = pad.left + idx * slotW + (slotW - w) / 2;
            const h = (sv / 65) * plotH, y = height - pad.bottom - h;
            ctx.fillStyle = idx < k ? '#e11d48' : '#e2e8f0';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#0f172a'; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(`σ${idx + 1}=${sv}%`, x + w / 2, y - 5);
        });
        const kept = sigmas.slice(0, k).reduce((a, b) => a + b, 0);
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Dengan Rank k=${k}, informasi data yang tersimpan = <strong>${kept}%</strong></span>`;
    }
    kEl.addEventListener('input', update);
    update();
}
