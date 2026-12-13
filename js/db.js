/**
 * db.js — Unified Persistent SQLite Engine for Math Bachelor Portal
 * Satu database SQLite terpadu (MathBachelorSQLiteStore / math_bachelor_db_v1)
 * untuk seluruh mata kuliah di dalam folder math-bachelor.
 */

const DB_IDB_NAME = 'MathBachelorSQLiteStore';
const DB_IDB_STORE = 'sqlite_files';
const DB_IDB_KEY = 'math_bachelor_db_v1';
const SQL_JS_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';

let SQL = null;
let db = null;

function openIDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_IDB_NAME, 1);
        req.onupgradeneeded = () => {
            const idb = req.result;
            if (!idb.objectStoreNames.contains(DB_IDB_STORE)) {
                idb.createObjectStore(DB_IDB_STORE);
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function loadFromIDB() {
    try {
        const idb = await openIDB();
        return new Promise((resolve, reject) => {
            const tx = idb.transaction(DB_IDB_STORE, 'readonly');
            const store = tx.objectStore(DB_IDB_STORE);
            const req = store.get(DB_IDB_KEY);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        });
    } catch (err) {
        const b64 = localStorage.getItem(DB_IDB_KEY);
        if (!b64) return null;
        const bin = atob(b64);
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        return arr;
    }
}

async function saveToIDB(uint8Array) {
    try {
        const idb = await openIDB();
        return new Promise((resolve, reject) => {
            const tx = idb.transaction(DB_IDB_STORE, 'readwrite');
            const store = tx.objectStore(DB_IDB_STORE);
            const req = store.put(uint8Array, DB_IDB_KEY);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    } catch (err) {
        let bin = '';
        for (let i = 0; i < uint8Array.length; i++) {
            bin += String.fromCharCode(uint8Array[i]);
        }
        localStorage.setItem(DB_IDB_KEY, btoa(bin));
    }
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

export function calculateLevel(xp) {
    return Math.floor(Math.max(0, xp) / 100) + 1;
}

export function xpProgressInLevel(xp) {
    const currentLevelXp = Math.max(0, xp) % 100;
    return { current: currentLevelXp, target: 100, percent: currentLevelXp };
}

export async function initDatabase() {
    if (db) return db;
    if (typeof window.initSqlJs !== 'function') {
        throw new Error('Library sql.js gagal dimuat. Pastikan koneksi internet aktif.');
    }
    SQL = await window.initSqlJs({
        locateFile: file => `${SQL_JS_CDN}${file}`
    });
    const savedBytes = await loadFromIDB();
    db = savedBytes ? new SQL.Database(new Uint8Array(savedBytes)) : new SQL.Database();
    createSchema();
    await persistDatabase();
    return db;
}

function createSchema() {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            birth_date TEXT NOT NULL,
            password_hash TEXT NOT NULL,
            level INTEGER DEFAULT 1,
            xp INTEGER DEFAULT 0,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS user_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            module_id TEXT NOT NULL,
            lesson_read INTEGER DEFAULT 0,
            quiz_best_score INTEGER DEFAULT 0,
            quiz_attempts INTEGER DEFAULT 0,
            completed INTEGER DEFAULT 0,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
            UNIQUE(user_id, module_id),
            FOREIGN KEY(user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS quiz_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            module_id TEXT NOT NULL,
            score INTEGER NOT NULL,
            total_questions INTEGER NOT NULL,
            xp_earned INTEGER NOT NULL,
            taken_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS user_settings (
            user_id INTEGER PRIMARY KEY,
            reminder_enabled INTEGER DEFAULT 0,
            reminder_channel TEXT DEFAULT 'telegram',
            reminder_target TEXT DEFAULT '',
            discord_mode TEXT DEFAULT 'webhook',
            reminder_hour INTEGER DEFAULT 19,
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        );
    `);
}

export async function persistDatabase() {
    if (!db) return;
    await saveToIDB(db.export());
}

function queryAll(sql, params = []) {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
}

function queryOne(sql, params = []) {
    const rows = queryAll(sql, params);
    return rows.length > 0 ? rows[0] : null;
}

export async function registerUser({ email, fullName, birthDate, password }) {
    const cleanEmail = email.trim().toLowerCase();
    if (queryOne('SELECT id FROM users WHERE email = ?', [cleanEmail])) {
        throw new Error('Email sudah terdaftar. Silakan masuk (Login).');
    }
    const passwordHash = await hashPassword(password);
    db.run(
        `INSERT INTO users (email, full_name, birth_date, password_hash, level, xp)
         VALUES (?, ?, ?, ?, 1, 0)`,
        [cleanEmail, fullName.trim(), birthDate, passwordHash]
    );
    await persistDatabase();
    return getUserByEmail(cleanEmail);
}

export async function loginUser({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    const user = queryOne('SELECT * FROM users WHERE email = ?', [cleanEmail]);
    if (!user) throw new Error('Email tidak ditemukan.');
    const passwordHash = await hashPassword(password);
    if (user.password_hash !== passwordHash) throw new Error('Password salah.');
    return sanitizeUser(user);
}

export function getUserById(userId) {
    const user = queryOne('SELECT * FROM users WHERE id = ?', [userId]);
    return user ? sanitizeUser(user) : null;
}

export function getUserByEmail(email) {
    const user = queryOne('SELECT * FROM users WHERE email = ?', [email.trim().toLowerCase()]);
    return user ? sanitizeUser(user) : null;
}

function sanitizeUser(row) {
    return {
        id: row.id,
        email: row.email,
        full_name: row.full_name,
        birth_date: row.birth_date,
        level: row.level,
        xp: row.xp,
        created_at: row.created_at
    };
}

export function getUserProgress(userId) {
    const rows = queryAll('SELECT * FROM user_progress WHERE user_id = ?', [userId]);
    const map = {};
    for (const r of rows) map[r.module_id] = r;
    return map;
}

export function getQuizHistory(userId, limit = 15) {
    return queryAll(
        `SELECT * FROM quiz_history WHERE user_id = ? ORDER BY id DESC LIMIT ?`,
        [userId, limit]
    );
}

export async function markLessonRead(userId, moduleId) {
    const existing = queryOne(
        'SELECT * FROM user_progress WHERE user_id = ? AND module_id = ?',
        [userId, moduleId]
    );
    let xpAdded = 0;
    if (!existing) {
        db.run(
            `INSERT INTO user_progress (user_id, module_id, lesson_read, completed) VALUES (?, ?, 1, 0)`,
            [userId, moduleId]
        );
        xpAdded = 25;
    } else if (!existing.lesson_read) {
        db.run(
            `UPDATE user_progress SET lesson_read = 1, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND module_id = ?`,
            [userId, moduleId]
        );
        xpAdded = 25;
    }
    if (xpAdded > 0) await addUserXp(userId, xpAdded);
    else await persistDatabase();
    return { xpAdded, user: getUserById(userId) };
}

export async function recordQuizAttempt(userId, moduleId, score, totalQuestions) {
    const existing = queryOne(
        'SELECT * FROM user_progress WHERE user_id = ? AND module_id = ?',
        [userId, moduleId]
    );
    const passed = score / totalQuestions >= 0.6;
    const prevBest = existing ? existing.quiz_best_score : 0;
    const newBest = Math.max(prevBest, score);

    let xpEarned = 10;
    if (score > prevBest) xpEarned += (score - prevBest) * 20;
    if (passed && (!existing || !existing.completed)) xpEarned += 30;

    if (!existing) {
        db.run(
            `INSERT INTO user_progress (user_id, module_id, lesson_read, quiz_best_score, quiz_attempts, completed)
             VALUES (?, ?, 1, ?, 1, ?)`,
            [userId, moduleId, newBest, passed ? 1 : 0]
        );
    } else {
        db.run(
            `UPDATE user_progress
             SET quiz_best_score = ?, quiz_attempts = quiz_attempts + 1,
                 completed = CASE WHEN completed = 1 OR ? = 1 THEN 1 ELSE 0 END,
                 updated_at = CURRENT_TIMESTAMP
             WHERE user_id = ? AND module_id = ?`,
            [newBest, passed ? 1 : 0, userId, moduleId]
        );
    }

    db.run(
        `INSERT INTO quiz_history (user_id, module_id, score, total_questions, xp_earned) VALUES (?, ?, ?, ?, ?)`,
        [userId, moduleId, score, totalQuestions, xpEarned]
    );

    await addUserXp(userId, xpEarned);
    return { xpEarned, passed, newBest, user: getUserById(userId) };
}

async function addUserXp(userId, amount) {
    const user = queryOne('SELECT xp FROM users WHERE id = ?', [userId]);
    if (!user) return;
    const newXp = user.xp + amount;
    const newLevel = calculateLevel(newXp);
    db.run('UPDATE users SET xp = ?, level = ? WHERE id = ?', [newXp, newLevel, userId]);
    await persistDatabase();
}

export function exportSqliteFile() {
    if (!db) return null;
    return new Blob([db.export()], { type: 'application/x-sqlite3' });
}

export async function importSqliteFile(arrayBuffer) {
    const importedDb = new SQL.Database(new Uint8Array(arrayBuffer));
    const check = importedDb.exec("SELECT name FROM sqlite_master WHERE type='table' AND name='users'");
    if (!check.length || !check[0].values.length) {
        importedDb.close();
        throw new Error('File SQLite tidak valid: tabel users tidak ditemukan.');
    }
    if (db) db.close();
    db = importedDb;
    createSchema();
    await persistDatabase();
}

export function getDatabaseStats() {
    return {
        usersCount: queryOne('SELECT COUNT(*) AS cnt FROM users')?.cnt || 0,
        progressCount: queryOne('SELECT COUNT(*) AS cnt FROM user_progress')?.cnt || 0,
        historyCount: queryOne('SELECT COUNT(*) AS cnt FROM quiz_history')?.cnt || 0
    };
}

export function getAllUsersAdmin() {
    return queryAll(`
        SELECT
            u.id, u.email, u.full_name, u.birth_date, u.level, u.xp, u.created_at,
            COALESCE(SUM(CASE WHEN p.completed = 1 THEN 1 ELSE 0 END), 0) AS completed_modules
        FROM users u
        LEFT JOIN user_progress p ON u.id = p.user_id
        GROUP BY u.id
        ORDER BY u.xp DESC, u.id ASC
    `);
}

export async function changeUserPassword(userId, oldPassword, newPassword) {
    const user = queryOne('SELECT * FROM users WHERE id = ?', [userId]);
    if (!user) throw new Error('Akun peserta tidak ditemukan.');
    const oldHash = await hashPassword(oldPassword);
    if (user.password_hash !== oldHash) {
        throw new Error('Password lama tidak sesuai.');
    }
    if (!newPassword || newPassword.length < 4) {
        throw new Error('Password baru minimal 4 karakter.');
    }
    const newHash = await hashPassword(newPassword);
    db.run('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, userId]);
    await persistDatabase();
    return true;
}

export function getUserSettings(userId) {
    const row = queryOne('SELECT * FROM user_settings WHERE user_id = ?', [userId]);
    return row || {
        user_id: userId,
        reminder_enabled: 0,
        reminder_channel: 'telegram',
        reminder_target: '',
        discord_mode: 'webhook',
        reminder_hour: 19
    };
}

export async function saveUserSettings(userId, { enabled, channel, target, discordMode, hour }) {
    const existing = queryOne('SELECT user_id FROM user_settings WHERE user_id = ?', [userId]);
    if (existing) {
        db.run(
            `UPDATE user_settings
             SET reminder_enabled = ?, reminder_channel = ?, reminder_target = ?,
                 discord_mode = ?, reminder_hour = ?, updated_at = CURRENT_TIMESTAMP
             WHERE user_id = ?`,
            [enabled ? 1 : 0, channel, target.trim(), discordMode || 'webhook', Number(hour), userId]
        );
    } else {
        db.run(
            `INSERT INTO user_settings (user_id, reminder_enabled, reminder_channel, reminder_target, discord_mode, reminder_hour)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [userId, enabled ? 1 : 0, channel, target.trim(), discordMode || 'webhook', Number(hour)]
        );
    }
    await persistDatabase();
    return getUserSettings(userId);
}
