/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Riset Operasi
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
        case 'lab-or-lp': return renderLpLab(container);
        case 'lab-or-simplex': return renderSimplexLab(container);
        case 'lab-or-cpm': return renderCpmLab(container);
        case 'lab-or-queue': return renderQueueLab(container);
        case 'lab-or-dec': return renderDecLab(container);
        case 'lab-or-evpi': return renderEvpiLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. LP Feasible Region 2D
function renderLpLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Batas Sumber Daya (x + y ≤ B): <strong id="lp-b-val">6</strong><input type="range" id="lp-b" min="3" max="8" step="1" value="6"></label>
        </div>
        <canvas class="lab-canvas" id="lp-canvas"></canvas>
        <div class="lab-stats" id="lp-stats"></div>
    `;
    const bEl = container.querySelector('#lp-b'), canvas = container.querySelector('#lp-canvas'), statsEl = container.querySelector('#lp-stats');
    function update() {
        const B = +bEl.value; container.querySelector('#lp-b-val').textContent = B;
        // Constraints: x >= 0, y >= 0, x <= 4, y <= 4, x + y <= B
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 36, plotW = width - 2 * pad, plotH = height - 60;
        const mapX = x => pad + (x / 8) * plotW, mapY = y => height - 30 - (y / 8) * plotH;

        const pts = [[0, 0], [Math.min(4, B), 0]];
        if (B > 4) pts.push([4, Math.min(4, B - 4)]);
        if (B > 4) pts.push([Math.min(4, B - 4), 4]);
        pts.push([0, Math.min(4, B)]);

        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.2;
        ctx.beginPath();
        pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(mapX(x), mapY(y)) : ctx.lineTo(mapX(x), mapY(y)));
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Objective max Z = 3x + 5y
        let best = pts[0], bestZ = -1;
        pts.forEach(p => { const z = 3 * p[0] + 5 * p[1]; if (z > bestZ) { bestZ = z; best = p; } });
        ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(best[0]), mapY(best[1]), 6, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Titik Pojok Optimal (Z = 3x + 5y): <strong>(${best[0]}, ${best[1]})</strong> → Z_maks = <strong>${bestZ}</strong></span>`;
    }
    bEl.addEventListener('input', update);
    update();
}

// 2. Shadow Price Simulator
function renderSimplexLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Tambahan Kapasitas Bahan Baku (Δb): <strong id="spx-b-val">+2</strong><input type="range" id="spx-b" min="0" max="10" value="2"></label>
        </div>
        <div id="spx-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const bEl = container.querySelector('#spx-b'), resEl = container.querySelector('#spx-res');
    function update() {
        const db = +bEl.value; container.querySelector('#spx-b-val').textContent = `+${db}`;
        const shadowPrice = 50000;
        resEl.innerHTML = `Jika Shadow Price = Rp50.000/unit dan Anda menambah <strong>${db} unit</strong> bahan baku, Laba Optimal naik sebesar: <strong style="color:#059669">+Rp${(db * shadowPrice).toLocaleString('id-ID')}</strong>`;
    }
    bEl.addEventListener('input', update);
    update();
}

// 3. CPM Critical Path Lab
function renderCpmLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Durasi Jalur A (hari): <strong id="cpm-a-val">10</strong><input type="range" id="cpm-a" min="4" max="20" value="10"></label>
            <label>Durasi Jalur B (hari): <strong id="cpm-b-val">14</strong><input type="range" id="cpm-b" min="4" max="20" value="14"></label>
        </div>
        <div id="cpm-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const aEl = container.querySelector('#cpm-a'), bEl = container.querySelector('#cpm-b'), resEl = container.querySelector('#cpm-res');
    function update() {
        const a = +aEl.value, b = +bEl.value;
        container.querySelector('#cpm-a-val').textContent = a;
        container.querySelector('#cpm-b-val').textContent = b;
        const dur = Math.max(a, b);
        const crit = a > b ? 'Jalur A (Slack B = ' + (a - b) + ' hari)' : b > a ? 'Jalur B (Slack A = ' + (b - a) + ' hari)' : 'Keduanya Kritis!';
        resEl.innerHTML = `Durasi Total Proyek: <strong>${dur} hari</strong> &nbsp;|&nbsp; Jalur Kritis: <strong style="color:#e11d48">${crit}</strong>`;
    }
    [aEl, bEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 4. M/M/1 Queue Lab
function renderQueueLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Laju Kedatangan λ (orang/jam) — Kapasitas μ=10: <strong id="q-lam-val">7.0</strong><input type="range" id="q-lam" min="1" max="9.5" step="0.5" value="7"></label>
        </div>
        <canvas class="lab-canvas" id="q-canvas"></canvas>
        <div class="lab-stats" id="q-stats"></div>
    `;
    const lamEl = container.querySelector('#q-lam'), canvas = container.querySelector('#q-canvas'), statsEl = container.querySelector('#q-stats');
    function update() {
        const lam = +lamEl.value, mu = 10, rho = lam / mu, L = rho / (1 - rho), W = (L / lam) * 60;
        container.querySelector('#q-lam-val').textContent = lam.toFixed(1);
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 36, plotW = width - 2 * pad, plotH = height - 60;
        const mapX = l => pad + (l / 10) * plotW, mapY = v => height - 30 - (Math.min(v, 20) / 20) * plotH;

        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let l = 0.5; l <= 9.5; l += 0.25) {
            const val = l / (mu - l);
            l === 0.5 ? ctx.moveTo(mapX(l), mapY(val)) : ctx.lineTo(mapX(l), mapY(val));
        }
        ctx.stroke();
        ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(lam), mapY(L), 6, 0, Math.PI * 2); ctx.fill();
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#e11d48">Utilisasi ρ = <strong>${(rho * 100).toFixed(0)}%</strong> | Rata-rata di sistem L = <strong>${L.toFixed(1)} orang</strong> | Waktu tunggu W = <strong>${W.toFixed(1)} menit</strong></span>`;
    }
    lamEl.addEventListener('input', update);
    update();
}

// 5. Decision Criteria Lab
function renderDecLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Koefisien Optimisme Hurwicz (α): <strong id="dec-a-val">0.50</strong><input type="range" id="dec-a" min="0" max="1" step="0.1" value="0.5"></label>
        </div>
        <div id="dec-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const aEl = container.querySelector('#dec-a'), resEl = container.querySelector('#dec-res');
    // Option A: (100, -40), Option B: (50, 10)
    function update() {
        const a = +aEl.value; container.querySelector('#dec-a-val').textContent = a.toFixed(2);
        const hA = a * 100 + (1 - a) * (-40), hB = a * 50 + (1 - a) * 10;
        resEl.innerHTML = `Hurwicz A (100, -40): <strong>${hA.toFixed(1)}</strong> &nbsp;|&nbsp; Hurwicz B (50, 10): <strong>${hB.toFixed(1)}</strong><br>Pilihan Terbaik: <strong style="color:#059669">${hA >= hB ? 'Proyek A (Lebih Agresif)' : 'Proyek B (Lebih Aman)'}</strong>`;
    }
    aEl.addEventListener('input', update);
    update();
}

// 6. EMV & EVPI Lab
function renderEvpiLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Peluang Pasar Cerah (p): <strong id="evp-p-val">0.60</strong><input type="range" id="evp-p" min="0" max="1" step="0.1" value="0.6"></label>
        </div>
        <div id="evp-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const pEl = container.querySelector('#evp-p'), resEl = container.querySelector('#evp-res');
    // A: (200, -50), B: (80, 40)
    function update() {
        const p = +pEl.value; container.querySelector('#evp-p-val').textContent = p.toFixed(2);
        const emvA = p * 200 + (1 - p) * (-50), emvB = p * 80 + (1 - p) * 40;
        const emvStar = Math.max(emvA, emvB);
        const evwpi = p * Math.max(200, 80) + (1 - p) * Math.max(-50, 40);
        const evpi = evwpi - emvStar;
        resEl.innerHTML = `EMV(A) = <strong>${emvA.toFixed(1)}</strong> | EMV(B) = <strong>${emvB.toFixed(1)}</strong> → Terbaik: <strong>${emvA >= emvB ? 'A' : 'B'} (${emvStar.toFixed(1)})</strong><br>EVwPI = ${evwpi.toFixed(1)} → <strong style="color:#e11d48">EVPI (Batas Biaya Riset) = ${evpi.toFixed(1)}</strong>`;
    }
    pEl.addEventListener('input', update);
    update();
}
