// Lab Interaktif Matematika Aktuaria (6 Tahap)

export function renderLab(labId, container) {
    const builders = {
        'lab-act-mort': buildMortLab,
        'lab-act-force': buildForceLab,
        'lab-act-ann': buildAnnLab,
        'lab-act-ins': buildInsLab,
        'lab-act-prem': buildPremLab,
        'lab-act-risk': buildRiskLab
    };
    const fn = builders[labId];
    if (fn) fn(container);
}

// 1. Lab Tabel Mortalita (De Moivre & Survival Curve)
function buildMortLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Usia Awal $x$: <strong id="mort-x-val">30</strong> tahun</label>
            <input type="range" id="mort-x" min="20" max="80" step="5" value="30">
            <label style="margin-top:0.6rem; display:block;">Rentang Waktu $t$: <strong id="mort-t-val">15</strong> tahun</label>
            <input type="range" id="mort-t" min="1" max="30" step="1" value="15">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">Populasi $l_x$: <strong id="mort-lx">0</strong></div>
                <div class="stat-pill">$\,_t p_x$ (Bertahan): <strong id="mort-tpx">0</strong></div>
                <div class="stat-pill">$\,_t q_x$ (Meninggal): <strong id="mort-tqx">0</strong></div>
            </div>
        </div>
    `;
    const xEl = container.querySelector('#mort-x'), tEl = container.querySelector('#mort-t');
    // Model sederhana l_x = 100000 * (1 - (x/100)^2.2) untuk demo halus
    const lxFn = age => Math.max(0, Math.round(100000 * (1 - Math.pow(Math.min(age, 100) / 100, 2.2))));
    function update() {
        const x = parseInt(xEl.value, 10), t = parseInt(tEl.value, 10);
        container.querySelector('#mort-x-val').textContent = x;
        container.querySelector('#mort-t-val').textContent = t;
        const lx = lxFn(x), lxt = lxFn(x + t);
        const tpx = lx > 0 ? lxt / lx : 0;
        const tqx = 1 - tpx;
        container.querySelector('#mort-lx').textContent = lx.toLocaleString('id-ID');
        container.querySelector('#mort-tpx').textContent = (tpx * 100).toFixed(2) + '%';
        container.querySelector('#mort-tqx').textContent = (tqx * 100).toFixed(2) + '%';
    }
    xEl.oninput = update; tEl.oninput = update;
    update();
}

// 2. Lab Force of Mortality Gompertz
function buildForceLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <div class="lab-grid">
                <div>
                    <label>Parameter Laju Kenaikan $c$: <strong id="frc-c-val">1.08</strong></label>
                    <input type="range" id="frc-c" min="1.02" max="1.12" step="0.01" value="1.08">
                    <label style="margin-top:0.6rem; display:block;">Usia $x$: <strong id="frc-x-val">50</strong> tahun</label>
                    <input type="range" id="frc-x" min="20" max="85" step="5" value="50">
                    <div class="stat-pill-row" style="margin-top:0.9rem;">
                        <div class="stat-pill">$\\mu_x$ (Gompertz): <strong id="frc-mu">0</strong></div>
                        <div class="stat-pill">$p_x \\approx e^{-\\mu_x}$: <strong id="frc-px">0</strong></div>
                    </div>
                </div>
                <canvas id="frc-canvas" width="300" height="170" style="width:100%; border:1px solid #cbd5e1; border-radius:10px; background:#fff;"></canvas>
            </div>
        </div>
    `;
    const cEl = container.querySelector('#frc-c'), xEl = container.querySelector('#frc-x');
    const canvas = container.querySelector('#frc-canvas'), ctx = canvas.getContext('2d');
    const B = 0.0002;
    function update() {
        const c = parseFloat(cEl.value), x = parseInt(xEl.value, 10);
        container.querySelector('#frc-c-val').textContent = c.toFixed(2);
        container.querySelector('#frc-x-val').textContent = x;
        const mu = B * Math.pow(c, x);
        container.querySelector('#frc-mu').textContent = mu.toFixed(5);
        container.querySelector('#frc-px').textContent = Math.exp(-mu).toFixed(5);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(30, 15); ctx.lineTo(30, 145); ctx.lineTo(285, 145); ctx.stroke();

        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.5; ctx.beginPath();
        for (let age = 20; age <= 90; age += 2) {
            const m = B * Math.pow(c, age);
            const px = 30 + ((age - 20) / 70) * 250;
            const py = 145 - Math.min(m / 0.25, 1) * 120;
            if (age === 20) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const cx = 30 + ((x - 20) / 70) * 250;
        const cy = 145 - Math.min(mu / 0.25, 1) * 120;
        ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    cEl.oninput = update; xEl.oninput = update;
    update();
}

// 3. Lab Anuitas Hidup
function buildAnnLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Suku Bunga Teknis $i$: <strong id="ann-i-val">5.0</strong>%</label>
            <input type="range" id="ann-i" min="1" max="12" step="0.5" value="5">
            <label style="margin-top:0.6rem; display:block;">Peluang Hidup Tahunan Rata-rata $p$: <strong id="ann-p-val">0.985</strong></label>
            <input type="range" id="ann-p" min="0.90" max="0.995" step="0.005" value="0.985">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">Anuitas Awal $\\ddot{a}_x$ (20 thn): <strong id="ann-due">0</strong></div>
                <div class="stat-pill">Anuitas Akhir $a_x$: <strong id="ann-imm">0</strong></div>
            </div>
        </div>
    `;
    const iEl = container.querySelector('#ann-i'), pEl = container.querySelector('#ann-p');
    function update() {
        const i = parseFloat(iEl.value) / 100, p = parseFloat(pEl.value);
        container.querySelector('#ann-i-val').textContent = (i * 100).toFixed(1);
        container.querySelector('#ann-p-val').textContent = p.toFixed(3);
        const v = 1 / (1 + i);
        let due = 0;
        for (let k = 0; k < 20; k++) due += Math.pow(v * p, k);
        const imm = due - 1;
        container.querySelector('#ann-due').textContent = due.toFixed(3);
        container.querySelector('#ann-imm').textContent = imm.toFixed(3);
    }
    iEl.oninput = update; pEl.oninput = update;
    update();
}

// 4. Lab Identitas Asuransi Jiwa Ax = 1 - d * a_due
function buildInsLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Suku Bunga $i$: <strong id="ins-i-val">5.0</strong>%</label>
            <input type="range" id="ins-i" min="1" max="10" step="0.5" value="5">
            <label style="margin-top:0.6rem; display:block;">Nilai $\\ddot{a}_x$: <strong id="ins-a-val">14.0</strong></label>
            <input type="range" id="ins-a" min="4" max="22" step="0.5" value="14">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">Tingkat Diskon $d$: <strong id="ins-d">0</strong></div>
                <div class="stat-pill">Premi Tunggal $A_x = 1 - d\\ddot{a}_x$: <strong id="ins-ax">0</strong></div>
            </div>
        </div>
    `;
    const iEl = container.querySelector('#ins-i'), aEl = container.querySelector('#ins-a');
    function update() {
        const i = parseFloat(iEl.value) / 100, aDue = parseFloat(aEl.value);
        const d = i / (1 + i);
        const Ax = Math.max(0, 1 - d * aDue);
        container.querySelector('#ins-i-val').textContent = (i * 100).toFixed(1);
        container.querySelector('#ins-a-val').textContent = aDue.toFixed(1);
        container.querySelector('#ins-d').textContent = d.toFixed(4);
        container.querySelector('#ins-ax').textContent = Ax.toFixed(4);
    }
    iEl.oninput = update; aEl.oninput = update;
    update();
}

// 5. Lab Premi Bersih & Cadangan
function buildPremLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Uang Pertanggungan $B$ (Juta Rp): <strong id="prm-b-val">500</strong> Juta</label>
            <input type="range" id="prm-b" min="100" max="2000" step="50" value="500">
            <label style="margin-top:0.6rem; display:block;">Nilai $\\ddot{a}_x$ saat terbit ($d=0{,}045$): <strong id="prm-a0-val">18.0</strong></label>
            <input type="range" id="prm-a0" min="10" max="21" step="0.5" value="18">
            <label style="margin-top:0.6rem; display:block;">Nilai $\\ddot{a}_{x+t}$ setelah $t$ tahun: <strong id="prm-at-val">14.0</strong></label>
            <input type="range" id="prm-at" min="4" max="18" step="0.5" value="14">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">Premi Tahunan Bersih: <strong id="prm-p">0</strong> Juta/thn</div>
                <div class="stat-pill">Cadangan Polis $B \\cdot {}_t V_x$: <strong id="prm-v">0</strong> Juta</div>
            </div>
        </div>
    `;
    const bEl = container.querySelector('#prm-b'), a0El = container.querySelector('#prm-a0'), atEl = container.querySelector('#prm-at');
    function update() {
        const B = parseFloat(bEl.value), a0 = parseFloat(a0El.value), at = Math.min(a0, parseFloat(atEl.value));
        const d = 0.045;
        const Ax = 1 - d * a0;
        const Px = Ax / a0;
        const tVx = 1 - at / a0;
        container.querySelector('#prm-b-val').textContent = B;
        container.querySelector('#prm-a0-val').textContent = a0.toFixed(1);
        container.querySelector('#prm-at-val').textContent = at.toFixed(1);
        container.querySelector('#prm-p').textContent = (B * Px).toFixed(2);
        container.querySelector('#prm-v').textContent = (B * tVx).toFixed(2);
    }
    bEl.oninput = update; a0El.oninput = update; atEl.oninput = update;
    update();
}

// 6. Lab Teori Risiko Compound Poisson
function buildRiskLab(container) {
    container.innerHTML = `
        <div class="lab-box">
            <label>Rata-rata Frekuensi Klaim $\\lambda$: <strong id="rsk-l-val">12</strong> klaim/thn</label>
            <input type="range" id="rsk-l" min="2" max="40" step="1" value="12">
            <label style="margin-top:0.6rem; display:block;">Rata-rata Besar Klaim $E[X]$ (Juta): <strong id="rsk-ex-val">10</strong> Juta</label>
            <input type="range" id="rsk-ex" min="2" max="30" step="1" value="10">
            <label style="margin-top:0.6rem; display:block;">Security Loading $\\theta$: <strong id="rsk-th-val">20</strong>%</label>
            <input type="range" id="rsk-th" min="5" max="50" step="5" value="20">
            <div class="stat-pill-row" style="margin-top:0.9rem;">
                <div class="stat-pill">$E[S]$: <strong id="rsk-es">0</strong> Juta</div>
                <div class="stat-pill">$\\text{SD}(S)$ (asumsi $\\text{SD}(X)=E[X]$): <strong id="rsk-sd">0</strong> Juta</div>
                <div class="stat-pill">Premi Agregat: <strong id="rsk-prem">0</strong> Juta</div>
            </div>
        </div>
    `;
    const lEl = container.querySelector('#rsk-l'), exEl = container.querySelector('#rsk-ex'), thEl = container.querySelector('#rsk-th');
    function update() {
        const lam = parseFloat(lEl.value), ex = parseFloat(exEl.value), th = parseFloat(thEl.value) / 100;
        const es = lam * ex;
        // Jika SD(X) = E[X] -> E[X^2] = 2 * E[X]^2 -> Var(S) = 2 * lam * E[X]^2
        const sd = Math.sqrt(2 * lam * ex * ex);
        const prem = (1 + th) * es;
        container.querySelector('#rsk-l-val').textContent = lam;
        container.querySelector('#rsk-ex-val').textContent = ex;
        container.querySelector('#rsk-th-val').textContent = Math.round(th * 100);
        container.querySelector('#rsk-es').textContent = es.toFixed(1);
        container.querySelector('#rsk-sd').textContent = sd.toFixed(1);
        container.querySelector('#rsk-prem').textContent = prem.toFixed(1);
    }
    lEl.oninput = update; exEl.oninput = update; thEl.oninput = update;
    update();
}
