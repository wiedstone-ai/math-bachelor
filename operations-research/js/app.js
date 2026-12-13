import {
    initDatabase, registerUser, loginUser, getUserById, getUserProgress,
    getQuizHistory, markLessonRead, recordQuizAttempt, xpProgressInLevel,
    exportSqliteFile, importSqliteFile, getDatabaseStats
} from './db.js?v=1';
import { SYLLABUS } from './syllabus.js?v=1';
import { renderLab } from './interactive.js?v=1';
import { getHeaderCartoon, getStageCartoon } from './illustrations.js?v=1';

const SESSION_KEY = 'mathbachelor_current_user_id';
const state = { user: null, progress: {}, activeView: 'dashboard' };

const mainContent = document.getElementById('main-content');
const syllabusNav = document.getElementById('syllabus-nav');
const topbarRight = document.getElementById('topbar-right');
const authModal = document.getElementById('auth-modal');
const authError = document.getElementById('auth-error');
const headerCartoon = document.getElementById('header-cartoon');

function renderMath(el) {
    if (typeof window.renderMathInElement === 'function') {
        window.renderMathInElement(el, {
            delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
            throwOnError: false
        });
    }
}

async function boot() {
    if (headerCartoon) headerCartoon.innerHTML = getHeaderCartoon();
    try {
        await initDatabase();
        const savedUserId = localStorage.getItem(SESSION_KEY);
        if (savedUserId) {
            state.user = getUserById(Number(savedUserId));
            if (state.user) state.progress = getUserProgress(state.user.id);
            else localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1');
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
    if (state.activeView === 'dashboard') renderDashboard();
    else {
        const stage = SYLLABUS.find(s => s.id === state.activeView);
        if (stage) renderStage(stage);
    }
}

function renderTopbar() {
    if (state.user) {
        topbarRight.innerHTML = `
            <div class="user-pill">
                <span><strong>${escapeHtml(state.user.full_name)}</strong></span>
                <span class="xp-chip">Lv.${state.user.level} â€¢ ${state.user.xp} XP</span>
            </div>
            <a href="../index.html" class="btn btn-sm btn-ghost" style="text-decoration:none;">â† Portal</a>
            <button class="btn btn-sm btn-secondary" id="btn-dashboard">Dashboard</button>
            <button class="btn btn-sm btn-ghost" id="btn-logout">Keluar</button>
        `;
        document.getElementById('btn-dashboard').onclick = () => { state.activeView = 'dashboard'; renderAll(); };
        document.getElementById('btn-logout').onclick = () => { state.user = null; state.progress = {}; localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1'); renderAll(); };
    } else {
        topbarRight.innerHTML = `
            <a href="../index.html" class="btn btn-sm btn-ghost" style="text-decoration:none;">â† Portal</a>
            <button class="btn btn-sm btn-secondary" id="btn-dashboard">Dashboard</button>
            <button class="btn btn-sm btn-primary" id="btn-open-auth">Daftar / Masuk</button>
        `;
        document.getElementById('btn-dashboard').onclick = () => { state.activeView = 'dashboard'; renderAll(); };
        document.getElementById('btn-open-auth').onclick = () => openAuthModal('register');
    }
}

function renderSidebar() {
    syllabusNav.innerHTML = SYLLABUS.map(item => {
        const prog = state.progress[item.id];
        const isCompleted = prog && prog.completed === 1;
        const isActive = state.activeView === item.id;
        return `
            <button class="nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}" data-id="${item.id}">
                <span class="nav-num">${isCompleted ? 'âœ“' : item.stage}</span>
                <div><div class="nav-meta">${item.title}</div><div class="nav-tier">${item.tier} â€¢ ${item.duration}</div></div>
            </button>
        `;
    }).join('');
    syllabusNav.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => { state.activeView = btn.dataset.id; renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
}

function renderDashboard() {
    const completedCount = Object.values(state.progress).filter(p => p.completed === 1).length;
    const totalModules = SYLLABUS.length;
    const pct = Math.round((completedCount / totalModules) * 100);
    const dbStats = getDatabaseStats();

    let userSection = state.user ? (() => {
        const xpInfo = xpProgressInLevel(state.user.xp);
        const history = getQuizHistory(state.user.id, 8);
        const historyRows = history.length ? history.map(h => {
            const mod = SYLLABUS.find(s => s.id === h.module_id);
            return `<li><strong>${mod ? mod.title : h.module_id}</strong> â€” Skor: ${h.score}/${h.total_questions} (+${h.xp_earned} XP)</li>`;
        }).join('') : '<li class="text-muted">Belum ada riwayat kuis.</li>';
        return `
            <div class="card">
                <h2>Profil Peserta &amp; Perkembangan</h2>
                <div class="stats-grid">
                    <div class="stat-box"><div class="stat-label">Nama</div><div class="stat-value" style="font-size:1.05rem">${escapeHtml(state.user.full_name)}</div></div>
                    <div class="stat-box"><div class="stat-label">Level &amp; XP</div><div class="stat-value" style="color:var(--emerald)">Lv.${state.user.level} â€¢ ${state.user.xp} XP</div></div>
                    <div class="stat-box"><div class="stat-label">Progres Modul</div><div class="stat-value" style="color:var(--primary)">${completedCount} / ${totalModules}</div></div>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                <h3 style="margin-top:1.25rem">Riwayat Kuis Terbaru</h3><ul>${historyRows}</ul>
            </div>
        `;
    })() : `
        <div class="card hero-banner">
            <span class="tier-badge tier-sky">Riset Operasi: Program Linear, Antrian, &amp; Keputusan</span>
            <h1>Kuasai Program Linear, Simpleks, Jalur Kritis CPM, Teori Antrian, &amp; Teori Keputusan</h1>
            <p>Pelajari Logika Proposisional, Teori Himpunan &amp; Fungsi, Teknik Pembuktian &amp; Induksi, Teori Bilangan Modulo, Relasi Rekurensi, hingga Teori Graf secara visual dan interaktif.</p>
            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
                <button class="btn btn-primary" id="hero-register">Daftar / Masuk Akun</button>
                <button class="btn btn-secondary" id="hero-start-1">Mulai Tahap 1 Langsung</button>
            </div>
        </div>
    `;

    mainContent.innerHTML = `
        ${userSection}
        <div class="card">
            <h2>Peta Silabus (6 Tahap)</h2>
            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
                ${SYLLABUS.map(s => {
                    const done = state.progress[s.id]?.completed === 1;
                    return `
                        <div class="stat-box" style="cursor:pointer;" data-goto="${s.id}">
                            <span class="tier-badge tier-${s.tierColor}">Tahap ${s.stage} â€¢ ${s.tier}</span>
                            ${done ? ' <strong style="color:var(--emerald)">âœ“</strong>' : ''}
                            <div style="font-weight:700; margin:0.35rem 0 0.2rem;">${s.title}</div>
                            <div class="text-muted" style="font-size:0.8rem;">${s.subtitle}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
        <div class="card">
            <h2>Backup Data Belajar</h2>
            <p class="text-muted">Ekspor atau impor database terpadu (${dbStats.usersCount} peserta terdaftar).</p>
            <button class="btn btn-sm btn-secondary" id="btn-export-db">Export Backup (.sqlite)</button>
            <label class="btn btn-sm btn-ghost" style="cursor:pointer; margin-left:0.5rem;">Import (.sqlite)<input type="file" id="input-import-db" accept=".sqlite,.db" style="display:none;"></label>
        </div>
    `;

    const heroReg = document.getElementById('hero-register');
    if (heroReg) heroReg.onclick = () => openAuthModal('register');
    const heroStart1 = document.getElementById('hero-start-1');
    if (heroStart1) heroStart1.onclick = () => { state.activeView = SYLLABUS[0].id; renderAll(); };
    mainContent.querySelectorAll('[data-goto]').forEach(c => c.onclick = () => { state.activeView = c.dataset.goto; renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.getElementById('btn-export-db').onclick = () => {
        const blob = exportSqliteFile(); if (!blob) return;
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'math-bachelor.sqlite'; a.click();
    };
    document.getElementById('input-import-db').onchange = async (e) => {
        if (!e.target.files[0]) return;
        await importSqliteFile(await e.target.files[0].arrayBuffer());
        state.user = null; state.progress = {}; localStorage.removeItem(SESSION_KEY); localStorage.removeItem('mathbachelor_gs_cache_v1'); renderAll();
    };
}

function renderStage(stage) {
    const isRead = state.progress[stage.id]?.lesson_read === 1;
    mainContent.innerHTML = `
        <div class="card stage-header-card">
            <div class="stage-header-info">
                <span class="tier-badge tier-${stage.tierColor}">Tahap ${stage.stage} â€¢ ${stage.tier}</span>
                <h1>${stage.title}</h1>
                <p class="text-muted" style="margin-bottom:0;">${stage.summary}</p>
            </div>
            <div class="stage-cartoon" aria-hidden="true">${getStageCartoon(stage.id)}</div>
        </div>
        <div class="card" id="lesson-body">
            ${stage.sections.map(sec => `<section style="margin-bottom:1.5rem;"><h3>${sec.heading}</h3>${sec.body}</section>`).join('')}
            <div style="border-top:1px solid var(--border); padding-top:1rem; display:flex; justify-content:space-between; align-items:center;">
                <span class="text-muted">${isRead ? 'âœ“ Materi selesai dibaca (+25 XP)' : 'Tandai selesai membaca (+25 XP)'}</span>
                <button class="btn ${isRead ? 'btn-ghost' : 'btn-success'}" id="btn-mark-read" ${isRead ? 'disabled' : ''}>${isRead ? 'Sudah Dibaca âœ“' : 'Selesai Membaca (+25 XP)'}</button>
            </div>
        </div>
        <div class="card"><h2>Lab Interaktif: ${stage.labTitle}</h2><p class="text-muted">${stage.labDesc}</p><div id="interactive-lab-container"></div></div>
        <div class="card" id="quiz-card">
            <h2>Kuis Pemahaman â€” Tahap ${stage.stage}</h2>
            <form id="quiz-form">
                ${stage.quiz.map((q, qIdx) => `
                    <div class="quiz-question" data-qidx="${qIdx}">
                        <div style="font-weight:600;">${qIdx + 1}. ${q.question}</div>
                        ${q.clue ? `<details class="spoiler spoiler-clue"><summary>Butuh bantuan? Klik untuk lihat Clue</summary><div class="spoiler-body">${q.clue}</div></details>` : ''}
                        <div class="quiz-options">${q.options.map((opt, oIdx) => `<label class="quiz-option"><input type="radio" name="q_${qIdx}" value="${oIdx}" required><span>${opt}</span></label>`).join('')}</div>
                        <div class="quiz-explanation" style="display:none;"></div>
                    </div>
                `).join('')}
                <button type="submit" class="btn btn-primary">Periksa Jawaban &amp; Simpan Nilai</button>
            </form>
            <div id="quiz-result" style="margin-top:1rem;"></div>
        </div>
    `;
    renderMath(document.getElementById('lesson-body'));
    renderMath(document.getElementById('quiz-card'));
    renderLab(stage.labId, document.getElementById('interactive-lab-container'));

    document.getElementById('btn-mark-read').onclick = async () => {
        if (!state.user) return openAuthModal('register');
        const res = await markLessonRead(state.user.id, stage.id);
        state.user = res.user; state.progress = getUserProgress(state.user.id); renderAll();
    };
    document.getElementById('quiz-form').onsubmit = async (e) => {
        e.preventDefault();
        let score = 0; const fd = new FormData(e.target);
        stage.quiz.forEach((q, qIdx) => {
            const chosen = Number(fd.get(`q_${qIdx}`));
            const qBox = document.querySelector(`.quiz-question[data-qidx="${qIdx}"]`);
            qBox.querySelectorAll('.quiz-option').forEach((el, oIdx) => {
                el.classList.remove('correct', 'wrong');
                if (oIdx === q.correctIndex) el.classList.add('correct');
                else if (oIdx === chosen && chosen !== q.correctIndex) el.classList.add('wrong');
            });
            if (chosen === q.correctIndex) score++;
            const exp = qBox.querySelector('.quiz-explanation');
            exp.style.display = 'block'; exp.innerHTML = `<strong>Penjelasan:</strong> ${q.explanation}`;
        });
        const resEl = document.getElementById('quiz-result');
        if (state.user) {
            const res = await recordQuizAttempt(state.user.id, stage.id, score, stage.quiz.length);
            state.user = res.user; state.progress = getUserProgress(state.user.id);
            renderTopbar(); renderSidebar();
            resEl.innerHTML = `<div class="callout callout-info"><strong>Skor: ${score}/${stage.quiz.length}</strong> â€” +${res.xpEarned} XP!</div>`;
        } else {
            resEl.innerHTML = `<div class="callout callout-info"><strong>Skor: ${score}/${stage.quiz.length}</strong>. Daftar/Masuk untuk menyimpan XP!</div>`;
        }
    };
}

function setupAuthModal() {
    document.getElementById('tab-login').onclick = () => switchAuthTab('login');
    document.getElementById('tab-register').onclick = () => switchAuthTab('register');
    document.getElementById('btn-close-auth').onclick = () => authModal.classList.remove('open');
    document.getElementById('form-register').onsubmit = async (e) => {
        e.preventDefault(); authError.style.display = 'none';
        try {
            const u = await registerUser({ email: document.getElementById('reg-email').value, fullName: document.getElementById('reg-name').value, birthDate: document.getElementById('reg-dob').value, password: document.getElementById('reg-pass').value });
            state.user = u; state.progress = getUserProgress(u.id); localStorage.setItem(SESSION_KEY, String(u.id)); authModal.classList.remove('open'); renderAll();
        } catch (err) { authError.textContent = err.message; authError.style.display = 'block'; }
    };
    document.getElementById('form-login').onsubmit = async (e) => {
        e.preventDefault(); authError.style.display = 'none';
        try {
            const u = await loginUser({ email: document.getElementById('login-email').value, password: document.getElementById('login-pass').value });
            state.user = u; state.progress = getUserProgress(u.id); localStorage.setItem(SESSION_KEY, String(u.id)); authModal.classList.remove('open'); renderAll();
        } catch (err) { authError.textContent = err.message; authError.style.display = 'block'; }
    };
}

function switchAuthTab(mode) {
    authError.style.display = 'none';
    document.getElementById('tab-login').classList.toggle('active', mode === 'login');
    document.getElementById('tab-register').classList.toggle('active', mode !== 'login');
    document.getElementById('form-login').style.display = mode === 'login' ? 'block' : 'none';
    document.getElementById('form-register').style.display = mode === 'login' ? 'none' : 'block';
}
function openAuthModal(mode = 'register') { switchAuthTab(mode); authModal.classList.add('open'); }
function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
boot();

