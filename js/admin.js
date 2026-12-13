import { verifyAdminAndLoadUsers, getGasUrl, setGasUrl } from './db.js?v=3';

const SESSION_ADMIN_PASS_KEY = 'mathbachelor_admin_pass';

const gateEl = document.getElementById('admin-gate');
const panelEl = document.getElementById('admin-panel');
const actionsEl = document.getElementById('admin-topbar-actions');
const gateForm = document.getElementById('gate-form');
const gateError = document.getElementById('gate-error');
const passInput = document.getElementById('admin-pass');
const searchInput = document.getElementById('admin-search');
const tbody = document.getElementById('admin-tbody');
const summaryEl = document.getElementById('admin-summary');
const gateGasInput = document.getElementById('gate-gas-url');
const adminGasInput = document.getElementById('admin-gas-url');
const gasUrlMsg = document.getElementById('gas-url-msg');

function syncGasInputs() {
    const url = getGasUrl();
    if (gateGasInput) gateGasInput.value = url;
    if (adminGasInput) adminGasInput.value = url;
}
syncGasInputs();

document.getElementById('btn-save-gate-gas')?.addEventListener('click', () => {
    const val = (gateGasInput?.value || '').trim();
    if (!val) return;
    setGasUrl(val);
    syncGasInputs();
    gateError.style.display = 'none';
});

document.getElementById('btn-save-admin-gas')?.addEventListener('click', () => {
    const val = (adminGasInput?.value || '').trim();
    if (!val) {
        gasUrlMsg.style.color = '#e11d48';
        gasUrlMsg.textContent = 'URL GAS tidak boleh kosong.';
        return;
    }
    setGasUrl(val);
    syncGasInputs();
    gasUrlMsg.style.color = '#059669';
    gasUrlMsg.textContent = 'URL GAS berhasil disimpan di browser ini.';
});

document.getElementById('btn-reset-admin-gas')?.addEventListener('click', () => {
    setGasUrl('');
    syncGasInputs();
    gasUrlMsg.style.color = '#059669';
    gasUrlMsg.textContent = 'URL GAS dikembalikan ke default sistem.';
});

let allUsers = [];
let currentAdminPass = '';

async function unlockAndLoad(password) {
    gateError.style.display = 'none';
    const users = await verifyAdminAndLoadUsers(password);
    currentAdminPass = password;
    sessionStorage.setItem(SESSION_ADMIN_PASS_KEY, password);

    gateEl.style.display = 'none';
    panelEl.style.display = 'block';
    actionsEl.style.display = 'flex';
    allUsers = users;
    renderTable();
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
            <td>${u.completed_modules} / 110</td>
            <td class="text-muted">${escapeHtml(u.created_at || '-')}</td>
        </tr>
    `).join('');
}

gateForm.onsubmit = async (e) => {
    e.preventDefault();
    gateError.style.display = 'none';
    const pwd = passInput.value;
    try {
        await unlockAndLoad(pwd);
        passInput.value = '';
    } catch (err) {
        gateError.textContent = err.message || 'Password salah!';
        gateError.style.display = 'block';
    }
};

searchInput.addEventListener('input', renderTable);

document.getElementById('btn-refresh-admin').onclick = async () => {
    if (!currentAdminPass) return;
    try {
        allUsers = await verifyAdminAndLoadUsers(currentAdminPass);
        renderTable();
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="8" style="color:#e11d48;">Gagal memuat ulang: ${escapeHtml(err.message)}</td></tr>`;
    }
};

document.getElementById('btn-export-admin').onclick = () => {
    const blob = new Blob([JSON.stringify(allUsers, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'math-bachelor-admin-backup.json';
    a.click();
    URL.revokeObjectURL(url);
};

document.getElementById('btn-lock-admin').onclick = () => {
    sessionStorage.removeItem(SESSION_ADMIN_PASS_KEY);
    currentAdminPass = '';
    allUsers = [];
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

const savedPass = sessionStorage.getItem(SESSION_ADMIN_PASS_KEY);
if (savedPass) {
    unlockAndLoad(savedPass).catch(() => {
        sessionStorage.removeItem(SESSION_ADMIN_PASS_KEY);
    });
}
