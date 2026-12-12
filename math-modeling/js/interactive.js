// Lab Interaktif Pemodelan Matematika (6 Tahap)

export function renderLab(labId, container) {
    const builders = {
        'lab-mm-dim': buildDimLab,
        'lab-mm-pop': buildPopLab,
        'lab-mm-epi': buildEpiLab,
        'lab-mm-eoq': buildEoqLab,
        'lab-mm-markov': buildMarkovLab,
        'lab-mm-mc': buildMonteCarloLab
    };
    const fn = builders[labId];
    if (fn) fn(container);
}

// 1. Lab Analisis Dimensi (Bandul & Bilangan Reynolds)
function buildDimLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Panjang Tali Bandul $L$ (m): <strong id="dim-l-val">1.6</strong> m</label>
                    <input type="range" id="dim-l" min="0.2" max="5.0" step="0.1" value="1.6">
                    <label style="margin-top:0.75rem; display:block;">Gravitasi $g$ (m/s²): <strong id="dim-g-val">9.8</strong> m/s²</label>
                    <input type="range" id="dim-g" min="1.6" max="20.0" step="0.2" value="9.8">
                    <div class="stat-pill-row" style="margin-top:1rem;">
                        <div class="stat-pill">Periode $\\tau = 2\\pi\\sqrt{L/g}$: <strong id="dim-tau">0</strong> s</div>
                        <div class="stat-pill">Grup $\\Pi_1 = \\tau\\sqrt{g/L}$: <strong>6.2832 (2π)</strong></div>
                    </div>
                </div>
                <canvas id="dim-canvas" width="320" height="200" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const slL = container.querySelector('#dim-l');
    const slG = container.querySelector('#dim-g');
    const canvas = container.querySelector('#dim-canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        const L = parseFloat(slL.value);
        const g = parseFloat(slG.value);
        container.querySelector('#dim-l-val').textContent = L.toFixed(1);
        container.querySelector('#dim-g-val').textContent = g.toFixed(1);
        const tau = 2 * Math.PI * Math.sqrt(L / g);
        container.querySelector('#dim-tau').textContent = tau.toFixed(3);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Gambar kurva tau vs L
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(35, 15); ctx.lineTo(35, 175); ctx.lineTo(300, 175); ctx.stroke();

        ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let l = 0.2; l <= 5.0; l += 0.1) {
            const t = 2 * Math.PI * Math.sqrt(l / g);
            const px = 35 + (l / 5.2) * 255;
            const py = 175 - Math.min(t / 8.0, 1) * 145;
            if (l === 0.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const cx = 35 + (L / 5.2) * 255;
        const cy = 175 - Math.min(tau / 8.0, 1) * 145;
        ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1e293b'; ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`L=${L.toFixed(1)}m, τ=${tau.toFixed(2)}s`, Math.min(cx + 8, 195), Math.max(cy - 8, 22));
    }
    slL.oninput = update; slG.oninput = update;
    update();
}

// 2. Lab Model Logistik Populasi
function buildPopLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Laju Pertumbuhan $r$: <strong id="pop-r-val">0.40</strong></label>
                    <input type="range" id="pop-r" min="0.1" max="1.2" step="0.05" value="0.4">
                    <label style="margin-top:0.6rem; display:block;">Daya Dukung $K$: <strong id="pop-k-val">1000</strong></label>
                    <input type="range" id="pop-k" min="300" max="1500" step="50" value="1000">
                    <label style="margin-top:0.6rem; display:block;">Populasi Awal $P_0$: <strong id="pop-p0-val">80</strong></label>
                    <input type="range" id="pop-p0" min="20" max="1400" step="20" value="80">
                    <div class="stat-pill-row" style="margin-top:0.8rem;">
                        <div class="stat-pill">Laju Maks ($P=K/2$): <strong id="pop-maxrate">0</strong>/t</div>
                    </div>
                </div>
                <canvas id="pop-canvas" width="320" height="210" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const rEl = container.querySelector('#pop-r'), kEl = container.querySelector('#pop-k'), p0El = container.querySelector('#pop-p0');
    const canvas = container.querySelector('#pop-canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        const r = parseFloat(rEl.value), K = parseFloat(kEl.value), P0 = parseFloat(p0El.value);
        container.querySelector('#pop-r-val').textContent = r.toFixed(2);
        container.querySelector('#pop-k-val').textContent = K;
        container.querySelector('#pop-p0-val').textContent = P0;
        container.querySelector('#pop-maxrate').textContent = (r * K / 4).toFixed(1);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(35, 15); ctx.lineTo(35, 185); ctx.lineTo(305, 185); ctx.stroke();

        const yMax = Math.max(K, P0, 1000) * 1.1;
        const kY = 185 - (K / yMax) * 160;
        ctx.strokeStyle = '#dc2626'; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(35, kY); ctx.lineTo(305, kY); ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
            const t = (i / 100) * 20;
            const P = K / (1 + ((K - P0) / P0) * Math.exp(-r * t));
            const px = 35 + (i / 100) * 265;
            const py = 185 - (P / yMax) * 160;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#dc2626'; ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`K = ${K}`, 245, Math.max(kY - 5, 15));
    }
    rEl.oninput = update; kEl.oninput = update; p0El.oninput = update;
    update();
}

// 3. Lab Model Epidemiologi SIR
function buildEpiLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Laju Penularan $\\beta$: <strong id="epi-b-val">0.50</strong></label>
                    <input type="range" id="epi-b" min="0.10" max="1.20" step="0.05" value="0.50">
                    <label style="margin-top:0.6rem; display:block;">Laju Kesembuhan $\\gamma$: <strong id="epi-g-val">0.20</strong></label>
                    <input type="range" id="epi-g" min="0.05" max="0.60" step="0.05" value="0.20">
                    <div class="stat-pill-row" style="margin-top:0.9rem;">
                        <div class="stat-pill">$R_0 = \\beta/\\gamma$: <strong id="epi-r0">2.50</strong></div>
                        <div class="stat-pill">Herd Immunity $p_c$: <strong id="epi-pc">60.0%</strong></div>
                    </div>
                </div>
                <canvas id="epi-canvas" width="320" height="210" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const bEl = container.querySelector('#epi-b'), gEl = container.querySelector('#epi-g');
    const canvas = container.querySelector('#epi-canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        const beta = parseFloat(bEl.value), gamma = parseFloat(gEl.value);
        const R0 = beta / gamma;
        const pc = R0 > 1 ? (1 - 1 / R0) * 100 : 0;
        container.querySelector('#epi-b-val').textContent = beta.toFixed(2);
        container.querySelector('#epi-g-val').textContent = gamma.toFixed(2);
        container.querySelector('#epi-r0').textContent = R0.toFixed(2);
        container.querySelector('#epi-pc').textContent = pc.toFixed(1) + '%';

        // Simulasi Euler RK2 sederhana selama 60 hari
        let S = 0.99, I = 0.01, R = 0.0;
        const dt = 0.25, steps = 240;
        const histS = [S], histI = [I], histR = [R];
        for (let k = 0; k < steps; k++) {
            const dS = -beta * S * I;
            const dI = beta * S * I - gamma * I;
            const dR = gamma * I;
            S = Math.max(0, S + dS * dt);
            I = Math.max(0, I + dI * dt);
            R = Math.min(1, R + dR * dt);
            histS.push(S); histI.push(I); histR.push(R);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(30, 15); ctx.lineTo(30, 185); ctx.lineTo(305, 185); ctx.stroke();

        const drawCurve = (arr, color) => {
            ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
            arr.forEach((v, idx) => {
                const px = 30 + (idx / steps) * 270;
                const py = 185 - v * 160;
                if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            });
            ctx.stroke();
        };
        drawCurve(histS, '#2563eb');
        drawCurve(histI, '#dc2626');
        drawCurve(histR, '#059669');
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillStyle = '#2563eb'; ctx.fillText('S', 40, 26);
        ctx.fillStyle = '#dc2626'; ctx.fillText('I', 60, 26);
        ctx.fillStyle = '#059669'; ctx.fillText('R', 80, 26);
    }
    bEl.oninput = update; gEl.oninput = update;
    update();
}

// 4. Lab EOQ Persediaan
function buildEoqLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Permintaan Tahunan $D$: <strong id="eoq-d-val">1200</strong> unit</label>
                    <input type="range" id="eoq-d" min="200" max="3000" step="100" value="1200">
                    <label style="margin-top:0.5rem; display:block;">Biaya Pesan $K$: <strong id="eoq-k-val">150</strong></label>
                    <input type="range" id="eoq-k" min="20" max="400" step="10" value="150">
                    <label style="margin-top:0.5rem; display:block;">Biaya Simpan $h$: <strong id="eoq-h-val">10</strong></label>
                    <input type="range" id="eoq-h" min="2" max="30" step="1" value="10">
                    <div class="stat-pill-row" style="margin-top:0.8rem;">
                        <div class="stat-pill">EOQ $Q^*$: <strong id="eoq-qstar">0</strong></div>
                        <div class="stat-pill">Biaya Min $TC^*$: <strong id="eoq-tcstar">0</strong></div>
                    </div>
                </div>
                <canvas id="eoq-canvas" width="320" height="210" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const dEl = container.querySelector('#eoq-d'), kEl = container.querySelector('#eoq-k'), hEl = container.querySelector('#eoq-h');
    const canvas = container.querySelector('#eoq-canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        const D = parseFloat(dEl.value), K = parseFloat(kEl.value), h = parseFloat(hEl.value);
        const Qstar = Math.sqrt((2 * D * K) / h);
        const TCstar = Math.sqrt(2 * D * K * h);
        container.querySelector('#eoq-d-val').textContent = D;
        container.querySelector('#eoq-k-val').textContent = K;
        container.querySelector('#eoq-h-val').textContent = h;
        container.querySelector('#eoq-qstar').textContent = Qstar.toFixed(1);
        container.querySelector('#eoq-tcstar').textContent = TCstar.toFixed(1);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(35, 15); ctx.lineTo(35, 185); ctx.lineTo(305, 185); ctx.stroke();

        const qMax = Math.max(Qstar * 2.4, 200);
        const tcMax = TCstar * 2.5;
        ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 1; i <= 80; i++) {
            const q = (i / 80) * qMax;
            const tc = (D / q) * K + (q / 2) * h;
            const px = 35 + (q / qMax) * 265;
            const py = 185 - Math.min(tc / tcMax, 1) * 160;
            if (i === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const optX = 35 + (Qstar / qMax) * 265;
        const optY = 185 - (TCstar / tcMax) * 160;
        ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(optX, optY, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    dEl.oninput = update; kEl.oninput = update; hEl.oninput = update;
    update();
}

// 5. Lab Rantai Markov 2-Keadaan
function buildMarkovLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Peluang Pindah A → B ($a$): <strong id="mk-a-val">0.20</strong></label>
                    <input type="range" id="mk-a" min="0.05" max="0.95" step="0.05" value="0.20">
                    <label style="margin-top:0.6rem; display:block;">Peluang Pindah B → A ($b$): <strong id="mk-b-val">0.30</strong></label>
                    <input type="range" id="mk-b" min="0.05" max="0.95" step="0.05" value="0.30">
                    <div class="stat-pill-row" style="margin-top:0.9rem;">
                        <div class="stat-pill">Stasioner $\\pi_A$: <strong id="mk-pia">60.0%</strong></div>
                        <div class="stat-pill">Stasioner $\\pi_B$: <strong id="mk-pib">40.0%</strong></div>
                    </div>
                </div>
                <canvas id="mk-canvas" width="320" height="210" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const aEl = container.querySelector('#mk-a'), bEl = container.querySelector('#mk-b');
    const canvas = container.querySelector('#mk-canvas');
    const ctx = canvas.getContext('2d');

    function update() {
        const a = parseFloat(aEl.value), b = parseFloat(bEl.value);
        const piA = b / (a + b), piB = a / (a + b);
        container.querySelector('#mk-a-val').textContent = a.toFixed(2);
        container.querySelector('#mk-b-val').textContent = b.toFixed(2);
        container.querySelector('#mk-pia').textContent = (piA * 100).toFixed(1) + '%';
        container.querySelector('#mk-pib').textContent = (piB * 100).toFixed(1) + '%';

        // Mulai dari v0 = (1, 0) selama 15 langkah
        const steps = 15;
        let vA = 1.0, vB = 0.0;
        const arrA = [vA], arrB = [vB];
        for (let t = 0; t < steps; t++) {
            const nextA = vA * (1 - a) + vB * b;
            const nextB = vA * a + vB * (1 - b);
            vA = nextA; vB = nextB;
            arrA.push(vA); arrB.push(vB);
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(30, 15); ctx.lineTo(30, 185); ctx.lineTo(305, 185); ctx.stroke();

        const plot = (arr, color) => {
            ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.beginPath();
            arr.forEach((v, i) => {
                const px = 30 + (i / steps) * 265;
                const py = 185 - v * 160;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            });
            ctx.stroke();
        };
        plot(arrA, '#2563eb');
        plot(arrB, '#f59e0b');
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillStyle = '#2563eb'; ctx.fillText('State A', 40, 26);
        ctx.fillStyle = '#d97706'; ctx.fillText('State B', 100, 26);
    }
    aEl.oninput = update; bEl.oninput = update;
    update();
}

// 6. Lab Simulasi Monte Carlo Estimasi Pi
function buildMonteCarloLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Jumlah Titik Acak $N$: <strong id="mc-n-val">500</strong></label>
                    <input type="range" id="mc-n" min="50" max="2000" step="50" value="500">
                    <button class="btn btn-sm btn-primary" id="mc-run" style="margin-top:0.8rem;">Lempar Titik Ulang</button>
                    <div class="stat-pill-row" style="margin-top:0.8rem;">
                        <div class="stat-pill">Di Dalam: <strong id="mc-in">0</strong></div>
                        <div class="stat-pill">Taksiran $\\hat{\\pi}$: <strong id="mc-pi">0</strong></div>
                    </div>
                </div>
                <canvas id="mc-canvas" width="220" height="220" style="width:220px; height:220px; margin:auto; border:2px solid #1e293b; border-radius:8px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const nEl = container.querySelector('#mc-n');
    const btn = container.querySelector('#mc-run');
    const canvas = container.querySelector('#mc-canvas');
    const ctx = canvas.getContext('2d');

    function simulate() {
        const N = parseInt(nEl.value, 10);
        container.querySelector('#mc-n-val').textContent = N;
        ctx.clearRect(0, 0, 220, 220);

        // Gambar seperempat lingkaran radius 220 di sudut kiri bawah
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 220, 220, -Math.PI / 2, 0); ctx.stroke();

        let inside = 0;
        for (let i = 0; i < N; i++) {
            const x = Math.random();
            const y = Math.random();
            const hit = (x * x + y * y) <= 1.0;
            if (hit) inside++;
            ctx.fillStyle = hit ? 'rgba(5, 150, 105, 0.7)' : 'rgba(220, 38, 38, 0.6)';
            ctx.fillRect(x * 220 - 1.5, (1 - y) * 220 - 1.5, 3, 3);
        }
        container.querySelector('#mc-in').textContent = inside;
        container.querySelector('#mc-pi').textContent = ((4 * inside) / N).toFixed(4);
    }
    nEl.oninput = simulate;
    btn.onclick = simulate;
    simulate();
}
