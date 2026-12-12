import {
    initDatabase,
    getAllUsersAdmin,
    exportSqliteFile
} from './db.js?v=5';
import { getHeaderCartoon } from './illustrations.js?v=6';

const ADMIN_PASS = 'wwwwwwww';
const SESSION_ADMIN_KEY = 'mathbachelor_admin_unlocked';

const gateEl = document.getElementById('admin-gate');
const panelEl = document.getElementById('admin-panel');
const actionsEl = document.getElementById('admin-topbar-actions');
const gateForm = document.getElementById('gate-form');
const gateError = document.getElementById('gate-error');
const passInput = document.getElementById('admin-pass');
const searchInput = document.getElementById('admin-search');
const tbody = document.getElementById('admin-tbody');
const summaryEl = document.getElementById('admin-summary');

let allUsers = [];

document.getElementById('admin-cartoon').innerHTML = getHeaderCartoon();

async function unlockAndLoad() {
    gateEl.style.display = 'none';
    panelEl.style.display = 'block';
    actionsEl.style.display = 'flex';
    sessionStorage.setItem(SESSION_ADMIN_KEY, '1');

    try {
        await initDatabase();
        allUsers = getAllUsersAdmin();
        renderTable();
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="8" style="color:#e11d48;">Gagal memuat database: ${escapeHtml(err.message)}</td></tr>`;
    }
}

function renderTable() {
    const q = (searchInput.value || '').trim().toLowerCase();
    const filtered = allUsers.filter(u =>
        u.full_name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
    );

    const totalUsers = allUsers.length;
    const totalXp = allUsers.reduce((acc, u) => acc + (Number(u.xp) || 0), 0);
    const avgXp = totalUsers ? Math.round(totalXp / totalUsers) : 0;
    const totalCompleted = allUsers.reduce((acc, u) => acc + (Number(u.completed_modules) || 0), 0);

    summaryEl.innerHTML = `
        <div class="stat-box">
            <div class="stat-label">Total Peserta</div>
            <div class="stat-value">${totalUsers}</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Rata-rata XP</div>
            <div class="stat-value" style="color:var(--emerald);">${avgXp} XP</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Total Modul Lulus</div>
            <div class="stat-value" style="color:var(--primary);">${totalCompleted}</div>
        </div>
    `;

    if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-muted" style="text-align:center; padding:1.5rem;">Belum ada data peserta yang cocok.</td></tr>`;
        return;
    }

    tbody.innerHTML = filtered.map(u => `
        <tr>
            <td>${u.id}</td>
            <td><strong>${escapeHtml(u.full_name)}</strong></td>
            <td>${escapeHtml(u.email)}</td>
            <td>${escapeHtml(u.birth_date)}</td>
            <td><span class="xp-chip">Lv.${u.level}</span></td>
            <td><strong>${u.xp}</strong> XP</td>
            <td>${u.completed_modules} / 8</td>
            <td class="text-muted">${escapeHtml(u.created_at || '-')}</td>
        </tr>
    `).join('');
}

gateForm.onsubmit = (e) => {
    e.preventDefault();
    gateError.style.display = 'none';
    if (passInput.value === ADMIN_PASS) {
        passInput.value = '';
        unlockAndLoad();
    } else {
        gateError.textContent = 'Password salah!';
        gateError.style.display = 'block';
    }
};

searchInput.addEventListener('input', renderTable);

document.getElementById('btn-refresh-admin').onclick = () => {
    allUsers = getAllUsersAdmin();
    renderTable();
};

document.getElementById('btn-export-admin').onclick = () => {
    const blob = exportSqliteFile();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quantlab-admin-backup.sqlite';
    a.click();
    URL.revokeObjectURL(url);
};

document.getElementById('btn-lock-admin').onclick = () => {
    sessionStorage.removeItem(SESSION_ADMIN_KEY);
    panelEl.style.display = 'none';
    actionsEl.style.display = 'none';
    gateEl.style.display = 'block';
};

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

if (sessionStorage.getItem(SESSION_ADMIN_KEY) === '1') {
    unlockAndLoad();
}

