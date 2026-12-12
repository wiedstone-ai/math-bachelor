/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Pengantar Probabilitas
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

function fact(n) {
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

function comb(n, k) {
    if (k < 0 || k > n) return 0;
    return fact(n) / (fact(k) * fact(n - k));
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-prob-dice': return renderDiceLab(container);
        case 'lab-prob-comb': return renderCombLab(container);
        case 'lab-prob-bayes': return renderBayesLab(container);
        case 'lab-prob-rv': return renderRvLab(container);
        case 'lab-prob-dist': return renderDistLab(container);
        case 'lab-prob-clt': return renderCltLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Dice Simulation Lab
function renderDiceLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Lemparan Dadu: <strong id="dice-n-val">100</strong>
                <input type="range" id="dice-n" min="10" max="3000" step="10" value="100">
            </label>
            <button class="btn btn-sm btn-primary" id="dice-run">Lempar Dadu Ulang</button>
        </div>
        <canvas class="lab-canvas" id="dice-canvas"></canvas>
        <div class="lab-stats" id="dice-stats"></div>
    `;

    const nEl = container.querySelector('#dice-n');
    const runBtn = container.querySelector('#dice-run');
    const canvas = container.querySelector('#dice-canvas');
    const statsEl = container.querySelector('#dice-stats');

    function update() {
        const N = +nEl.value;
        container.querySelector('#dice-n-val').textContent = N;

        const counts = [0, 0, 0, 0, 0, 0];
        for (let i = 0; i < N; i++) {
            counts[Math.floor(Math.random() * 6)]++;
        }

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Mata Dadu (1 - 6)', 'Frekuensi (%)');

        const maxP = Math.max(0.35, ...counts.map(c => c / N)) * 1.1;
        const mapY = p => height - pad.bottom - (p / maxP) * plotH;

        // Theoretical 1/6 line
        ctx.strokeStyle = '#e11d48';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(pad.left, mapY(1 / 6));
        ctx.lineTo(width - pad.right, mapY(1 / 6));
        ctx.stroke();
        ctx.setLineDash([]);

        const barW = plotW / 6;
        counts.forEach((c, idx) => {
            const p = c / N;
            const x = pad.left + idx * barW + barW * 0.2;
            const w = barW * 0.6;
            const y = mapY(p);
            const h = height - pad.bottom - y;

            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(x, y, w, h);

            ctx.fillStyle = '#0f172a';
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(String(idx + 1), x + w / 2, height - pad.bottom + 14);
            ctx.fillText(`${(p * 100).toFixed(1)}%`, x + w / 2, y - 5);
        });

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#e11d48">Garis Merah: Peluang Teoretis = <strong>16,7% (1/6)</strong></span>
            <span class="badge-dot" style="--dot:#38bdf8">Semakin besar jumlah lemparan, batang makin rata mendekati 16,7%!</span>
        `;
    }

    nEl.addEventListener('input', update);
    runBtn.addEventListener('click', update);
    update();
}

// 2. Combinatorics Lab
function renderCombLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Total Item (n): <strong id="comb-n-val">6</strong>
                <input type="range" id="comb-n" min="2" max="10" value="6">
            </label>
            <label>Jumlah Dipilih (k): <strong id="comb-k-val">3</strong>
                <input type="range" id="comb-k" min="1" max="6" value="3">
            </label>
        </div>
        <canvas class="lab-canvas" id="comb-canvas"></canvas>
        <div class="lab-stats" id="comb-stats"></div>
    `;

    const nEl = container.querySelector('#comb-n');
    const kEl = container.querySelector('#comb-k');
    const canvas = container.querySelector('#comb-canvas');
    const statsEl = container.querySelector('#comb-stats');

    function update() {
        const n = +nEl.value;
        kEl.max = n;
        if (+kEl.value > n) kEl.value = n;
        const k = +kEl.value;

        container.querySelector('#comb-n-val').textContent = n;
        container.querySelector('#comb-k-val').textContent = k;

        const perm = fact(n) / fact(n - k);
        const cVal = comb(n, k);

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 28, right: 30, bottom: 40, left: 70 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Jenis Penghitungan', 'Jumlah Susunan');

        const maxVal = Math.max(perm, 10) * 1.15;
        const items = [
            { label: `Permutasi P(${n},${k})`, val: perm, color: '#f59e0b' },
            { label: `Kombinasi C(${n},${k})`, val: cVal, color: '#10b981' }
        ];

        const slotW = plotW / 2;
        items.forEach((it, idx) => {
            const w = Math.min(90, slotW * 0.45);
            const x = pad.left + idx * slotW + (slotW - w) / 2;
            const barH = (it.val / maxVal) * plotH;
            const y = height - pad.bottom - barH;

            ctx.fillStyle = it.color;
            ctx.fillRect(x, y, w, barH);

            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(it.val.toLocaleString('id-ID'), x + w / 2, y - 6);
            ctx.font = '11px Inter, sans-serif';
            ctx.fillText(it.label, x + w / 2, height - pad.bottom + 16);
        });

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#f59e0b">Permutasi (urutan penting): <strong>${perm.toLocaleString('id-ID')}</strong></span>
            <span class="badge-dot" style="--dot:#10b981">Kombinasi (urutan bebas): <strong>${cVal.toLocaleString('id-ID')}</strong> (${k}! = ${fact(k)}× lebih ringkas)</span>
        `;
    }

    [nEl, kEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 3. Bayes Lab
function renderBayesLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Kejadian Asli / Prior P(A): <strong id="bay-prior-val">2%</strong>
                <input type="range" id="bay-prior" min="1" max="50" value="2">
            </label>
            <label>Akurasi Positif P(+|A): <strong id="bay-sens-val">95%</strong>
                <input type="range" id="bay-sens" min="50" max="99" value="95">
            </label>
            <label>Salah Positif P(+|Tidak A): <strong id="bay-fp-val">5%</strong>
                <input type="range" id="bay-fp" min="1" max="30" value="5">
            </label>
        </div>
        <canvas class="lab-canvas" id="bay-canvas"></canvas>
        <div class="lab-stats" id="bay-stats"></div>
    `;

    const pEl = container.querySelector('#bay-prior');
    const sEl = container.querySelector('#bay-sens');
    const fpEl = container.querySelector('#bay-fp');
    const canvas = container.querySelector('#bay-canvas');
    const statsEl = container.querySelector('#bay-stats');

    function update() {
        const prior = +pEl.value / 100;
        const sens = +sEl.value / 100;
        const fp = +fpEl.value / 100;

        container.querySelector('#bay-prior-val').textContent = `${pEl.value}%`;
        container.querySelector('#bay-sens-val').textContent = `${sEl.value}%`;
        container.querySelector('#bay-fp-val').textContent = `${fpEl.value}%`;

        const truePos = prior * sens;
        const falsePos = (1 - prior) * fp;
        const totalPos = truePos + falsePos;
        const posterior = truePos / totalPos;

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const pad = { top: 28, right: 30, bottom: 40, left: 60 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;
        drawAxes(ctx, pad, width, height, 'Perbandingan Peluang', 'Persentase (%)');

        const bars = [
            { label: 'Prior Awal P(A)', val: prior, color: '#94a3b8' },
            { label: 'Posterior P(A | Tes +)', val: posterior, color: '#0284c7' }
        ];

        const slotW = plotW / 2;
        bars.forEach((b, i) => {
            const w = Math.min(90, slotW * 0.45);
            const x = pad.left + i * slotW + (slotW - w) / 2;
            const barH = b.val * plotH;
            const y = height - pad.bottom - barH;
            ctx.fillStyle = b.color;
            ctx.fillRect(x, y, w, barH);

            ctx.fillStyle = '#0f172a';
            ctx.font = 'bold 12px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`${(b.val * 100).toFixed(1)}%`, x + w / 2, y - 6);
            ctx.font = '11px Inter, sans-serif';
            ctx.fillText(b.label, x + w / 2, height - pad.bottom + 16);
        });

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#0284c7">Jika hasil tes POSITIF, peluang kejadian benar-benar terjadi = <strong>${(posterior * 100).toFixed(1)}%</strong></span>
        `;
    }

    [pEl, sEl, fpEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 4. Discrete Random Variable Lab
function renderRvLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Bobot Nilai X=1: <strong id="rv-w1-val">25%</strong>
                <input type="range" id="rv-w1" min="0" max="10" value="3">
            </label>
            <label>Bobot Nilai X=2: <strong id="rv-w2-val">25%</strong>
                <input type="range" id="rv-w2" min="0" max="10" value="3">
            </label>
            <label>Bobot Nilai X=3: <strong id="rv-w3-val">25%</strong>
                <input type="range" id="rv-w3" min="0" max="10" value="3">
            </label>
            <label>Bobot Nilai X=4: <strong id="rv-w4-val">25%</strong>
                <input type="range" id="rv-w4" min="0" max="10" value="3">
            </label>
        </div>
        <canvas class="lab-canvas" id="rv-canvas"></canvas>
        <div class="lab-stats" id="rv-stats"></div>
    `;

    const els = [1, 2, 3, 4].map(i => container.querySelector(`#rv-w${i}`));
    const canvas = container.querySelector('#rv-canvas');
    const statsEl = container.querySelector('#rv-stats');

    function update() {
        const raw = els.map(el => +el.value);
        const sum = raw.reduce((a, b) => a + b, 0) || 1;
        const probs = raw.map(v => v / sum);

        probs.forEach((p, idx) => {
            container.querySelector(`#rv-w${idx + 1}-val`).textContent = `${(p * 100).toFixed(0)}%`;
        });

        const ex = probs.reduce((acc, p, idx) => acc + (idx + 1) * p, 0);
        const ex2 = probs.reduce((acc, p, idx) => acc + Math.pow(idx + 1, 2) * p, 0);
        const std = Math.sqrt(Math.max(0, ex2 - ex * ex));

        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 24, bottom: 38, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Nilai Variabel Acak (X)', 'Peluang P(X=x)');

        const slotW = plotW / 4;
        probs.forEach((p, idx) => {
            const w = Math.min(64, slotW * 0.5);
            const x = pad.left + idx * slotW + (slotW - w) / 2;
            const barH = p * plotH;
            const y = height - pad.bottom - barH;
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(x, y, w, barH);

            ctx.fillStyle = '#0f172a';
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`X=${idx + 1}`, x + w / 2, height - pad.bottom + 15);
            ctx.fillText(`${(p * 100).toFixed(0)}%`, x + w / 2, y - 5);
        });

        // Balance line E[X]
        const exX = pad.left + (ex - 0.5) * slotW;
        ctx.strokeStyle = '#e11d48';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(exX, pad.top);
        ctx.lineTo(exX, height - pad.bottom);
        ctx.stroke();

        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#e11d48">Nilai Harapan E[X]: <strong>${ex.toFixed(2)}</strong></span>
            <span class="badge-dot" style="--dot:#38bdf8">Standar Deviasi (σ): <strong>${std.toFixed(2)}</strong></span>
        `;
    }

    els.forEach(el => el.addEventListener('input', update));
    update();
}

// 5. Binomial & Poisson Distribution Lab
function renderDistLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jenis Distribusi:
                <select id="dist-type">
                    <option value="binom">Binomial B(n, p)</option>
                    <option value="pois">Poisson Pois(λ)</option>
                </select>
            </label>
            <label>Parameter n (Binomial): <strong id="dist-n-val">12</strong>
                <input type="range" id="dist-n" min="4" max="20" value="12">
            </label>
            <label>Parameter p / λ: <strong id="dist-p-val">0.5</strong>
                <input type="range" id="dist-p" min="0.1" max="0.9" step="0.05" value="0.5">
            </label>
        </div>
        <canvas class="lab-canvas" id="dist-canvas"></canvas>
        <div class="lab-stats" id="dist-stats"></div>
    `;

    const typeEl = container.querySelector('#dist-type');
    const nEl = container.querySelector('#dist-n');
    const pEl = container.querySelector('#dist-p');
    const canvas = container.querySelector('#dist-canvas');
    const statsEl = container.querySelector('#dist-stats');

    function update() {
        const type = typeEl.value;
        const n = +nEl.value;
        const p = +pEl.value;

        container.querySelector('#dist-n-val').textContent = n;
        const lambda = type === 'pois' ? Math.max(1, Math.round(p * 10)) : p;
        container.querySelector('#dist-p-val').textContent = type === 'pois' ? `λ=${lambda}` : p.toFixed(2);

        const probs = [];
        const maxK = type === 'binom' ? n : 18;
        for (let k = 0; k <= maxK; k++) {
            if (type === 'binom') {
                probs.push(comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k));
            } else {
                probs.push((Math.pow(lambda, k) * Math.exp(-lambda)) / fact(k));
            }
        }

        const maxP = Math.max(...probs, 0.1) * 1.15;
        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Jumlah Kejadian (k)', 'Peluang P(X=k)');

        const slotW = plotW / probs.length;
        probs.forEach((pr, k) => {
            const w = Math.max(6, slotW * 0.65);
            const x = pad.left + k * slotW + (slotW - w) / 2;
            const barH = (pr / maxP) * plotH;
            const y = height - pad.bottom - barH;
            ctx.fillStyle = type === 'binom' ? '#0284c7' : '#d97706';
            ctx.fillRect(x, y, w, barH);

            if (probs.length <= 15 || k % 2 === 0) {
                ctx.fillStyle = '#475569';
                ctx.font = '10px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(String(k), x + w / 2, height - pad.bottom + 13);
            }
        });

        const mean = type === 'binom' ? (n * p).toFixed(2) : lambda;
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:${type === 'binom' ? '#0284c7' : '#d97706'}">Rata-rata Harapan E[X]: <strong>${mean}</strong></span>
        `;
    }

    [typeEl, nEl, pEl].forEach(el => el.addEventListener('change', update));
    [nEl, pEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 6. Central Limit Theorem Lab
function renderCltLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Dadu per Sampel (n): <strong id="clt-n-val">5</strong>
                <input type="range" id="clt-n" min="1" max="30" value="5">
            </label>
            <button class="btn btn-sm btn-primary" id="clt-run">Ambil 1.000 Sampel</button>
        </div>
        <canvas class="lab-canvas" id="clt-canvas"></canvas>
        <div class="lab-stats" id="clt-stats"></div>
    `;

    const nEl = container.querySelector('#clt-n');
    const runBtn = container.querySelector('#clt-run');
    const canvas = container.querySelector('#clt-canvas');
    const statsEl = container.querySelector('#clt-stats');

    function update() {
        const n = +nEl.value;
        container.querySelector('#clt-n-val').textContent = n;

        const bins = 18;
        const counts = new Array(bins).fill(0);
        const samples = 1000;
        for (let s = 0; s < samples; s++) {
            let sum = 0;
            for (let i = 0; i < n; i++) sum += Math.floor(Math.random() * 6) + 1;
            const avg = sum / n; // [1, 6]
            const idx = Math.min(bins - 1, Math.floor(((avg - 1) / 5) * bins));
            counts[idx]++;
        }

        const maxC = Math.max(...counts, 1) * 1.1;
        const { ctx, width, height } = setupCanvas(canvas);
        const pad = { top: 20, right: 20, bottom: 36, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;

        ctx.clearRect(0, 0, width, height);
        drawAxes(ctx, pad, width, height, 'Rata-rata Sampel (1.0 s/d 6.0)', 'Frekuensi (dari 1.000 sampel)');

        const slotW = plotW / bins;
        counts.forEach((c, idx) => {
            const w = slotW * 0.8;
            const x = pad.left + idx * slotW + slotW * 0.1;
            const barH = (c / maxC) * plotH;
            const y = height - pad.bottom - barH;
            ctx.fillStyle = '#10b981';
            ctx.fillRect(x, y, w, barH);
        });

        const se = (1.708 / Math.sqrt(n)).toFixed(2);
        statsEl.innerHTML = `
            <span class="badge-dot" style="--dot:#10b981">Rata-rata Teoretis: <strong>3,50</strong> | Standard Error (σ/√n): <strong>${se}</strong> (Coba geser n=1 vs n=30!)</span>
        `;
    }

    nEl.addEventListener('input', update);
    runBtn.addEventListener('click', update);
    update();
}
