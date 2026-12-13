import {
    initDatabase,
    registerUser,
    loginUser,
    getUserById,
    getUserProgress,
    getQuizHistory,
    markLessonRead,
    recordQuizAttempt,
    xpProgressInLevel,
    exportSqliteFile,
    importSqliteFile,
    getDatabaseStats
} from './db.js?v=5';
import { SYLLABUS } from './syllabus.js?v=5';
import { renderLab } from './interactive.js?v=5';
import { getHeaderCartoon, getStageCartoon } from './illustrations.js?v=6';

const SESSION_KEY = 'mathbachelor_current_user_id';

const state = {
    user: null,
    progress: {},
    activeView: 'dashboard', // 'dashboard' | stage.id
    quizSubmitted: false
};

// DOM Elements
const mainContent = document.getElementById('main-content');
const syllabusNav = document.getElementById('syllabus-nav');
const topbarRight = document.getElementById('topbar-right');
const authModal = document.getElementById('auth-modal');
const authError = document.getElementById('auth-error');
const headerCartoon = document.getElementById('header-cartoon');

// --- Math Rendering (KaTeX) ---
function renderMath(el) {
    if (typeof window.renderMathInElement === 'function') {
        window.renderMathInElement(el, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false }
            ],
            throwOnError: false
        });
    }
}

// --- Boot ---
async function boot() {
    if (headerCartoon) {
        headerCartoon.innerHTML = getHeaderCartoon();
    }
    try {
        await initDatabase();

        const savedUserId = localStorage.getItem(SESSION_KEY);
        if (savedUserId) {
            state.user = getUserById(Number(savedUserId));
            if (state.user) {
                state.progress = getUserProgress(state.user.id);
            } else {
                localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1');
            }
        }
    } catch (err) {
        mainContent.innerHTML = `<div class="card"><div class="alert-error">${err.message}</div></div>`;
        return;
    }

    setupAuthModal();
    renderAll();
}

function renderAll() {
    renderTopbar();
    renderSidebar();
    if (state.activeView === 'dashboard') {
        renderDashboard();
    } else {
        const stage = SYLLABUS.find(s => s.id === state.activeView);
        if (stage) renderStage(stage);
    }
}

// --- Topbar ---
function renderTopbar() {
    if (state.user) {
        const xpInfo = xpProgressInLevel(state.user.xp);
        topbarRight.innerHTML = `
            <div class="user-pill">
                <span><strong>${escapeHtml(state.user.full_name)}</strong></span>
                <span class="xp-chip">Lv.${state.user.level} â€¢ ${state.user.xp} XP</span>
            </div>
            <a href="../index.html" class="btn btn-sm btn-ghost" style="text-decoration:none;">← Portal</a><button class="btn btn-sm btn-secondary" id="btn-dashboard">Dashboard</button>
            <button class="btn btn-sm btn-ghost" id="btn-logout">Keluar</button>
        `;
        document.getElementById('btn-dashboard').onclick = () => {
            state.activeView = 'dashboard';
            renderAll();
        };
        document.getElementById('btn-logout').onclick = () => {
            state.user = null;
            state.progress = {};
            localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1');
            renderAll();
        };
    } else {
        topbarRight.innerHTML = `
            <a href="../index.html" class="btn btn-sm btn-ghost" style="text-decoration:none;">← Portal</a><button class="btn btn-sm btn-secondary" id="btn-dashboard">Dashboard</button>
            <button class="btn btn-sm btn-primary" id="btn-open-auth">Daftar / Masuk</button>
        `;
        document.getElementById('btn-dashboard').onclick = () => {
            state.activeView = 'dashboard';
            renderAll();
        };
        document.getElementById('btn-open-auth').onclick = () => openAuthModal('register');
    }
}

// --- Sidebar ---
function renderSidebar() {
    syllabusNav.innerHTML = SYLLABUS.map(item => {
        const prog = state.progress[item.id];
        const isCompleted = prog && prog.completed === 1;
        const isActive = state.activeView === item.id;
        return `
            <button class="nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" data-id="${item.id}">
                <span class="nav-num">${isCompleted ? 'âœ“' : item.stage}</span>
                <div>
                    <div class="nav-meta">${item.title}</div>
                    <div class="nav-tier">${item.tier} â€¢ ${item.duration}</div>
                </div>
            </button>
        `;
    }).join('');

    syllabusNav.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => {
            state.activeView = btn.dataset.id;
            state.quizSubmitted = false;
            renderAll();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// --- Dashboard View ---
function renderDashboard() {
    const completedCount = Object.values(state.progress).filter(p => p.completed === 1).length;
    const totalModules = SYLLABUS.length;
    const pct = Math.round((completedCount / totalModules) * 100);
    const dbStats = getDatabaseStats();

    let userSection = '';
    if (state.user) {
        const xpInfo = xpProgressInLevel(state.user.xp);
        const history = getQuizHistory(state.user.id, 8);
        const historyRows = history.length
            ? history.map(h => {
                const mod = SYLLABUS.find(s => s.id === h.module_id);
                return `<li><strong>${mod ? mod.title : h.module_id}</strong> â€” Skor: ${h.score}/${h.total_questions} (+${h.xp_earned} XP) <span class="text-muted">â€¢ ${h.taken_at}</span></li>`;
            }).join('')
            : '<li class="text-muted">Belum ada riwayat kuis. Pilih tahap di sebelah kiri untuk mulai!</li>';

        userSection = `
            <div class="card">
                <h2>Profil Peserta & Perkembangan</h2>
                <div class="stats-grid">
                    <div class="stat-box">
                        <div class="stat-label">Nama Lengkap</div>
                        <div class="stat-value" style="font-size:1.05rem">${escapeHtml(state.user.full_name)}</div>
                        <div class="text-muted">${escapeHtml(state.user.email)}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Tanggal Lahir</div>
                        <div class="stat-value" style="font-size:1.05rem">${escapeHtml(state.user.birth_date)}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Level & Total XP</div>
                        <div class="stat-value" style="color:var(--emerald)">Level ${state.user.level}</div>
                        <div class="text-muted">${state.user.xp} XP (${xpInfo.current}/100 ke Lv.${state.user.level + 1})</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Progres Silabus</div>
                        <div class="stat-value" style="color:var(--primary)">${completedCount} / ${totalModules}</div>
                        <div class="text-muted">${pct}% Selesai</div>
                    </div>
                </div>
                <div class="progress-track" style="margin-top:0.5rem">
                    <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <h3 style="margin-top:1.25rem">Riwayat Kuis Terbaru</h3>
                <ul>${historyRows}</ul>
            </div>
        `;
    } else {
        userSection = `
            <div class="card hero-banner">
                <span class="tier-badge tier-sky">Platform Belajar Interaktif</span>
                <h1>Kuasai Matematika Keuangan dari Nol hingga Tingkat Quant</h1>
                <p>Pelajari Nilai Waktu Uang, Probabilitas, Statistik Pasar, Teori Portofolio, Deret Waktu, Opsi Derivatif, hingga Kalkulus Stokastik Black-Scholes dan Simulasi Monte Carlo dengan lab visual interaktif.</p>
                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
                    <button class="btn btn-primary" id="hero-register">Daftar Akun Peserta (Gratis)</button>
                    <button class="btn btn-secondary" id="hero-start-1">Mulai Tahap 1 Langsung</button>
                </div>
            </div>
        `;
    }

    mainContent.innerHTML = `
        ${userSection}
        <div class="card">
            <h2>Peta Silabus Lengkap (8 Tahap)</h2>
            <p class="text-muted">Klik salah satu tahap di bawah atau di menu samping untuk mempelajari materi, mencoba simulator interaktif, dan mengerjakan kuis.</p>
            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
                ${SYLLABUS.map(s => {
                    const p = state.progress[s.id];
                    const done = p && p.completed === 1;
                    return `
                        <div class="stat-box" style="cursor:pointer; border-color:${done ? 'rgba(16,185,129,0.5)' : 'var(--border)'}" data-goto="${s.id}">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
                                <span class="tier-badge tier-${s.tierColor}">Tahap ${s.stage} â€¢ ${s.tier}</span>
                                ${done ? '<span style="color:var(--emerald); font-weight:700; font-size:0.8rem">âœ“ Lulus</span>' : ''}
                            </div>
                            <div style="font-weight:700; margin-bottom:0.25rem;">${s.title}</div>
                            <div class="text-muted" style="font-size:0.8rem;">${s.subtitle}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>

        <div class="card">
            <h2>Penyimpanan Persisten SQLite (Client-Side)</h2>
            <p class="text-muted">Seluruh data peserta (email, nama lengkap, tanggal lahir, password terenkripsi SHA-256, level, XP) dan nilai kuis disimpan di database <strong>SQLite (WebAssembly)</strong> yang persisten di browser Anda (IndexedDB).</p>
            <p class="text-muted">Statistik DB saat ini: <strong>${dbStats.usersCount}</strong> peserta, <strong>${dbStats.progressCount}</strong> catatan progres, <strong>${dbStats.historyCount}</strong> riwayat kuis.</p>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:0.75rem;">
                <button class="btn btn-sm btn-secondary" id="btn-export-db">Export Backup (.sqlite)</button>
                <label class="btn btn-sm btn-ghost" style="cursor:pointer;">
                    Import (.sqlite)
                    <input type="file" id="input-import-db" accept=".sqlite,.db" style="display:none;">
                </label>
            </div>
        </div>
    `;

    const heroReg = document.getElementById('hero-register');
    if (heroReg) heroReg.onclick = () => openAuthModal('register');

    const heroStart1 = document.getElementById('hero-start-1');
    if (heroStart1) heroStart1.onclick = () => {
        state.activeView = SYLLABUS[0].id;
        renderAll();
    };

    mainContent.querySelectorAll('[data-goto]').forEach(card => {
        card.onclick = () => {
            state.activeView = card.dataset.goto;
            state.quizSubmitted = false;
            renderAll();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
    });

    document.getElementById('btn-export-db').onclick = () => {
        const blob = exportSqliteFile();
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'quantlab-financial-math.sqlite';
        a.click();
        URL.revokeObjectURL(url);
    };

    document.getElementById('input-import-db').onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const buf = await file.arrayBuffer();
            await importSqliteFile(buf);
            alert('Database SQLite berhasil diimpor!');
            state.user = null;
            state.progress = {};
            localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1');
            renderAll();
        } catch (err) {
            alert('Gagal mengimpor SQLite: ' + err.message);
        }
    };
}

// --- Stage View ---
function renderStage(stage) {
    const prog = state.progress[stage.id];
    const isRead = prog && prog.lesson_read === 1;

    mainContent.innerHTML = `
        <div class="card stage-header-card">
            <div class="stage-header-info">
                <div style="display:flex; align-items:center; flex-wrap:wrap; gap:0.65rem;">
                    <span class="tier-badge tier-${stage.tierColor}">Tahap ${stage.stage} â€¢ ${stage.tier}</span>
                    <span class="text-muted">Estimasi: ${stage.duration}</span>
                </div>
                <h1>${stage.title}</h1>
                <p class="text-muted" style="margin-bottom:0;">${stage.summary}</p>
            </div>
            <div class="stage-cartoon" aria-hidden="true">${getStageCartoon(stage.id)}</div>
        </div>

        <div class="card" id="lesson-body">
            ${stage.sections.map(sec => `
                <section style="margin-bottom:1.5rem;">
                    <h3>${sec.heading}</h3>
                    ${sec.body}
                </section>
            `).join('')}
            <div style="border-top:1px solid var(--border); padding-top:1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
                <span class="text-muted">${isRead ? 'âœ“ Materi sudah ditandai selesai (+25 XP)' : 'Tandai selesai membaca untuk mendapatkan +25 XP'}</span>
                <button class="btn ${isRead ? 'btn-ghost' : 'btn-success'}" id="btn-mark-read" ${isRead ? 'disabled' : ''}>
                    ${isRead ? 'Sudah Dibaca âœ“' : 'Selesai Membaca (+25 XP)'}
                </button>
            </div>
        </div>

        <div class="card">
            <h2>Lab Interaktif: ${stage.labTitle}</h2>
            <p class="text-muted">${stage.labDesc}</p>
            <div id="interactive-lab-container"></div>
        </div>

        <div class="card" id="quiz-card">
            <h2>Kuis Pemahaman â€” Tahap ${stage.stage}</h2>
            <p class="text-muted">Jawab minimal 60% benar untuk lulus tahap ini dan mendapatkan bonus XP ke profil SQLite Anda.</p>
            <form id="quiz-form">
                ${stage.quiz.map((q, qIdx) => `
                    <div class="quiz-question" data-qidx="${qIdx}">
                        <div style="font-weight:600;">${qIdx + 1}. ${q.question}</div>
                        ${q.clue ? `
                            <details class="spoiler spoiler-clue">
                                <summary>Butuh bantuan? Klik untuk lihat Clue</summary>
                                <div class="spoiler-body">${q.clue}</div>
                            </details>
                        ` : ''}
                        <div class="quiz-options">
                            ${q.options.map((opt, oIdx) => `
                                <label class="quiz-option">
                                    <input type="radio" name="q_${qIdx}" value="${oIdx}" required>
                                    <span>${opt}</span>
                                </label>
                            `).join('')}
                        </div>
                        <div class="quiz-explanation" style="display:none;"></div>
                    </div>
                `).join('')}
                <button type="submit" class="btn btn-primary" id="btn-submit-quiz">Periksa Jawaban & Simpan Nilai</button>
            </form>
            <div id="quiz-result" style="margin-top:1rem;"></div>
        </div>
    `;

    // Render KaTeX formulas
    renderMath(document.getElementById('lesson-body'));
    renderMath(document.getElementById('quiz-card'));

    // Render Canvas Lab
    renderLab(stage.labId, document.getElementById('interactive-lab-container'));

    // Mark lesson read
    document.getElementById('btn-mark-read').onclick = async () => {
        if (!state.user) {
            openAuthModal('register');
            return;
        }
        const res = await markLessonRead(state.user.id, stage.id);
        state.user = res.user;
        state.progress = getUserProgress(state.user.id);
        renderAll();
    };

    // Quiz submission
    document.getElementById('quiz-form').onsubmit = async (e) => {
        e.preventDefault();
        let score = 0;
        const formData = new FormData(e.target);

        stage.quiz.forEach((q, qIdx) => {
            const chosen = Number(formData.get(`q_${qIdx}`));
            const qBox = document.querySelector(`.quiz-question[data-qidx="${qIdx}"]`);
            const options = qBox.querySelectorAll('.quiz-option');
            const expBox = qBox.querySelector('.quiz-explanation');

            options.forEach((optEl, oIdx) => {
                optEl.classList.remove('correct', 'wrong');
                if (oIdx === q.correctIndex) optEl.classList.add('correct');
                else if (oIdx === chosen && chosen !== q.correctIndex) optEl.classList.add('wrong');
            });

            if (chosen === q.correctIndex) score++;
            expBox.style.display = 'block';
            expBox.innerHTML = `<strong>Penjelasan:</strong> ${q.explanation}`;
        });

        const resultEl = document.getElementById('quiz-result');
        const total = stage.quiz.length;

        if (state.user) {
            const res = await recordQuizAttempt(state.user.id, stage.id, score, total);
            state.user = res.user;
            state.progress = getUserProgress(state.user.id);
            renderTopbar();
            renderSidebar();

            resultEl.innerHTML = `
                <div class="callout callout-info">
                    <strong>Hasil Kuis: ${score} / ${total} Benar</strong> (${Math.round((score / total) * 100)}%) â€”
                    ${res.passed ? '<span style="color:var(--emerald)">LULUS!</span>' : '<span style="color:var(--amber)">Belum Lulus (minimal 60%). Coba lagi!</span>'}
                    <br>Anda mendapatkan <strong>+${res.xpEarned} XP</strong>! (Total: ${state.user.xp} XP â€¢ Level ${state.user.level})
                </div>
            `;
        } else {
            resultEl.innerHTML = `
                <div class="callout callout-info">
                    <strong>Hasil Kuis: ${score} / ${total} Benar</strong>.
                    <br>Silakan <a href="#" id="quiz-login-prompt" style="color:var(--primary)">Daftar / Masuk</a> agar nilai, Level, dan XP Anda tersimpan di SQLite!
                </div>
            `;
            document.getElementById('quiz-login-prompt').onclick = (ev) => {
                ev.preventDefault();
                openAuthModal('register');
            };
        }
    };
}

// --- Auth Modal ---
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

    formRegister.onsubmit = async (e) => {
        e.preventDefault();
        authError.style.display = 'none';
        try {
            const user = await registerUser({
                email: document.getElementById('reg-email').value,
                fullName: document.getElementById('reg-name').value,
                birthDate: document.getElementById('reg-dob').value,
                password: document.getElementById('reg-pass').value
            });
            state.user = user;
            state.progress = getUserProgress(user.id);
            localStorage.setItem(SESSION_KEY, String(user.id));
            authModal.classList.remove('open');
            formRegister.reset();
            renderAll();
        } catch (err) {
            authError.textContent = err.message;
            authError.style.display = 'block';
        }
    };

    formLogin.onsubmit = async (e) => {
        e.preventDefault();
        authError.style.display = 'none';
        try {
            const user = await loginUser({
                email: document.getElementById('login-email').value,
                password: document.getElementById('login-pass').value
            });
            state.user = user;
            state.progress = getUserProgress(user.id);
            localStorage.setItem(SESSION_KEY, String(user.id));
            authModal.classList.remove('open');
            formLogin.reset();
            renderAll();
        } catch (err) {
            authError.textContent = err.message;
            authError.style.display = 'block';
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

