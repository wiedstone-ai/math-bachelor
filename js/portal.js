import {
    initDatabase,
    registerUser,
    loginUser,
    getUserById,
    getUserProgress,
    xpProgressInLevel,
    exportSqliteFile,
    importSqliteFile,
    getDatabaseStats,
    clearUserLocalCache
} from './db.js?v=2';

const SESSION_KEY = 'mathbachelor_current_user_id';

const COURSES = [
    {
        folder: 'math-logic',
        prefix: 'logic-',
        total: 6,
        tier: 'Dasar → Lanjutan',
        tierColor: 'emerald',
        title: 'Logika, Dasar Matematika, & Diskrit',
        desc: 'Logika Proposisional, Teori Himpunan & Fungsi, Teknik Pembuktian & Induksi, Teori Bilangan Modulo, Relasi Rekurensi, & Pengantar Teori Graf.'
    },
    {
        folder: 'linear-algebra',
        prefix: 'la-',
        total: 7,
        tier: 'Dasar → Expert',
        tierColor: 'sky',
        title: 'Aljabar Linear I & II',
        desc: 'SPL & Gauss-Jordan, Determinan & Invers, Ruang Vektor & Rank-Nullity, Transformasi Linear, Nilai Eigen, Least Squares, & SVD.'
    },
    {
        folder: 'abstract-algebra',
        prefix: 'aa-',
        total: 6,
        tier: 'Menengah → Expert',
        tierColor: 'amber',
        title: 'Struktur Aljabar: Teori Grup & Ring',
        desc: 'Aksioma Grup, Subgrup & Simetri Sₙ, Teorema Lagrange, Homomorfisma, Pembagi Nol & Daerah Integral, Ideal, & Lapangan (Field).'
    },
    {
        folder: 'real-analysis',
        prefix: 'ra-',
        total: 6,
        tier: 'Menengah → Expert',
        tierColor: 'rose',
        title: 'Analisis Real I & II',
        desc: 'Aksioma Kelengkapan ℝ, Barisan ε-N & Cauchy, Limit ε-δ & IVT, Kekontinuan Seragam, Integral Darboux, & Ruang Metrik.'
    },
    {
        folder: 'complex-analysis',
        prefix: 'ca-',
        total: 6,
        tier: 'Menengah → Expert',
        tierColor: 'sky',
        title: 'Fungsi Variabel Kompleks',
        desc: 'Bidang Argand & Rumus Euler, Persamaan Cauchy-Riemann, Integral Kontur Cauchy, Deret Laurent, & Teorema Residu.'
    },
    {
        folder: 'analytic-geometry',
        prefix: 'ag-',
        total: 6,
        tier: 'Menengah → Expert',
        tierColor: 'emerald',
        title: 'Geometri Analitik & Analisis Vektor Lanjut',
        desc: 'Irisan Kerucut (Eksentrisitas), Bidang & Cross Product 3D, Kurva Frenet-Serret, Turunan Berarah, Teorema Green, Stokes, & Gauss.'
    },
    {
        folder: 'pde',
        prefix: 'pde-',
        total: 6,
        tier: 'Lanjutan → Expert',
        tierColor: 'rose',
        title: 'Persamaan Diferensial Parsial (PDE) & Fourier',
        desc: 'Klasifikasi PDE Orde-2, Deret Fourier, Persamaan Panas, Gelombang d\'Alembert, Persamaan Laplace, & Metode Beda Hingga (FDM).'
    },
    {
        folder: 'numerical-methods',
        prefix: 'nm-',
        total: 6,
        tier: 'Menengah → Expert',
        tierColor: 'sky',
        title: 'Metode Numerik',
        desc: 'Bisection, Newton-Raphson & Secant, Faktorisasi LU & Gauss-Seidel, Interpolasi Lagrange/Spline, Aturan Simpson, & Runge-Kutta RK4.'
    },
    {
        folder: 'operations-research',
        prefix: 'or-',
        total: 6,
        tier: 'Terapan / Optimasi',
        tierColor: 'amber',
        title: 'Riset Operasi: Program Linear, Antrian, & Keputusan',
        desc: 'Program Linear 2D & Simpleks, Shadow Price, Jalur Kritis CPM, Antrian M/M/1 & Hukum Little, Kriteria Keputusan, & EVPI.'
    },
    {
        folder: 'math-modeling',
        prefix: 'mm-',
        total: 6,
        tier: 'Terapan / Sistem',
        tierColor: 'emerald',
        title: 'Pemodelan Matematika',
        desc: 'Analisis Dimensi & Pi Buckingham, Pertumbuhan Logistik & Lotka-Volterra, Epidemiologi SIR & R0, EOQ Persediaan, Rantai Markov, & Monte Carlo.'
    },
    {
        folder: 'applied-stats',
        prefix: 'as-',
        total: 6,
        tier: 'Statistika & Data',
        tierColor: 'sky',
        title: 'Metode Statistik & Data Mining',
        desc: 'Statistika Deskriptif & EDA, ANOVA Satu Arah, Regresi Linear Berganda, Regresi Logistik & F1-Score, K-Means Clustering, & Reduksi Dimensi PCA.'
    },
    {
        folder: 'actuarial-math',
        prefix: 'act-',
        total: 6,
        tier: 'Terapan / Keuangan',
        tierColor: 'rose',
        title: 'Matematika Aktuaria',
        desc: 'Tabel Mortalita & Force of Mortality, Anuitas Hidup, Asuransi Jiwa (Ax = 1 - d·äx), Premi Bersih & Cadangan Prospektif, & Teori Risiko Compound Poisson.'
    },
    {
        folder: 'calculus',
        prefix: 'calc-',
        total: 9,
        tier: 'Dasar → Lanjut',
        tierColor: 'emerald',
        title: 'Kalkulus I, II, & III',
        desc: 'Limit, Turunan, Optimasi, Integral Riemann, Luas/Volume, Deret Tak Hingga, Gradien, Jacobian, Divergensi, Curl, & Integral Permukaan (contoh Geometri, Ekonomi, & Fisika/Teknik).'
    },
    {
        folder: 'ode',
        prefix: 'ode-',
        total: 7,
        tier: 'Dasar → Lanjut',
        tierColor: 'sky',
        title: 'Persamaan Diferensial Biasa (ODE)',
        desc: 'Medan Arah, ODE Terpisah & Logistik, Faktor Integrasi, Osilasi & Redaman, Resonansi, Transformasi Laplace, Sistem ODE & Metode Euler.'
    },
    {
        folder: 'probability',
        prefix: 'prob-',
        total: 6,
        tier: 'Dasar → Lanjutan',
        tierColor: 'emerald',
        title: 'Pengantar Probabilitas',
        desc: 'Ruang Sampel, Kombinatorika, Peluang Bersyarat & Teorema Bayes, Variabel Acak Diskrit, Distribusi Binomial/Poisson/Normal, & Central Limit Theorem.'
    },
    {
        folder: 'math-stat',
        prefix: 'ms-',
        total: 7,
        tier: 'Menengah → Expert',
        tierColor: 'amber',
        title: 'Statistika Matematika',
        desc: 'Deret Taylor/Maclaurin, PDF/CDF, Fungsi Pembangkit Momen (MGF), Keluarga Distribusi, Transformasi Jacobian, MLE, & Uji Hipotesis Neyman-Pearson.'
    },
    {
        folder: 'financial-math',
        prefix: 'stage-',
        total: 8,
        tier: 'Terapan / Quant',
        tierColor: 'rose',
        title: 'Matematika Keuangan',
        desc: 'Time Value of Money, Probabilitas Pasar, CAPM, Teori Portofolio Markowitz & VaR, Deret Waktu GARCH, Opsi Binomial, Black-Scholes, & Monte Carlo.'
    }
];

const state = { user: null, progress: {} };

const portalContent = document.getElementById('portal-content');
const topbarRight = document.getElementById('topbar-right');
const authModal = document.getElementById('auth-modal');
const authError = document.getElementById('auth-error');

async function boot() {
    try {
        await initDatabase();
        const savedUserId = localStorage.getItem(SESSION_KEY);
        if (savedUserId) {
            state.user = getUserById(Number(savedUserId));
            if (state.user) state.progress = getUserProgress(state.user.id);
            else localStorage.removeItem(SESSION_KEY);
        }
    } catch (err) {
        portalContent.innerHTML = `<div class="card"><div class="alert-error">${err.message}</div></div>`;
        return;
    }

    setupAuthModal();
    renderAll();
}

function renderAll() {
    renderTopbar();
    renderPortal();
}

function renderTopbar() {
    if (state.user) {
        topbarRight.innerHTML = `
            <div class="user-pill">
                <span><strong>${escapeHtml(state.user.full_name)}</strong></span>
                <span class="xp-chip">Lv.${state.user.level} • ${state.user.xp} XP</span>
            </div>
            <a href="settings.html" class="btn btn-sm btn-secondary" style="text-decoration:none;">⚙ Pengaturan</a>
            <button class="btn btn-sm btn-ghost" id="btn-logout">Keluar</button>
        `;
        document.getElementById('btn-logout').onclick = () => {
            state.user = null;
            state.progress = {};
            clearUserLocalCache();
            renderAll();
        };
    } else {
        topbarRight.innerHTML = `
            <button class="btn btn-sm btn-primary" id="btn-open-auth">Daftar / Masuk</button>
        `;
        document.getElementById('btn-open-auth').onclick = () => openAuthModal('register');
    }
}

function renderPortal() {
    const dbStats = getDatabaseStats();
    const totalModulesAll = COURSES.reduce((acc, c) => acc + c.total, 0);
    const completedAll = Object.values(state.progress).filter(p => p.completed === 1).length;
    const pctAll = Math.round((completedAll / totalModulesAll) * 100);

    let headerCard = '';
    if (state.user) {
        const xpInfo = xpProgressInLevel(state.user.xp);
        headerCard = `
            <div class="card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.75rem;">
                    <h2 style="margin:0;">Ringkasan Akun Terpadu</h2>
                    <a href="settings.html" class="btn btn-sm btn-secondary" style="text-decoration:none;">⚙ Pengaturan Akun &amp; Reminder</a>
                </div>
                <div class="stats-grid">
                    <div class="stat-box">
                        <div class="stat-label">Nama Peserta</div>
                        <div class="stat-value" style="font-size:1.05rem">${escapeHtml(state.user.full_name)}</div>
                        <div class="text-muted">${escapeHtml(state.user.email)}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Level &amp; Total XP</div>
                        <div class="stat-value" style="color:var(--emerald)">Level ${state.user.level}</div>
                        <div class="text-muted">${state.user.xp} XP (${xpInfo.current}/100 ke Lv.${state.user.level + 1})</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Total Modul Lulus</div>
                        <div class="stat-value" style="color:var(--primary)">${completedAll} / ${totalModulesAll}</div>
                        <div class="text-muted">${pctAll}% dari seluruh mata kuliah</div>
                    </div>
                </div>
                <div class="progress-track" style="margin-top:0.5rem">
                    <div class="progress-fill" style="width:${pctAll}%"></div>
                </div>
            </div>
        `;
    } else {
        headerCard = `
            <div class="card hero-banner">
                <span class="tier-badge tier-sky">Portal Belajar S1 Matematika</span>
                <h1>Satu Akun untuk Seluruh Mata Kuliah Matematika</h1>
                <p>Daftar sekali untuk melacak Level, XP, dan progres belajar Anda di seluruh mata kuliah: Kalkulus I–III, Persamaan Diferensial Biasa (ODE), Probabilitas, Statistika Matematika, dan Matematika Keuangan.</p>
                <div style="margin-top:1rem;">
                    <button class="btn btn-primary" id="hero-register">Daftar / Masuk Akun Peserta</button>
                </div>
            </div>
        `;
    }

    const courseCards = COURSES.map(c => {
        const doneCount = Object.values(state.progress).filter(p => p.completed === 1 && p.module_id.startsWith(c.prefix)).length;
        const pct = Math.round((doneCount / c.total) * 100);
        return `
            <div class="course-card">
                <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
                        <span class="tier-badge tier-${c.tierColor}">${c.tier}</span>
                        <span class="text-muted" style="font-size:0.8rem;">${doneCount} / ${c.total} Lulus</span>
                    </div>
                    <h2 style="margin-bottom:0.4rem;">${c.title}</h2>
                    <p class="text-muted" style="margin-bottom:0.75rem;">${c.desc}</p>
                </div>
                <div>
                    <div class="progress-track" style="margin-bottom:0.85rem;">
                        <div class="progress-fill" style="width:${pct}%"></div>
                    </div>
                    <a href="./${c.folder}/index.html" class="btn btn-primary" style="width:100%; text-decoration:none;">Buka Mata Kuliah →</a>
                </div>
            </div>
        `;
    }).join('');

    portalContent.innerHTML = `
        ${headerCard}
        <div class="card">
            <h2>Daftar Mata Kuliah Interaktif (${COURSES.length} Modul Utama • ${totalModulesAll} Tahap)</h2>
            <div class="course-grid">${courseCards}</div>
        </div>
    `;

    const heroReg = document.getElementById('hero-register');
    if (heroReg) heroReg.onclick = () => openAuthModal('register');
}

function setupAuthModal() {
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const btnClose = document.getElementById('btn-close-auth');

    tabLogin.onclick = () => switchAuthTab('login');
    tabRegister.onclick = () => switchAuthTab('register');
    btnClose.onclick = () => authModal.classList.remove('open');
    authModal.onclick = (e) => {
        if (e.target === authModal) authModal.classList.remove('open');
    };

    formRegister.setAttribute('novalidate', 'true');
    formLogin.setAttribute('novalidate', 'true');

    formRegister.onsubmit = async (e) => {
        e.preventDefault();
        authError.style.display = 'none';
        const fullName = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const birthDate = document.getElementById('reg-dob').value;
        const password = document.getElementById('reg-pass').value;
        if (!fullName || !birthDate || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            authError.textContent = 'Mohon isi nama, tanggal lahir, dan format email yang valid (contoh: nama@gmail.com).';
            authError.style.display = 'block';
            return;
        }
        if (password.length < 4) {
            authError.textContent = 'Password minimal 4 karakter.';
            authError.style.display = 'block';
            return;
        }
        const btn = formRegister.querySelector('button[type="submit"]');
        const oldText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Mendaftarkan...';
        try {
            const user = await registerUser({ email, fullName, birthDate, password });
            state.user = user;
            state.progress = getUserProgress(user.id);
            localStorage.setItem(SESSION_KEY, String(user.id));
            authModal.classList.remove('open');
            formRegister.reset();
            renderAll();
        } catch (err) {
            authError.textContent = err.message;
            authError.style.display = 'block';
        } finally {
            btn.disabled = false;
            btn.textContent = oldText;
        }
    };

    formLogin.onsubmit = async (e) => {
        e.preventDefault();
        authError.style.display = 'none';
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-pass').value;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
            authError.textContent = 'Masukkan email yang valid dan password Anda.';
            authError.style.display = 'block';
            return;
        }
        const btn = formLogin.querySelector('button[type="submit"]');
        const oldText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Memeriksa...';
        try {
            const user = await loginUser({ email, password });
            state.user = user;
            state.progress = getUserProgress(user.id);
            localStorage.setItem(SESSION_KEY, String(user.id));
            authModal.classList.remove('open');
            formLogin.reset();
            renderAll();
        } catch (err) {
            authError.textContent = err.message;
            authError.style.display = 'block';
        } finally {
            btn.disabled = false;
            btn.textContent = oldText;
        }
    };
}

function switchAuthTab(mode) {
    authError.style.display = 'none';
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');

    if (mode === 'login') {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        formLogin.style.display = 'block';
        formRegister.style.display = 'none';
    } else {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        formRegister.style.display = 'block';
        formLogin.style.display = 'none';
    }
}

function openAuthModal(mode = 'register') {
    switchAuthTab(mode);
    authModal.classList.add('open');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

boot();
