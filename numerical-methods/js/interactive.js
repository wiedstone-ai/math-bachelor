/**
 * interactive.js — 6 Lab Simulator Interaktif untuk Metode Numerik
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
        case 'lab-nm-bisect': return renderBisectLab(container);
        case 'lab-nm-newton': return renderNewtonLab(container);
        case 'lab-nm-iter': return renderIterLab(container);
        case 'lab-nm-interp': return renderInterpLab(container);
        case 'lab-nm-simpson': return renderSimpsonLab(container);
        case 'lab-nm-rk4': return renderRk4Lab(container);
        default: container.innerHTML = '<p class="text-muted">Lab belum tersedia.</p>';
    }
}

// 1. Bisection Lab for x^2 - 2 = 0 on [1, 2]
function renderBisectLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Iterasi (k): <strong id="bis-k-val">3</strong><input type="range" id="bis-k" min="1" max="10" value="3"></label>
        </div>
        <div id="bis-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const kEl = container.querySelector('#bis-k'), resEl = container.querySelector('#bis-res');
    function update() {
        const k = +kEl.value; container.querySelector('#bis-k-val').textContent = k;
        let a = 1, b = 2, c = 1.5;
        for (let i = 0; i < k; i++) {
            c = (a + b) / 2;
            if ((a * a - 2) * (c * c - 2) < 0) b = c; else a = c;
        }
        resEl.innerHTML = `Iterasi ke-${k}: Interval = [<strong>${a.toFixed(4)}</strong>, <strong>${b.toFixed(4)}</strong>] | Hampiran c = <strong>${c.toFixed(5)}</strong> (√2 ≈ 1,41421)`;
    }
    kEl.addEventListener('input', update);
    update();
}

// 2. Newton-Raphson Lab
function renderNewtonLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Tebakan Awal (x₀): <strong id="new-x-val">3.0</strong><input type="range" id="new-x" min="1.5" max="4.0" step="0.5" value="3.0"></label>
        </div>
        <div id="new-res" class="callout callout-info"></div>
    `;
    const xEl = container.querySelector('#new-x'), resEl = container.querySelector('#new-res');
    function update() {
        let x = +xEl.value; container.querySelector('#new-x-val').textContent = x.toFixed(1);
        const steps = [`x₀ = ${x.toFixed(4)}`];
        for (let i = 1; i <= 4; i++) {
            x = x - (x * x - 2) / (2 * x);
            steps.push(`x${i} = <strong>${x.toFixed(6)}</strong>`);
        }
        resEl.innerHTML = `Mencari √2 (1,414214):<br>${steps.join(' → ')}`;
    }
    xEl.addEventListener('input', update);
    update();
}

// 3. Gauss-Seidel Iteration Lab
function renderIterLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Iterasi ke-k: <strong id="gs-k-val">3</strong><input type="range" id="gs-k" min="1" max="8" value="3"></label>
        </div>
        <div id="gs-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const kEl = container.querySelector('#gs-k'), resEl = container.querySelector('#gs-res');
    // System: 4x + y = 9, x + 3y = 7 => exact x=2, y=1.6667? Wait: 4(2)+1=9, 2+3(1.66) -> 4x+y=9, x+3y=5 => x=2, y=1!
    function update() {
        const k = +kEl.value; container.querySelector('#gs-k-val').textContent = k;
        let x = 0, y = 0;
        for (let i = 0; i < k; i++) {
            x = (9 - y) / 4;
            y = (5 - x) / 3;
        }
        resEl.innerHTML = `SPL: 4x + y = 9 dan x + 3y = 5 (Eksak: x=2, y=1)<br>Iterasi ${k}: x = <strong>${x.toFixed(4)}</strong>, y = <strong>${y.toFixed(4)}</strong>`;
    }
    kEl.addEventListener('input', update);
    update();
}

// 4. Polynomial Interpolation Lab
function renderInterpLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Tinggi Titik Tengah y₂: <strong id="intp-y-val">2.5</strong><input type="range" id="intp-y" min="0" max="4" step="0.25" value="2.5"></label>
        </div>
        <canvas class="lab-canvas" id="intp-canvas"></canvas>
    `;
    const yEl = container.querySelector('#intp-y'), canvas = container.querySelector('#intp-canvas');
    function update() {
        const y2 = +yEl.value; container.querySelector('#intp-y-val').textContent = y2.toFixed(2);
        const pts = [[0, 1], [1, y2], [2, 1.5], [3, 3]];
        const lagrange = x => pts.reduce((sum, [xi, yi], i) => {
            let term = yi;
            pts.forEach(([xj], j) => { if (i !== j) term *= (x - xj) / (xi - xj); });
            return sum + term;
        }, 0);

        const { ctx, width, height } = setupCanvas(canvas);
        ctx.clearRect(0, 0, width, height);
        const pad = 36, plotW = width - 2 * pad, plotH = height - 60;
        const mapX = x => pad + (x / 3) * plotW, mapY = y => height - 30 - (y / 4.5) * plotH;

        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.4; ctx.beginPath();
        for (let x = 0; x <= 3; x += 0.05) x === 0 ? ctx.moveTo(mapX(x), mapY(lagrange(x))) : ctx.lineTo(mapX(x), mapY(lagrange(x)));
        ctx.stroke();

        pts.forEach(([px, py]) => {
            ctx.fillStyle = '#e11d48'; ctx.beginPath(); ctx.arc(mapX(px), mapY(py), 5, 0, Math.PI * 2); ctx.fill();
        });
    }
    yEl.addEventListener('input', update);
    update();
}

// 5. Trapezoid vs Exact Lab
function renderSimpsonLab(container) {
    container.innerHTML = `
        <div class="lab-controls">
            <label>Jumlah Segmen (n genap): <strong id="smp-n-val">4</strong><input type="range" id="smp-n" min="2" max="12" step="2" value="4"></label>
        </div>
        <div id="smp-res" class="callout callout-info" style="text-align:center;"></div>
    `;
    const nEl = container.querySelector('#smp-n'), resEl = container.querySelector('#smp-res');
    // Integral of x^3 from 0 to 2 => exact = 4
    function update() {
        const n = +nEl.value; container.querySelector('#smp-n-val').textContent = n;
        const h = 2 / n;
        let trap = 0.5 * (0 + 8), simp = 0 + 8;
        for (let i = 1; i < n; i++) {
            const fx = Math.pow(i * h, 3);
            trap += fx;
            simp += (i % 2 === 0 ? 2 : 4) * fx;
        }
        trap *= h; simp *= h / 3;
        resEl.innerHTML = `Integral ∫₀² x³ dx (Eksak = <strong>4.0000</strong>)<br>Trapesium: <strong>${trap.toFixed(4)}</strong> &nbsp;|&nbsp; Simpson 1/3: <strong style="color:#059669">${simp.toFixed(4)}</strong> (tepat eksak!)`;
    }
    nEl.addEventListener('input', update);
    update();
}

// 6. Euler vs RK4 Lab
function renderRk4Lab(container) {
    container.innerHTML = `<canvas class="lab-canvas" id="rk4-canvas"></canvas><div class="lab-stats" id="rk4-stats"></div>`;
    const canvas = container.querySelector('#rk4-canvas'), statsEl = container.querySelector('#rk4-stats');
    const { ctx, width, height } = setupCanvas(canvas);
    ctx.clearRect(0, 0, width, height);

    const h = 0.5, tMax = 3;
    const euler = [{ t: 0, y: 1 }], rk4 = [{ t: 0, y: 1 }];
    let ye = 1, yr = 1;
    for (let t = 0; t < tMax; t += h) {
        ye = ye + h * ye;
        euler.push({ t: t + h, y: ye });
        const k1 = yr, k2 = yr + 0.5 * h * k1, k3 = yr + 0.5 * h * k2, k4 = yr + h * k3;
        yr = yr + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        rk4.push({ t: t + h, y: yr });
    }

    const pad = 36, plotW = width - 2 * pad, plotH = height - 60;
    const mapX = t => pad + (t / tMax) * plotW, mapY = y => height - 30 - (y / 22) * plotH;

    const drawPoly = (arr, col) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath();
        arr.forEach((p, i) => i === 0 ? ctx.moveTo(mapX(p.t), mapY(p.y)) : ctx.lineTo(mapX(p.t), mapY(p.y)));
        ctx.stroke();
    };
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 3; ctx.beginPath();
    for (let t = 0; t <= tMax; t += 0.05) t === 0 ? ctx.moveTo(mapX(t), mapY(Math.exp(t))) : ctx.lineTo(mapX(t), mapY(Math.exp(t)));
    ctx.stroke();
    drawPoly(euler, '#0284c7');
    drawPoly(rk4, '#e11d48');

    statsEl.innerHTML = `<span class="badge-dot" style="--dot:#059669">Eksak e³ = <strong>20.09</strong></span><span class="badge-dot" style="--dot:#e11d48">RK4 (h=0,5) = <strong>${yr.toFixed(2)}</strong></span><span class="badge-dot" style="--dot:#0284c7">Euler (h=0,5) = <strong>${ye.toFixed(2)}</strong></span>`;
}
