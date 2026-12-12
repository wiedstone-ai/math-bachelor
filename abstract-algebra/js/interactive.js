/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Struktur Aljabar
 */

function setupCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 640;
    const height = 240;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, width, height };
}

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-aa-cayley': return renderCayleyLab(container);
        case 'lab-aa-sym': return renderSymLab(container);
        case 'lab-aa-lagrange': return renderLagrangeLab(container);
        case 'lab-aa-homo': return renderHomoLab(container);
        case 'lab-aa-ring': return renderRingLab(container);
        case 'lab-aa-field': return renderFieldLab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Cayley Table (Z_n, +)
function renderCayleyLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Orde Grup (n): <strong id="cay-n-val">5</strong><input type="range" id="cay-n" min="2" max="7" value="5"></label>
        </div>
        <div id="cay-table" style="overflow-x:auto;"></div>
    `;
    const nEl = container.querySelector('#cay-n'), tblEl = container.querySelector('#cay-table');
    function update() {
        const n = +nEl.value;
        container.querySelector('#cay-n-val').textContent = n;
        let html = `<table style="width:100%; border-collapse:collapse; text-align:center; background:#fff; border:1px solid #e2e8f0;"><thead><tr><th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">+</th>`;
        for (let j = 0; j < n; j++) html += `<th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">${j}</th>`;
        html += `</tr></thead><tbody>`;
        for (let i = 0; i < n; i++) {
            html += `<tr><th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">${i}</th>`;
            for (let j = 0; j < n; j++) {
                const v = (i + j) % n;
                const bg = v === 0 ? '#d1fae5' : '#ffffff';
                html += `<td style="padding:6px; border:1px solid #e2e8f0; background:${bg}; font-weight:${v === 0 ? 700 : 400};">${v}</td>`;
            }
            html += `</tr>`;
        }
        html += `</tbody></table><p class="text-muted" style="margin-top:0.5rem;">Kotak hijau (hasil = 0) menunjukkan pasangan elemen yang saling invers!</p>`;
        tblEl.innerHTML = html;
    }
    nEl.addEventListener('input', update);
    update();
}

// 2. Triangle Symmetry D3
function renderSymLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <button class="btn btn-sm btn-primary" id="sym-rot">Rotasi 120° (r)</button>
            <button class="btn btn-sm btn-secondary" id="sym-flip">Refleksi Vertikal (s)</button>
            <button class="btn btn-sm btn-ghost" id="sym-reset">Reset (Identitas)</button>
        </div>
        <canvas class="lab-canvas" id="sym-canvas"></canvas>
        <div class="lab-stats" id="sym-stats"></div>
    `;
    let labels = ['A', 'B', 'C'];
    const canvas = container.querySelector('#sym-canvas'), statsEl = container.querySelector('#sym-stats');
    function draw() {
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const cx = width / 2, cy = height / 2 + 10, R = 80;
        const pts = [
            { x: cx, y: cy - R },
            { x: cx + R * Math.cos(Math.PI / 6), y: cy + R * Math.sin(Math.PI / 6) },
            { x: cx - R * Math.cos(Math.PI / 6), y: cy + R * Math.sin(Math.PI / 6) }
        ];
        ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y); ctx.lineTo(pts[2].x, pts[2].y); ctx.closePath(); ctx.fill(); ctx.stroke();
        const cols = ['#e11d48', '#059669', '#d97706'];
        pts.forEach((p, i) => {
            ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(p.x, p.y, 14, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 13px Inter, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(labels[i], p.x, p.y + 4);
        });
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Konfigurasi sudut saat ini: <strong>[${labels.join(', ')}]</strong></span>`;
    }
    container.querySelector('#sym-rot').onclick = () => { labels = [labels[2], labels[0], labels[1]]; draw(); };
    container.querySelector('#sym-flip').onclick = () => { labels = [labels[0], labels[2], labels[1]]; draw(); };
    container.querySelector('#sym-reset').onclick = () => { labels = ['A', 'B', 'C']; draw(); };
    draw();
}

// 3. Lagrange Divisors Lab
function renderLagrangeLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Orde Grup |G|: <strong id="lag-n-val">12</strong><input type="range" id="lag-n" min="2" max="24" value="12"></label>
        </div>
        <div id="lag-res" class="callout callout-info"></div>
    `;
    const nEl = container.querySelector('#lag-n'), resEl = container.querySelector('#lag-res');
    function update() {
        const n = +nEl.value;
        container.querySelector('#lag-n-val').textContent = n;
        const divs = [];
        for (let d = 1; d <= n; d++) if (n % d === 0) divs.push(d);
        const isPrime = divs.length === 2;
        resEl.innerHTML = `Orde subgrup yang diizinkan Teorema Lagrange untuk |G|=${n}: <strong>{ ${divs.join(', ')} }</strong>` +
            (isPrime ? '<br><span style="color:#059669">Karena |G| prima, grup ini pasti Siklik dan tidak punya subgrup sejati!</span>' : '');
    }
    nEl.addEventListener('input', update);
    update();
}

// 4. Homomorphism Lab
function renderHomoLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Bilangan Bulat x: <strong id="hom-x-val">8</strong><input type="range" id="hom-x" min="-10" max="20" value="8"></label>
            <label>Modulo n (ℤₙ): <strong id="hom-n-val">4</strong><input type="range" id="hom-n" min="2" max="8" value="4"></label>
        </div>
        <div id="hom-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const xEl = container.querySelector('#hom-x'), nEl = container.querySelector('#hom-n'), resEl = container.querySelector('#hom-res');
    function update() {
        const x = +xEl.value, n = +nEl.value;
        container.querySelector('#hom-x-val').textContent = x;
        container.querySelector('#hom-n-val').textContent = n;
        const img = ((x % n) + n) % n;
        resEl.innerHTML = `φ(${x}) = <strong>${img}</strong> (mod ${n})` + (img === 0 ? ' — <strong style="color:#059669">Masuk ke dalam Kernel φ!</strong>' : '');
    }
    [xEl, nEl].forEach(e => e.addEventListener('input', update));
    update();
}

// 5. Ring Zero Divisors vs Units
function renderRingLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Pilih Ring ℤₙ (n): <strong id="rng-n-val">6</strong><input type="range" id="rng-n" min="3" max="12" value="6"></label>
        </div>
        <div id="rng-res" class="callout callout-info"></div>
    `;
    const nEl = container.querySelector('#rng-n'), resEl = container.querySelector('#rng-res');
    function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
    function update() {
        const n = +nEl.value;
        container.querySelector('#rng-n-val').textContent = n;
        const units = [], zd = [];
        for (let a = 1; a < n; a++) {
            if (gcd(a, n) === 1) units.push(a);
            else zd.push(a);
        }
        resEl.innerHTML = `Di Ring ℤ_${n}:<br>• <strong>Unit (punya invers perkalian):</strong> { ${units.join(', ')} }<br>• <strong>Pembagi Nol:</strong> ${zd.length ? `{ ${zd.join(', ')} }` : '<strong style="color:#059669">Tidak ada! (Daerah Integral &amp; Field)</strong>'}`;
    }
    nEl.addEventListener('input', update);
    update();
}

// 6. Finite Field F_p Multiplication Table
function renderFieldLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Pilih Bilangan Prima p:
                <select id="fld-p"><option value="3">p = 3 (𝔽₃)</option><option value="5" selected>p = 5 (𝔽₅)</option><option value="7">p = 7 (𝔽₇)</option></select>
            </label>
        </div>
        <div id="fld-table" style="overflow-x:auto;"></div>
    `;
    const pEl = container.querySelector('#fld-p'), tblEl = container.querySelector('#fld-table');
    function update() {
        const p = +pEl.value;
        let html = `<table style="width:100%; border-collapse:collapse; text-align:center; background:#fff; border:1px solid #e2e8f0;"><thead><tr><th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">×</th>`;
        for (let j = 1; j < p; j++) html += `<th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">${j}</th>`;
        html += `</tr></thead><tbody>`;
        for (let i = 1; i < p; i++) {
            html += `<tr><th style="padding:6px; border:1px solid #e2e8f0; background:#f1f5f9;">${i}</th>`;
            for (let j = 1; j < p; j++) {
                const v = (i * j) % p;
                const bg = v === 1 ? '#ffe4e6' : '#ffffff';
                html += `<td style="padding:6px; border:1px solid #e2e8f0; background:${bg}; font-weight:${v === 1 ? 700 : 400};">${v}</td>`;
            }
            html += `</tr>`;
        }
        html += `</tbody></table><p class="text-muted" style="margin-top:0.5rem;">Kotak merah muda (hasil = 1) menunjukkan setiap elemen tak nol punya invers perkalian unik!</p>`;
        tblEl.innerHTML = html;
    }
    pEl.addEventListener('change', update);
    update();
}
