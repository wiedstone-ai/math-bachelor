import {
    initDatabase, getUserById, changeUserPassword,
    getUserSettings, saveUserSettings
} from './db.js?v=1';

const SESSION_KEY = 'mathbachelor_current_user_id';
// Setelah deploy Cloudflare Worker (`worker/`), isi URL worker Anda di sini, misal:
// const DEFAULT_WORKER_URL = 'https://math-bachelor-reminder.<subdomain>.workers.dev';
const DEFAULT_WORKER_URL = 'https://math-bachelor-reminder.wiedstone.workers.dev';
const WORKER_URL_KEY = 'mathbachelor_worker_url';

const container = document.getElementById('settings-content');

function getWorkerUrl() {
    return (localStorage.getItem(WORKER_URL_KEY) || DEFAULT_WORKER_URL).trim().replace(/\/+$/, '');
}

async function boot() {
    try {
        await initDatabase();
        const savedUserId = localStorage.getItem(SESSION_KEY);
        if (!savedUserId) {
            renderGuest();
            return;
        }
        const user = getUserById(Number(savedUserId));
        if (!user) {
            localStorage.removeItem(SESSION_KEY);
            renderGuest();
            return;
        }
        renderSettings(user, getUserSettings(user.id));
    } catch (err) {
        container.innerHTML = `<div class="card"><div class="alert-error">${err.message}</div></div>`;
    }
}

function renderGuest() {
    container.innerHTML = `
        <div class="card">
            <h2>Masuk Terlebih Dahulu</h2>
            <p class="text-muted">Anda perlu masuk (login) ke akun peserta untuk mengubah password atau mengatur pengingat belajar harian.</p>
            <a href="index.html" class="btn btn-primary" style="text-decoration:none; display:inline-block; margin-top:0.5rem;">Kembali ke Portal untuk Masuk</a>
        </div>
    `;
}

function renderSettings(user, settings) {
    const hoursOptions = Array.from({ length: 18 }, (_, i) => i + 5).map(h => {
        const label = `${String(h).padStart(2, '0')}:00 WIB`;
        return `<option value="${h}" ${Number(settings.reminder_hour) === h ? 'selected' : ''}>${label}</option>`;
    }).join('');

    const workerUrl = getWorkerUrl();

    container.innerHTML = `
        <div class="card">
            <h2 style="margin-top:0;">Profil Peserta</h2>
            <p style="margin:0;"><strong>${escapeHtml(user.full_name)}</strong> (${escapeHtml(user.email)}) — Level ${user.level} • ${user.xp} XP</p>
        </div>

        <div class="card">
            <h2 style="margin-top:0;">1. Ubah Password</h2>
            <form id="form-password">
                <div class="form-group">
                    <label for="old-pass">Password Lama</label>
                    <input type="password" id="old-pass" required>
                </div>
                <div class="form-group">
                    <label for="new-pass">Password Baru (min. 4 karakter)</label>
                    <input type="password" id="new-pass" minlength="4" required>
                </div>
                <div class="form-group">
                    <label for="confirm-pass">Konfirmasi Password Baru</label>
                    <input type="password" id="confirm-pass" minlength="4" required>
                </div>
                <button type="submit" class="btn btn-primary">Simpan Password Baru</button>
            </form>
            <div id="pass-msg"></div>
        </div>

        <div class="card">
            <h2 style="margin-top:0;">2. Pengingat Belajar Harian (Telegram / Discord)</h2>
            <p class="text-muted">Dapatkan pengingat otomatis setiap hari pada jam yang Anda pilih agar progres belajar tetap konsisten.</p>
            <form id="form-reminder">
                <label class="switch-row">
                    <input type="checkbox" id="rem-enabled" ${settings.reminder_enabled ? 'checked' : ''}>
                    <span>Aktifkan pengingat belajar harian</span>
                </label>

                <div class="form-group">
                    <label for="rem-hour">Jam Pengingat (WIB)</label>
                    <select id="rem-hour">${hoursOptions}</select>
                </div>

                <div class="form-group">
                    <label for="rem-channel">Kanal Notifikasi</label>
                    <select id="rem-channel">
                        <option value="telegram" ${settings.reminder_channel === 'telegram' ? 'selected' : ''}>Telegram (@bachelor_of_math_bot)</option>
                        <option value="discord" ${settings.reminder_channel === 'discord' ? 'selected' : ''}>Discord (Webhook / Bot DM)</option>
                    </select>
                </div>

                <div class="channel-box" id="box-telegram">
                    <div style="font-weight:700; margin-bottom:0.4rem;">Cara Hubungkan Telegram:</div>
                    <ol style="margin:0 0 0.75rem 1.2rem; font-size:0.9rem; color:var(--text-muted);">
                        <li>Buka bot <a href="https://t.me/bachelor_of_math_bot" target="_blank" rel="noopener">@bachelor_of_math_bot</a> lalu klik <strong>Start</strong> (<code>/start</code>).</li>
                        <li>Bot akan membalas dengan <strong>Chat ID</strong> Anda (atau cek lewat <code>@userinfobot</code>), lalu tempel angkanya di bawah ini.</li>
                    </ol>
                    <div class="form-group" style="margin-bottom:0;">
                        <label for="tg-target">Telegram Chat ID</label>
                        <input type="text" id="tg-target" placeholder="Contoh: 123456789" value="${settings.reminder_channel === 'telegram' ? escapeHtml(settings.reminder_target) : ''}">
                    </div>
                </div>

                <div class="channel-box" id="box-discord" style="display:none;">
                    <div class="form-group">
                        <label for="dc-mode">Metode Pengiriman Discord</label>
                        <select id="dc-mode">
                            <option value="webhook" ${settings.discord_mode === 'webhook' ? 'selected' : ''}>Discord Webhook URL (Channel Pribadi)</option>
                            <option value="dm" ${settings.discord_mode === 'dm' ? 'selected' : ''}>Discord Bot DM (User ID — wajib join server bot)</option>
                        </select>
                    </div>
                    <div class="form-group" style="margin-bottom:0;">
                        <label for="dc-target" id="dc-target-label">Discord Webhook URL / User ID</label>
                        <input type="text" id="dc-target" placeholder="https://discord.com/api/webhooks/..." value="${settings.reminder_channel === 'discord' ? escapeHtml(settings.reminder_target) : ''}">
                    </div>
                </div>

                <div class="form-group" style="margin-top:0.85rem;">
                    <label for="worker-url">URL Cloudflare Worker Pengirim (opsional, untuk sinkronisasi otomatis)</label>
                    <input type="url" id="worker-url" placeholder="https://math-bachelor-reminder.akun.workers.dev" value="${escapeHtml(workerUrl)}">
                </div>

                <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
                    <button type="submit" class="btn btn-primary">Simpan Pengaturan Reminder</button>
                    <button type="button" class="btn btn-secondary" id="btn-test-reminder">Kirim Notifikasi Uji Coba</button>
                </div>
            </form>
            <div id="rem-msg"></div>
        </div>
    `;

    const channelSel = document.getElementById('rem-channel');
    const dcModeSel = document.getElementById('dc-mode');
    const boxTg = document.getElementById('box-telegram');
    const boxDc = document.getElementById('box-discord');
    const dcTargetInput = document.getElementById('dc-target');
    const dcTargetLabel = document.getElementById('dc-target-label');

    function syncChannelUI() {
        const ch = channelSel.value;
        boxTg.style.display = ch === 'telegram' ? 'block' : 'none';
        boxDc.style.display = ch === 'discord' ? 'block' : 'none';
        if (dcModeSel.value === 'webhook') {
            dcTargetLabel.textContent = 'Discord Webhook URL';
            dcTargetInput.placeholder = 'https://discord.com/api/webhooks/...';
        } else {
            dcTargetLabel.textContent = 'Discord User ID (17-19 digit angka)';
            dcTargetInput.placeholder = 'Contoh: 987654321012345678';
        }
    }
    channelSel.onchange = syncChannelUI;
    dcModeSel.onchange = syncChannelUI;
    syncChannelUI();

    document.getElementById('form-password').onsubmit = async (e) => {
        e.preventDefault();
        const msgEl = document.getElementById('pass-msg');
        msgEl.innerHTML = '';
        const oldP = document.getElementById('old-pass').value;
        const newP = document.getElementById('new-pass').value;
        const confP = document.getElementById('confirm-pass').value;
        if (newP !== confP) {
            msgEl.innerHTML = `<div class="alert-error">Konfirmasi password baru tidak cocok.</div>`;
            return;
        }
        try {
            await changeUserPassword(user.id, oldP, newP);
            e.target.reset();
            msgEl.innerHTML = `<div class="alert-success">Password berhasil diperbarui!</div>`;
        } catch (err) {
            msgEl.innerHTML = `<div class="alert-error">${err.message}</div>`;
        }
    };

    function collectReminderPayload() {
        const channel = channelSel.value;
        const target = channel === 'telegram'
            ? document.getElementById('tg-target').value.trim()
            : dcTargetInput.value.trim();
        return {
            email: user.email,
            full_name: user.full_name,
            enabled: document.getElementById('rem-enabled').checked,
            hour: Number(document.getElementById('rem-hour').value),
            channel,
            discordMode: dcModeSel.value,
            target
        };
    }

    document.getElementById('form-reminder').onsubmit = async (e) => {
        e.preventDefault();
        const msgEl = document.getElementById('rem-msg');
        msgEl.innerHTML = '';
        const payload = collectReminderPayload();
        if (payload.enabled && !payload.target) {
            msgEl.innerHTML = `<div class="alert-error">Isi Chat ID Telegram atau target Discord terlebih dahulu.</div>`;
            return;
        }
        const customWorker = document.getElementById('worker-url').value.trim().replace(/\/+$/, '');
        if (customWorker) localStorage.setItem(WORKER_URL_KEY, customWorker);
        else localStorage.removeItem(WORKER_URL_KEY);

        await saveUserSettings(user.id, payload);

        const activeWorker = customWorker || DEFAULT_WORKER_URL;
        if (!activeWorker) {
            msgEl.innerHTML = `<div class="alert-success">Pengaturan tersimpan di SQLite lokal. Untuk pengingat otomatis harian saat browser ditutup, isi URL Cloudflare Worker Anda.</div>`;
            return;
        }

        try {
            const res = await fetch(`${activeWorker}/api/reminders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Gagal menyinkronkan ke server reminder.');
            msgEl.innerHTML = `<div class="alert-success">Pengaturan tersimpan &amp; disinkronkan ke Cloudflare Worker!</div>`;
        } catch (err) {
            msgEl.innerHTML = `<div class="alert-error">Tersimpan lokal, tetapi gagal sinkron ke Worker: ${err.message}</div>`;
        }
    };

    document.getElementById('btn-test-reminder').onclick = async () => {
        const msgEl = document.getElementById('rem-msg');
        msgEl.innerHTML = '';
        const payload = collectReminderPayload();
        const activeWorker = document.getElementById('worker-url').value.trim().replace(/\/+$/, '') || DEFAULT_WORKER_URL;
        if (!activeWorker) {
            msgEl.innerHTML = `<div class="alert-error">Masukkan URL Cloudflare Worker terlebih dahulu untuk mengirim pesan uji coba.</div>`;
            return;
        }
        if (!payload.target) {
            msgEl.innerHTML = `<div class="alert-error">Isi Chat ID Telegram atau target Discord terlebih dahulu.</div>`;
            return;
        }
        try {
            const res = await fetch(`${activeWorker}/api/test-reminder`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Gagal mengirim pesan uji coba.');
            msgEl.innerHTML = `<div class="alert-success">Pesan uji coba berhasil dikirim ke ${payload.channel.toUpperCase()}!</div>`;
        } catch (err) {
            msgEl.innerHTML = `<div class="alert-error">Gagal uji coba: ${err.message}</div>`;
        }
    };
}

function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

boot();
