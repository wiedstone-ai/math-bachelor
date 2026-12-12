// Lab Interaktif Metode Statistik & Data Mining (6 Tahap)

export function renderLab(labId, container) {
    const builders = {
        'lab-as-eda': buildEdaLab,
        'lab-as-anova': buildAnovaLab,
        'lab-as-reg': buildRegLab,
        'lab-as-cls': buildClsLab,
        'lab-as-clu': buildCluLab,
        'lab-as-pca': buildPcaLab
    };
    const fn = builders[labId];
    if (fn) fn(container);
}

// 1. Lab EDA & Deteksi Outlier
function buildEdaLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Nilai Titik Ekstrem (Outlier) ke-6 pada data [10, 12, 14, 15, 19, <strong>X</strong>]: <strong id="eda-x-val">22</strong></label>
            <input type="range" id="eda-x" min="15" max="120" step="1" value="22">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">Mean: <strong id="eda-mean">0</strong></div>
                <div class="stat-pill">Median: <strong id="eda-med">0</strong></div>
                <div class="stat-pill">Batas Atas ($Q_3+1{,}5\\text{IQR}$): <strong id="eda-fence">0</strong></div>
                <div class="stat-pill">Status X: <strong id="eda-status">Normal</strong></div>
            </div>
        </div>
    `;
    const xEl = container.querySelector('#eda-x');
    function update() {
        const x = parseFloat(xEl.value);
        container.querySelector('#eda-x-val').textContent = x;
        const arr = [10, 12, 14, 15, 19, x].sort((a, b) => a - b);
        const mean = arr.reduce((s, v) => s + v, 0) / arr.length;
        const med = (arr[2] + arr[3]) / 2;
        const q1 = arr[1], q3 = arr[4];
        const fence = q3 + 1.5 * (q3 - q1);
        container.querySelector('#eda-mean').textContent = mean.toFixed(2);
        container.querySelector('#eda-med').textContent = med.toFixed(2);
        container.querySelector('#eda-fence').textContent = fence.toFixed(1);
        const st = container.querySelector('#eda-status');
        st.textContent = x > fence ? 'OUTLIER!' : 'Normal';
        st.style.color = x > fence ? '#dc2626' : '#059669';
    }
    xEl.oninput = update;
    update();
}

// 2. Lab ANOVA Satu Arah
function buildAnovaLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Jarak Rata-Rata Antar Kelompok ($\Delta\mu$): <strong id="anv-d-val">4.0</strong></label>
                    <input type="range" id="anv-d" min="0" max="10" step="0.5" value="4.0">
                    <label style="margin-top:0.6rem; display:block;">Noise Internal ($MSW$): <strong id="anv-w-val">4.0</strong></label>
                    <input type="range" id="anv-w" min="1" max="15" step="0.5" value="4.0">
                    <div class="stat-pill-row" style="margin-top:0.9rem;">
                        <div class="stat-pill">Statistik $F$: <strong id="anv-f">0</strong></div>
                        <div class="stat-pill">Keputusan ($F_{\\text{krit}}\\approx 3{,}68$): <strong id="anv-dec">-</strong></div>
                    </div>
                </div>
                <canvas id="anv-canvas" width="300" height="170" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const dEl = container.querySelector('#anv-d'), wEl = container.querySelector('#anv-w');
    const canvas = container.querySelector('#anv-canvas'), ctx = canvas.getContext('2d');

    function update() {
        const d = parseFloat(dEl.value), msw = parseFloat(wEl.value);
        container.querySelector('#anv-d-val').textContent = d.toFixed(1);
        container.querySelector('#anv-w-val').textContent = msw.toFixed(1);
        // k=3, n=6 per group -> N=18, df1=2, df2=15, F_crit(0.05) = 3.68
        const ssb = 6 * (Math.pow(-d, 2) + 0 + Math.pow(d, 2));
        const msb = ssb / 2;
        const F = msb / msw;
        container.querySelector('#anv-f').textContent = F.toFixed(2);
        const decEl = container.querySelector('#anv-dec');
        decEl.textContent = F > 3.68 ? 'Tolak H0 (Berbeda Nyata)' : 'Gagal Tolak H0';
        decEl.style.color = F > 3.68 ? '#059669' : '#64748b';

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(20, 145); ctx.lineTo(280, 145); ctx.stroke();

        const means = [150 - d * 8, 150, 150 + d * 8];
        const colors = ['#2563eb', '#d97706', '#059669'];
        const spread = 8 + Math.sqrt(msw) * 4.5;
        means.forEach((mu, idx) => {
            ctx.strokeStyle = colors[idx]; ctx.lineWidth = 2.5; ctx.beginPath();
            for (let x = 20; x <= 280; x += 2) {
                const z = (x - mu) / spread;
                const y = 145 - 110 * Math.exp(-0.5 * z * z);
                if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
        });
    }
    dEl.oninput = update; wEl.oninput = update;
    update();
}

// 3. Lab Regresi Linear OLS Interaktif
function buildRegLab(container) {
    const pts = [{ x: 1, y: 2.2 }, { x: 2, y: 3.1 }, { x: 3, y: 3.8 }, { x: 4, y: 5.2 }, { x: 5, y: 5.9 }];
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Kemiringan (Slope $\\beta_1$): <strong id="reg-b1-val">1.00</strong></label>
                    <input type="range" id="reg-b1" min="0.0" max="2.0" step="0.05" value="1.0">
                    <label style="margin-top:0.6rem; display:block;">Intersep ($\\beta_0$): <strong id="reg-b0-val">1.00</strong></label>
                    <input type="range" id="reg-b0" min="-1.0" max="3.0" step="0.1" value="1.0">
                    <div class="stat-pill-row" style="margin-top:0.9rem;">
                        <div class="stat-pill">$SSE$: <strong id="reg-sse">0</strong></div>
                        <div class="stat-pill">$R^2$: <strong id="reg-r2">0</strong></div>
                    </div>
                </div>
                <canvas id="reg-canvas" width="300" height="190" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const b1El = container.querySelector('#reg-b1'), b0El = container.querySelector('#reg-b0');
    const canvas = container.querySelector('#reg-canvas'), ctx = canvas.getContext('2d');
    const meanY = pts.reduce((s, p) => s + p.y, 0) / pts.length;
    const sst = pts.reduce((s, p) => s + Math.pow(p.y - meanY, 2), 0);

    function update() {
        const b1 = parseFloat(b1El.value), b0 = parseFloat(b0El.value);
        container.querySelector('#reg-b1-val').textContent = b1.toFixed(2);
        container.querySelector('#reg-b0-val').textContent = b0.toFixed(2);

        let sse = 0;
        pts.forEach(p => { sse += Math.pow(p.y - (b0 + b1 * p.x), 2); });
        const r2 = 1 - sse / sst;
        container.querySelector('#reg-sse').textContent = sse.toFixed(3);
        container.querySelector('#reg-r2').textContent = r2.toFixed(3);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const mapX = x => 30 + (x / 6) * 250;
        const mapY = y => 170 - (y / 8) * 150;

        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(30, 15); ctx.lineTo(30, 170); ctx.lineTo(285, 170); ctx.stroke();

        // Garis prediksi
        ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(mapX(0), mapY(b0)); ctx.lineTo(mapX(5.8), mapY(b0 + b1 * 5.8)); ctx.stroke();

        // Titik & garis residual
        pts.forEach(p => {
            const px = mapX(p.x), py = mapY(p.y), pyHat = mapY(b0 + b1 * p.x);
            ctx.strokeStyle = '#dc2626'; ctx.setLineDash([3, 3]);
            ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, pyHat); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
    }
    b1El.oninput = update; b0El.oninput = update;
    update();
}

// 4. Lab Matriks Konfusi & Ambang Klasifikasi
function buildClsLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Skor Prediksi Positif (Threshold $\\tau$): <strong id="cls-th-val">0.50</strong></label>
            <input type="range" id="cls-th" min="0.1" max="0.9" step="0.1" value="0.5">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">TP: <strong id="cls-tp">0</strong> | FP: <strong id="cls-fp">0</strong> | FN: <strong id="cls-fn">0</strong></div>
                <div class="stat-pill">Precision: <strong id="cls-p">0</strong></div>
                <div class="stat-pill">Recall: <strong id="cls-r">0</strong></div>
                <div class="stat-pill">F1-Score: <strong id="cls-f1">0</strong></div>
            </div>
        </div>
    `;
    const samples = [
        { p: 0.92, y: 1 }, { p: 0.85, y: 1 }, { p: 0.72, y: 0 }, { p: 0.65, y: 1 },
        { p: 0.55, y: 1 }, { p: 0.45, y: 0 }, { p: 0.38, y: 1 }, { p: 0.25, y: 0 },
        { p: 0.18, y: 0 }, { p: 0.10, y: 0 }
    ];
    const thEl = container.querySelector('#cls-th');
    function update() {
        const th = parseFloat(thEl.value);
        container.querySelector('#cls-th-val').textContent = th.toFixed(2);
        let tp = 0, fp = 0, fn = 0;
        samples.forEach(s => {
            const pred = s.p >= th ? 1 : 0;
            if (pred === 1 && s.y === 1) tp++;
            else if (pred === 1 && s.y === 0) fp++;
            else if (pred === 0 && s.y === 1) fn++;
        });
        const P = tp + fp > 0 ? tp / (tp + fp) : 0;
        const R = tp + fn > 0 ? tp / (tp + fn) : 0;
        const F1 = P + R > 0 ? (2 * P * R) / (P + R) : 0;
        container.querySelector('#cls-tp').textContent = tp;
        container.querySelector('#cls-fp').textContent = fp;
        container.querySelector('#cls-fn').textContent = fn;
        container.querySelector('#cls-p').textContent = P.toFixed(2);
        container.querySelector('#cls-r').textContent = R.toFixed(2);
        container.querySelector('#cls-f1').textContent = F1.toFixed(2);
    }
    thEl.oninput = update;
    update();
}

// 5. Lab K-Means Clustering Step-by-Step
function buildCluLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.8rem;">
                <button class="btn btn-sm btn-primary" id="clu-step">Jalankan 1 Iterasi K-Means</button>
                <button class="btn btn-sm btn-secondary" id="clu-reset">Acak Ulang Titik &amp; Centroid</button>
                <div class="stat-pill">WCSS: <strong id="clu-wcss">0</strong></div>
            </div>
            <canvas id="clu-canvas" width="360" height="200" style="width:100%; max-width:420px; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
        </div>
    `;
    const canvas = container.querySelector('#clu-canvas'), ctx = canvas.getContext('2d');
    let points = [], centroids = [];
    const colors = ['#2563eb', '#ea580c', '#059669'];

    function init() {
        points = [];
        for (let i = 0; i < 24; i++) {
            const cx = (i % 3) * 100 + 70, cy = (i % 2 === 0 ? 65 : 135);
            points.push({ x: cx + (Math.random() - 0.5) * 65, y: cy + (Math.random() - 0.5) * 55, c: 0 });
        }
        centroids = [
            { x: 60 + Math.random() * 240, y: 40 + Math.random() * 120 },
            { x: 60 + Math.random() * 240, y: 40 + Math.random() * 120 },
            { x: 60 + Math.random() * 240, y: 40 + Math.random() * 120 }
        ];
        assignAndDraw();
    }

    function assignAndDraw() {
        let wcss = 0;
        points.forEach(p => {
            let best = 0, bestD = Infinity;
            centroids.forEach((c, idx) => {
                const d = Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
                if (d < bestD) { bestD = d; best = idx; }
            });
            p.c = best;
            wcss += bestD;
        });
        container.querySelector('#clu-wcss').textContent = Math.round(wcss);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        points.forEach(p => {
            ctx.fillStyle = colors[p.c];
            ctx.beginPath(); ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2); ctx.fill();
        });
        centroids.forEach((c, idx) => {
            ctx.fillStyle = colors[idx]; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
            ctx.fillRect(c.x - 6, c.y - 6, 12, 12);
            ctx.strokeRect(c.x - 6, c.y - 6, 12, 12);
        });
    }

    function step() {
        centroids.forEach((c, idx) => {
            const grp = points.filter(p => p.c === idx);
            if (grp.length > 0) {
                c.x = grp.reduce((s, p) => s + p.x, 0) / grp.length;
                c.y = grp.reduce((s, p) => s + p.y, 0) / grp.length;
            }
        });
        assignAndDraw();
    }

    container.querySelector('#clu-step').onclick = step;
    container.querySelector('#clu-reset').onclick = init;
    init();
}

// 6. Lab PCA Varians Terjelaskan
function buildPcaLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Nilai Eigen $\\lambda_1$ (PC1): <strong id="pca-l1-val">6.0</strong></label>
            <input type="range" id="pca-l1" min="2.0" max="10.0" step="0.5" value="6.0">
            <label style="margin-top:0.6rem; display:block;">Nilai Eigen $\\lambda_2$ (PC2): <strong id="pca-l2-val">2.5</strong></label>
            <input type="range" id="pca-l2" min="0.5" max="5.0" step="0.5" value="2.5">
            <label style="margin-top:0.6rem; display:block;">Nilai Eigen $\\lambda_3$ (PC3): <strong id="pca-l3-val">1.5</strong></label>
            <input type="range" id="pca-l3" min="0.5" max="3.0" step="0.5" value="1.5">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">PC1 saja: <strong id="pca-r1">0%</strong></div>
                <div class="stat-pill">PC1 + PC2: <strong id="pca-r12">0%</strong></div>
            </div>
        </div>
    `;
    const l1El = container.querySelector('#pca-l1'), l2El = container.querySelector('#pca-l2'), l3El = container.querySelector('#pca-l3');
    function update() {
        const l1 = parseFloat(l1El.value), l2 = parseFloat(l2El.value), l3 = parseFloat(l3El.value);
        container.querySelector('#pca-l1-val').textContent = l1.toFixed(1);
        container.querySelector('#pca-l2-val').textContent = l2.toFixed(1);
        container.querySelector('#pca-l3-val').textContent = l3.toFixed(1);
        const tot = l1 + l2 + l3;
        container.querySelector('#pca-r1').textContent = ((l1 / tot) * 100).toFixed(1) + '%';
        container.querySelector('#pca-r12').textContent = (((l1 + l2) / tot) * 100).toFixed(1) + '%';
    }
    l1El.oninput = update; l2El.oninput = update; l3El.oninput = update;
    update();
}
