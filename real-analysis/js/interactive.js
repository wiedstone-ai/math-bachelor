/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Analisis Real I & II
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
        case 'lab-ra-sup': return renderSupLab(container);
        case 'lab-ra-seq': return renderSeqLab(container);
        case 'lab-ra-eps': return renderEpsLab(container);
        case 'lab-ra-unif': return renderUnifLab(container);
        case 'lab-ra-darboux': return renderDarbouxLab(container);
        case 'lab-ra-metric': return renderMetricLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Supremum vs Max
function renderSupLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Tipe Interval:
                <select id="sup-type">
                    <option value="open">Terbuka (0, 5) — tanpa Maksimum</option>
                    <option value="closed">Tertutup [0, 5] — ada Maksimum</option>
                </select>
            </label>
        </div>
        <div id="sup-res" class="callout callout-info"></div>
    `;
    const typeEl = container.querySelector('#sup-type'), resEl = container.querySelector('#sup-res');
    function update() {
        resEl.innerHTML = typeEl.value === 'open'
            ? `Untuk <strong>S = (0, 5)</strong>: <strong>sup S = 5</strong> dan <strong>inf S = 0</strong>, namun Nilai Maksimum &amp; Minimum <strong>TIDAK ADA</strong> karena 0 dan 5 tidak termasuk dalam himpunan.`
            : `Untuk <strong>S = [0, 5]</strong>: <strong>sup S = 5</strong> (= Nilai Maksimum) dan <strong>inf S = 0</strong> (= Nilai Minimum).`;
    }
    typeEl.addEventListener('change', update);
    update();
}

// 2. Sequence Epsilon-N Lab
function renderSeqLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Lebar Pita Toleransi (ε): <strong id="seq-e-val">0.20</strong>
                <input type="range" id="seq-e" min="0.08" max="0.50" step="0.02" value="0.20">
            </label>
        </div>
        <canvas class="lab-canvas" id="seq-canvas"></canvas>
        <div class="lab-stats" id="seq-stats"></div>
    `;
    const eEl = container.querySelector('#seq-e'), canvas = container.querySelector('#seq-canvas'), statsEl = container.querySelector('#seq-stats');
    function update() {
        const eps = +eEl.value;
        container.querySelector('#seq-e-val').textContent = eps.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const pad = { top: 20, right: 20, bottom: 30, left: 45 };
        const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
        const mapX = n => pad.left + ((n - 1) / 19) * plotW;
        const mapY = y => height - pad.bottom - ((y + 1.1) / 2.2) * plotH;

        ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.fillRect(pad.left, mapY(eps), plotW, mapY(-eps) - mapY(eps));
        ctx.strokeStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(pad.left, mapY(0)); ctx.lineTo(width - pad.right, mapY(0)); ctx.stroke();

        const N = Math.floor(1 / eps) + 1;
        for (let n = 1; n <= 20; n++) {
            const val = Math.pow(-1, n) / n;
            ctx.fillStyle = n >= N ? '#059669' : '#e11d48';
            ctx.beginPath(); ctx.arc(mapX(n), mapY(val), 4.5, 0, Math.PI * 2); ctx.fill();
        }
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">Untuk ε=${eps.toFixed(2)}, ambang batas <strong>N = ${N}</strong> (semua titik hijau untuk n ≥ ${N} di dalam pita!)</span>`;
    }
    eEl.addEventListener('input', update);
    update();
}

// 3. Epsilon-Delta Lab for f(x) = 2x at c = 1
function renderEpsLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Toleransi Output (ε): <strong id="eps-e-val">0.80</strong>
                <input type="range" id="eps-e" min="0.2" max="1.6" step="0.2" value="0.8">
            </label>
        </div>
        <canvas class="lab-canvas" id="eps-canvas"></canvas>
        <div class="lab-stats" id="eps-stats"></div>
    `;
    const eEl = container.querySelector('#eps-e'), canvas = container.querySelector('#eps-canvas'), statsEl = container.querySelector('#eps-stats');
    function update() {
        const eps = +eEl.value, delta = eps / 2;
        container.querySelector('#eps-e-val').textContent = eps.toFixed(2);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = { top: 20, right: 20, bottom: 30, left: 45 };
        const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
        const mapX = x => pad.left + (x / 2.5) * plotW, mapY = y => height - pad.bottom - (y / 5) * plotH;

        ctx.fillStyle = 'rgba(2, 132, 199, 0.16)';
        ctx.fillRect(mapX(1 - delta), mapY(2 + eps), mapX(1 + delta) - mapX(1 - delta), mapY(2 - eps) - mapY(2 + eps));
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(mapX(0), mapY(0)); ctx.lineTo(mapX(2.5), mapY(5)); ctx.stroke();
        ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(1), mapY(2), 5, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Untuk f(x)=2x dan ε=${eps.toFixed(2)}, cukup pilih <strong>δ = ε/2 = ${delta.toFixed(2)}</strong>!</span>`;
    }
    eEl.addEventListener('input', update);
    update();
}

// 4. Uniform Continuity Lab
function renderUnifLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Pilih Fungsi di (0, 2]:
                <select id="unif-fn">
                    <option value="sin">f(x) = sin(x) — Kontinu Seragam (Lipschitz)</option>
                    <option value="inv">f(x) = 1/x — TIDAK Kontinu Seragam</option>
                </select>
            </label>
        </div>
        <canvas class="lab-canvas" id="unif-canvas"></canvas>
    `;
    const fnEl = container.querySelector('#unif-fn'), canvas = container.querySelector('#unif-canvas');
    function update() {
        const isInv = fnEl.value === 'inv';
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = { top: 20, right: 20, bottom: 30, left: 45 };
        const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
        const mapX = x => pad.left + (x / 2) * plotW;
        const mapY = y => isInv ? height - pad.bottom - (Math.min(y, 10) / 10) * plotH : height - pad.bottom - ((y + 1.5) / 3) * plotH;

        ctx.strokeStyle = isInv ? '#e11d48' : '#0284c7'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let i = 1; i <= 100; i++) {
            const x = (i / 100) * 2;
            const y = isInv ? 1 / x : Math.sin(x * 3);
            i === 1 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y));
        }
        ctx.stroke();
    }
    fnEl.addEventListener('change', update);
    update();
}

// 5. Darboux Upper & Lower Sums Lab
function renderDarbouxLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Partisi (n): <strong id="dar-n-val">6</strong><input type="range" id="dar-n" min="2" max="24" value="6"></label>
        </div>
        <canvas class="lab-canvas" id="dar-canvas"></canvas>
        <div class="lab-stats" id="dar-stats"></div>
    `;
    const nEl = container.querySelector('#dar-n'), canvas = container.querySelector('#dar-canvas'), statsEl = container.querySelector('#dar-stats');
    function update() {
        const n = +nEl.value;
        container.querySelector('#dar-n-val').textContent = n;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = { top: 20, right: 20, bottom: 30, left: 45 };
        const plotW = width - pad.left - pad.right, plotH = height - pad.top - pad.bottom;
        const mapX = x => pad.left + x * plotW, mapY = y => height - pad.bottom - y * plotH;

        let U = 0, L = 0; const dx = 1 / n;
        for (let i = 0; i < n; i++) {
            const x1 = i * dx, x2 = (i + 1) * dx;
            const y1 = x1 * x1, y2 = x2 * x2;
            L += y1 * dx; U += y2 * dx;
            const rx = mapX(x1), rw = mapX(x2) - rx;
            ctx.fillStyle = 'rgba(245, 158, 11, 0.25)'; ctx.fillRect(rx, mapY(y2), rw, mapY(0) - mapY(y2));
            ctx.fillStyle = 'rgba(16, 185, 129, 0.35)'; ctx.fillRect(rx, mapY(y1), rw, mapY(0) - mapY(y1));
        }
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.beginPath();
        for (let x = 0; x <= 1; x += 0.05) x === 0 ? ctx.moveTo(mapX(x), mapY(x * x)) : ctx.lineTo(mapX(x), mapY(x * x));
        ctx.stroke();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">U(P,f) = <strong>${U.toFixed(3)}</strong> | L(P,f) = <strong>${L.toFixed(3)}</strong> | Selisih U - L = <strong>${(U - L).toFixed(3)}</strong></span>`;
    }
    nEl.addEventListener('input', update);
    update();
}

// 6. Metric Unit Ball Lab
function renderMetricLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Pilih Jenis Metrik Jarak:
                <select id="met-type">
                    <option value="l2">Euclidean (L₂) — Lingkaran Biasa</option>
                    <option value="l1">Manhattan (L₁) — Belah Ketupat</option>
                    <option value="linf">Chebyshev (L∞) — Persegi</option>
                </select>
            </label>
        </div>
        <canvas class="lab-canvas" id="met-canvas"></canvas>
    `;
    const typeEl = container.querySelector('#met-type'), canvas = container.querySelector('#met-canvas');
    function update() {
        const t = typeEl.value;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2, R = 85;
        ctx.strokeStyle = '#cbd5e1'; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(width, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, height); ctx.stroke();

        ctx.fillStyle = 'rgba(225, 29, 72, 0.2)'; ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.5; ctx.beginPath();
        if (t === 'l2') ctx.arc(cx, cy, R, 0, Math.PI * 2);
        else if (t === 'l1') { ctx.moveTo(cx, cy - R); ctx.lineTo(cx + R, cy); ctx.lineTo(cx, cy + R); ctx.lineTo(cx - R, cy); ctx.closePath(); }
        else ctx.rect(cx - R, cy - R, 2 * R, 2 * R);
        ctx.fill(); ctx.stroke();
    }
    typeEl.addEventListener('change', update);
    update();
}
