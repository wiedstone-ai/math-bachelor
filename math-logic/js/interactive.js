/**
 * interactive.js — 6 Lab Simulator Interaktif untuk math-logic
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

export function renderLab(labId, container) {
    switch (labId) {
        case 'lab-logic-truth': return renderTruthLab(container);
        case 'lab-logic-venn': return renderVennLab(container);
        case 'lab-logic-ind': return renderInductionLab(container);
        case 'lab-logic-mod': return renderModLab(container);
        case 'lab-logic-rec': return renderRecLab(container);
        case 'lab-logic-graph': return renderGraphLab(container);
        default:
            container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Truth Table Lab
function renderTruthLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Nilai p:
                <select id="log-p"><option value="1">Benar (T)</option><option value="0">Salah (F)</option></select>
            </label>
            <label>Operator:
                <select id="log-op">
                    <option value="and">DAN (p ∧ q)</option>
                    <option value="or">ATAU (p ∨ q)</option>
                    <option value="imp" selected>IMPLIKASI (p → q)</option>
                    <option value="bi">BIIMPLIKASI (p ↔ q)</option>
                </select>
            </label>
            <label>Nilai q:
                <select id="log-q"><option value="1">Benar (T)</option><option value="0">Salah (F)</option></select>
            </label>
        </div>
        <div id="truth-result" class="callout callout-info" style="font-size:1.05rem; text-align:center;"></div>
    `;
    const pEl = container.querySelector('#log-p');
    const opEl = container.querySelector('#log-op');
    const qEl = container.querySelector('#log-q');
    const resEl = container.querySelector('#truth-result');

    function evalOp(p, q, op) {
        if (op === 'and') return p && q;
        if (op === 'or') return p || q;
        if (op === 'imp') return !p || q;
        return p === q;
    }

    function update() {
        const p = pEl.value === '1';
        const q = qEl.value === '1';
        const op = opEl.value;
        const ans = evalOp(p, q, op);
        resEl.innerHTML = `Hasil: <strong style="color:${ans ? '#059669' : '#e11d48'}">${ans ? 'BENAR (True)' : 'SALAH (False)'}</strong>`;
    }

    [pEl, opEl, qEl].forEach(el => el.addEventListener('change', update));
    update();
}

// 2. Venn Diagram Lab
function renderVennLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Operasi Himpunan:
                <select id="venn-op">
                    <option value="inter">Irisan (A ∩ B)</option>
                    <option value="union">Gabungan (A ∪ B)</option>
                    <option value="diff">Selisih (A - B)</option>
                    <option value="sym">Beda Setangkup (A Δ B)</option>
                </select>
            </label>
        </div>
        <canvas class="lab-canvas" id="venn-canvas"></canvas>
    `;
    const opEl = container.querySelector('#venn-op');
    const canvas = container.querySelector('#venn-canvas');

    function update() {
        const op = opEl.value;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const cx1 = width / 2 - 55, cx2 = width / 2 + 55, cy = height / 2, r = 82;
        const inA = (x, y) => Math.hypot(x - cx1, y - cy) <= r;
        const inB = (x, y) => Math.hypot(x - cx2, y - cy) <= r;

        for (let x = cx1 - r; x <= cx2 + r; x += 4) {
            for (let y = cy - r; y <= cy + r; y += 4) {
                const a = inA(x, y), b = inB(x, y);
                let active = false;
                if (op === 'inter') active = a && b;
                else if (op === 'union') active = a || b;
                else if (op === 'diff') active = a && !b;
                else active = a !== b;

                if (active) {
                    ctx.fillStyle = 'rgba(2, 132, 199, 0.35)';
                    ctx.fillRect(x, y, 4, 4);
                }
            }
        }

        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx1, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#059669';
        ctx.beginPath(); ctx.arc(cx2, cy, r, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillText('A', cx1 - 45, cy);
        ctx.fillText('B', cx2 + 35, cy);
    }

    opEl.addEventListener('change', update);
    update();
}

// 3. Induction Visual Proof Lab
function renderInductionLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Nilai n: <strong id="ind-n-val">5</strong>
                <input type="range" id="ind-n" min="1" max="10" value="5">
            </label>
        </div>
        <canvas class="lab-canvas" id="ind-canvas"></canvas>
        <div class="lab-stats" id="ind-stats"></div>
    `;
    const nEl = container.querySelector('#ind-n');
    const canvas = container.querySelector('#ind-canvas');
    const statsEl = container.querySelector('#ind-stats');

    function update() {
        const n = +nEl.value;
        container.querySelector('#ind-n-val').textContent = n;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const size = Math.min(20, (height - 40) / n);
        const startX = (width - (n + 1) * size) / 2;
        const startY = (height - n * size) / 2;

        for (let row = 0; row < n; row++) {
            for (let col = 0; col <= n; col++) {
                ctx.fillStyle = col <= row ? '#0284c7' : '#e2e8f0';
                ctx.strokeStyle = '#ffffff';
                ctx.fillRect(startX + col * size, startY + row * size, size - 1, size - 1);
            }
        }

        const sum = (n * (n + 1)) / 2;
        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Kotak Biru = 1+2+...+${n} = <strong>${sum}</strong> (tepat setengah dari ${n}×${n + 1} = ${n * (n + 1)})</span>`;
    }

    nEl.addEventListener('input', update);
    update();
}

// 4. Modulo & Euclidean Lab
function renderModLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Bilangan (a): <strong id="mod-a-val">17</strong>
                <input type="range" id="mod-a" min="1" max="50" value="17">
            </label>
            <label>Pembagi Modulo (m): <strong id="mod-m-val">12</strong>
                <input type="range" id="mod-m" min="2" max="16" value="12">
            </label>
        </div>
        <div id="mod-res" class="callout callout-info" style="text-align:center; font-size:1.05rem;"></div>
    `;
    const aEl = container.querySelector('#mod-a');
    const mEl = container.querySelector('#mod-m');
    const resEl = container.querySelector('#mod-res');

    function gcd(x, y) { return y === 0 ? x : gcd(y, x % y); }

    function update() {
        const a = +aEl.value, m = +mEl.value;
        container.querySelector('#mod-a-val').textContent = a;
        container.querySelector('#mod-m-val').textContent = m;
        resEl.innerHTML = `<strong>${a} mod ${m} = ${a % m}</strong> &nbsp;|&nbsp; FPB(${a}, ${m}) = <strong>${gcd(a, m)}</strong>`;
    }

    [aEl, mEl].forEach(el => el.addEventListener('input', update));
    update();
}

// 5. Recurrence Lab
function renderRecLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Koefisien c₁: <strong id="rec-c1-val">1.0</strong>
                <input type="range" id="rec-c1" min="0.5" max="2.0" step="0.5" value="1.0">
            </label>
            <label>Koefisien c₂: <strong id="rec-c2-val">1.0</strong>
                <input type="range" id="rec-c2" min="0" max="2.0" step="0.5" value="1.0">
            </label>
        </div>
        <canvas class="lab-canvas" id="rec-canvas"></canvas>
        <div class="lab-stats" id="rec-stats"></div>
    `;
    const c1El = container.querySelector('#rec-c1');
    const c2El = container.querySelector('#rec-c2');
    const canvas = container.querySelector('#rec-canvas');
    const statsEl = container.querySelector('#rec-stats');

    function update() {
        const c1 = +c1El.value, c2 = +c2El.value;
        container.querySelector('#rec-c1-val').textContent = c1.toFixed(1);
        container.querySelector('#rec-c2-val').textContent = c2.toFixed(1);

        const seq = [1, 1];
        for (let i = 2; i < 8; i++) seq.push(c1 * seq[i - 1] + c2 * seq[i - 2]);

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = { top: 24, right: 20, bottom: 32, left: 48 };
        const plotW = width - pad.left - pad.right;
        const plotH = height - pad.top - pad.bottom;
        const maxV = Math.max(...seq, 5) * 1.1;
        const slotW = plotW / seq.length;

        seq.forEach((v, i) => {
            const w = slotW * 0.55;
            const x = pad.left + i * slotW + (slotW - w) / 2;
            const h = (v / maxV) * plotH;
            const y = height - pad.bottom - h;
            ctx.fillStyle = '#d97706';
            ctx.fillRect(x, y, w, h);
            ctx.fillStyle = '#0f172a'; ctx.font = '11px Inter, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(v.toFixed(0), x + w / 2, y - 5);
            ctx.fillText(`a${i}`, x + w / 2, height - 12);
        });

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#d97706">Barisan: <strong>${seq.map(v => v.toFixed(0)).join(', ')}</strong></span>`;
    }

    [c1El, c2El].forEach(el => el.addEventListener('input', update));
    update();
}

// 6. Graph Theory Lab
function renderGraphLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Simpul (V): <strong id="gr-v-val">5</strong>
                <input type="range" id="gr-v" min="3" max="8" value="5">
            </label>
        </div>
        <canvas class="lab-canvas" id="gr-canvas"></canvas>
        <div class="lab-stats" id="gr-stats"></div>
    `;
    const vEl = container.querySelector('#gr-v');
    const canvas = container.querySelector('#gr-canvas');
    const statsEl = container.querySelector('#gr-stats');

    function update() {
        const V = +vEl.value;
        container.querySelector('#gr-v-val').textContent = V;
        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);

        const cx = width / 2, cy = height / 2, R = 85;
        const pts = Array.from({ length: V }, (_, i) => {
            const a = (i / V) * Math.PI * 2 - Math.PI / 2;
            return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
        });

        // Draw Complete Graph K_V
        let E = 0;
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
        for (let i = 0; i < V; i++) {
            for (let j = i + 1; j < V; j++) {
                ctx.beginPath();
                ctx.moveTo(pts[i].x, pts[i].y);
                ctx.lineTo(pts[j].x, pts[j].y);
                ctx.stroke();
                E++;
            }
        }

        pts.forEach((p, idx) => {
            ctx.fillStyle = '#0284c7';
            ctx.beginPath(); ctx.arc(p.x, p.y, 11, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px Inter, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(String(idx + 1), p.x, p.y + 4);
        });

        statsEl.innerHTML = `<span class="badge-dot" style="--dot:#0284c7">Graf Lengkap K_${V}: Simpul V = <strong>${V}</strong>, Sisi E = <strong>${E}</strong>, Total Derajat = <strong>${2 * E}</strong> (= 2E)</span>`;
    }

    vEl.addEventListener('input', update);
    update();
}
