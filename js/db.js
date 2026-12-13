/**
 * db.js — Unified Google Sheet (via Google Apps Script) + localStorage Cache Engine
 * Menggantikan sql.js WASM agar performa jauh lebih cepat dan data tersimpan terpusat di Google Sheet.
 * Progress & cache user disimpan di localStorage dan dihapus otomatis saat logout.
 */

const GAS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycby43YdplsDohBouLQQWFQxd8RlQyRCTNja3xC72VMcraIoFwUJT286JEoj-ii94BXw9/exec';
const GAS_URL_KEY = 'mathbachelor_gas_url';
const SESSION_KEY = 'mathbachelor_current_user_id';
const CACHE_KEY = 'mathbachelor_gs_cache_v1';

let cache = {
    user: null,
    progress: {},
    history: [],
    settings: null,
    stats: { usersCount: 0, progressCount: 0, historyCount: 0 }
};

export function getGasUrl() {
    return (localStorage.getItem(GAS_URL_KEY) || GAS_WEBAPP_URL).trim();
}

export function setGasUrl(url) {
    const clean = String(url || '').trim();
    if (clean) localStorage.setItem(GAS_URL_KEY, clean);
    else localStorage.removeItem(GAS_URL_KEY);
}

function loadCacheFromStorage() {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            cache = {
                user: parsed.user || null,
                progress: parsed.progress || {},
                history: parsed.history || [],
                settings: parsed.settings || null,
                stats: parsed.stats || { usersCount: 0, progressCount: 0, historyCount: 0 }
            };
        }
    } catch (_) {
        clearUserLocalCache();
    }
}

function saveCacheToStorage() {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (_) {
        // Ignore storage quota errors
    }
}

export function clearUserLocalCache() {
    cache = {
        user: null,
        progress: {},
        history: [],
        settings: null,
        stats: { usersCount: 0, progressCount: 0, historyCount: 0 }
    };
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(SESSION_KEY);
}

async function callGas(payload) {
    const url = getGasUrl();
    if (!url) {
        throw new Error('URL Google Apps Script (/exec) belum dikonfigurasi. Deploy gas/Code.gs lalu pasang URL-nya.');
    }
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
    });
    const text = await res.text();
    let data;
    try {
        data = JSON.parse(text);
    } catch (_) {
        throw new Error('Respons Google Apps Script bukan JSON valid. Pastikan Web App diakses "Anyone".');
    }
    if (!data.ok) {
        throw new Error(data.error || 'Terjadi kesalahan pada Google Apps Script.');
    }
    return data;
}

async function hashPassword(password) {
    const salted = `mathbachelor_salt_2026::${password}`;
    if (window.crypto && window.crypto.subtle) {
        const msgBuffer = new TextEncoder().encode(salted);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let hash = 0;
    for (let i = 0; i < salted.length; i++) {
        hash = ((hash << 5) - hash) + salted.charCodeAt(i);
        hash |= 0;
    }
    return 'fb_' + Math.abs(hash).toString(16);
}

function applyBundle(bundle) {
    if (!bundle) return;
    cache.user = bundle.user || null;
    cache.progress = bundle.progress || {};
    cache.history = bundle.history || [];
    cache.settings = bundle.settings || null;
    saveCacheToStorage();
}

export function calculateLevel(xp) {
    return Math.floor(Math.max(0, Number(xp) || 0) / 100) + 1;
}

export function xpProgressInLevel(xp) {
    const currentLevelXp = Math.max(0, Number(xp) || 0) % 100;
    return { current: currentLevelXp, target: 100, percent: currentLevelXp };
}

export async function initDatabase() {
    const savedUserId = localStorage.getItem(SESSION_KEY);
    if (!savedUserId) {
        clearUserLocalCache();
        return true;
    }
    loadCacheFromStorage();
    const url = getGasUrl();
    if (url && (!cache.user || Number(cache.user.id) !== Number(savedUserId))) {
        try {
            const res = await callGas({ action: 'getUserBundle', userId: Number(savedUserId) });
            applyBundle(res.bundle);
        } catch (_) {
            clearUserLocalCache();
        }
    }
    return true;
}

export async function registerUser({ email, fullName, birthDate, password }) {
    const passwordHash = await hashPassword(password);
    const res = await callGas({
        action: 'register',
        email: email.trim().toLowerCase(),
        fullName: fullName.trim(),
        birthDate,
        passwordHash
    });
    applyBundle(res.bundle);
    return cache.user;
}

export async function loginUser({ email, password }) {
    const passwordHash = await hashPassword(password);
    const res = await callGas({
        action: 'login',
        email: email.trim().toLowerCase(),
        passwordHash
    });
    applyBundle(res.bundle);
    return cache.user;
}

export function getUserById(userId) {
    if (cache.user && Number(cache.user.id) === Number(userId)) {
        return cache.user;
    }
    return null;
}

export function getUserProgress(userId) {
    if (cache.user && Number(cache.user.id) === Number(userId)) {
        return cache.progress || {};
    }
    return {};
}

export function getQuizHistory(userId, limit = 15) {
    if (cache.user && Number(cache.user.id) === Number(userId)) {
        return (cache.history || []).slice(0, limit);
    }
    return [];
}

export async function markLessonRead(userId, moduleId) {
    const res = await callGas({
        action: 'markLessonRead',
        userId: Number(userId),
        moduleId
    });
    applyBundle(res.bundle);
    return { xpAdded: res.xpAdded || 0, user: cache.user };
}

export async function recordQuizAttempt(userId, moduleId, score, totalQuestions) {
    const res = await callGas({
        action: 'recordQuizAttempt',
        userId: Number(userId),
        moduleId,
        score: Number(score),
        totalQuestions: Number(totalQuestions)
    });
    applyBundle(res.bundle);
    return {
        xpEarned: res.xpEarned || 0,
        passed: Boolean(res.passed),
        newBest: res.newBest || 0,
        user: cache.user
    };
}

export async function changeUserPassword(userId, oldPassword, newPassword) {
    if (!newPassword || newPassword.length < 4) {
        throw new Error('Password baru minimal 4 karakter.');
    }
    const oldHash = await hashPassword(oldPassword);
    const newHash = await hashPassword(newPassword);
    await callGas({
        action: 'changePassword',
        userId: Number(userId),
        oldHash,
        newHash
    });
    return true;
}

export function getUserSettings(userId) {
    if (cache.user && Number(cache.user.id) === Number(userId) && cache.settings) {
        return cache.settings;
    }
    return {
        user_id: userId,
        reminder_enabled: 0,
        reminder_channel: 'telegram',
        reminder_target: '',
        discord_mode: 'webhook',
        reminder_hour: 19,
        reminder_minute: 0
    };
}

export async function saveUserSettings(userId, { enabled, channel, target, discordMode, hour, minute }) {
    const payload = {
        action: 'saveSettings',
        userId: Number(userId),
        enabled: Boolean(enabled),
        channel,
        target: String(target || '').trim(),
        discordMode: discordMode || 'webhook',
        hour: Number(hour),
        minute: Number(minute ?? 0)
    };
    await callGas(payload);
    cache.settings = {
        user_id: Number(userId),
        reminder_enabled: payload.enabled ? 1 : 0,
        reminder_channel: payload.channel,
        reminder_target: payload.target,
        discord_mode: payload.discordMode,
        reminder_hour: payload.hour,
        reminder_minute: payload.minute
    };
    saveCacheToStorage();
    return cache.settings;
}

export async function verifyAdminAndLoadUsers(password) {
    const res = await callGas({
        action: 'adminLogin',
        password: String(password || '')
    });
    return res.users || [];
}

export function getAllUsersAdmin() {
    return [];
}

export function getDatabaseStats() {
    return cache.stats || { usersCount: 0, progressCount: 0, historyCount: 0 };
}

export function exportSqliteFile() {
    const blobData = JSON.stringify({
        user: cache.user,
        progress: cache.progress,
        history: cache.history,
        settings: cache.settings,
        exported_at: new Date().toISOString()
    }, null, 2);
    return new Blob([blobData], { type: 'application/json' });
}

export async function importSqliteFile() {
    throw new Error('Data sekarang tersimpan otomatis di Google Sheet. Cukup login dengan akun Anda.');
}
