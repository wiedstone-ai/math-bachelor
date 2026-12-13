const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
};

function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json', ...CORS_HEADERS }
    });
}

async function sendTelegram(token, chatId, text) {
    if (!token) throw new Error('TELEGRAM_BOT_TOKEN belum diset di Worker Secrets.');
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.description || 'Telegram API error');
    return data;
}

async function resolveDiscordUserId(token, target) {
    const clean = String(target || '').trim().replace(/^@/, '');
    if (/^\d{17,20}$/.test(clean)) return clean;

    const headers = {
        'Authorization': `Bot ${token}`,
        'User-Agent': 'DiscordBot (https://wiedstone-ai.github.io/math-bachelor/, 1.0)'
    };
    const guildsRes = await fetch('https://discord.com/api/v10/users/@me/guilds', { headers });
    const guilds = await guildsRes.json();
    if (!guildsRes.ok || !Array.isArray(guilds) || guilds.length === 0) {
        throw new Error('Bot Discord belum tergabung ke server mana pun.');
    }

    const lower = clean.toLowerCase();
    for (const g of guilds) {
        const searchUrl = `https://discord.com/api/v10/guilds/${g.id}/members/search?query=${encodeURIComponent(clean)}&limit=10`;
        const memRes = await fetch(searchUrl, { headers });
        if (!memRes.ok) continue;
        const members = await memRes.json();
        if (!Array.isArray(members) || members.length === 0) continue;
        const exact = members.find(m =>
            String(m.user?.username || '').toLowerCase() === lower ||
            String(m.user?.global_name || '').toLowerCase() === lower
        );
        const picked = exact || members[0];
        if (picked?.user?.id) return picked.user.id;
    }

    throw new Error(`Username Discord "${clean}" tidak ditemukan. Pastikan Anda sudah bergabung ke server Discord Bachelor of Math.`);
}

async function sendDiscord(env, mode, target, text) {
    const cleanTarget = String(target || '').trim();
    if (cleanTarget.startsWith('https://discord.com/api/webhooks/') || cleanTarget.startsWith('https://discordapp.com/api/webhooks/')) {
        const res = await fetch(cleanTarget, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content: text })
        });
        if (!res.ok) throw new Error(`Discord Webhook gagal (${res.status})`);
        return;
    }

    if (!env.DISCORD_BOT_TOKEN) throw new Error('DISCORD_BOT_TOKEN belum diset di Worker Secrets.');
    const userId = await resolveDiscordUserId(env.DISCORD_BOT_TOKEN, cleanTarget);
    const botHeaders = {
        'Authorization': `Bot ${env.DISCORD_BOT_TOKEN}`,
        'User-Agent': 'DiscordBot (https://wiedstone-ai.github.io/math-bachelor/, 1.0)',
        'Content-Type': 'application/json'
    };
    const dmRes = await fetch('https://discord.com/api/v10/users/@me/channels', {
        method: 'POST',
        headers: botHeaders,
        body: JSON.stringify({ recipient_id: userId })
    });
    const dmData = await dmRes.json();
    if (!dmRes.ok || !dmData.id) {
        throw new Error(dmData.message || 'Gagal membuka DM Discord (pastikan DM dari anggota server tidak diblokir).');
    }
    const msgRes = await fetch(`https://discord.com/api/v10/channels/${dmData.id}/messages`, {
        method: 'POST',
        headers: botHeaders,
        body: JSON.stringify({ content: text })
    });
    if (!msgRes.ok) throw new Error(`Gagal kirim DM Discord (${msgRes.status})`);
}

async function dispatchReminder(env, item, isTest = false) {
    const prefix = isTest ? '[UJI COBA] ' : '';
    const msg = `${prefix}Halo ${item.full_name || 'Peserta'}! Waktunya belajar di Math Bachelor hari ini. Lanjutkan progresmu di: https://wiedstone-ai.github.io/math-bachelor/`;
    if (item.channel === 'telegram') {
        await sendTelegram(env.TELEGRAM_BOT_TOKEN, item.target, msg);
    } else if (item.channel === 'discord') {
        await sendDiscord(env, item.discordMode || item.discord_mode || 'webhook', item.target, msg);
    } else {
        throw new Error('Kanal tidak dikenal.');
    }
}

export default {
    async fetch(request, env) {
        if (request.method === 'OPTIONS') {
            return new Response(null, { status: 204, headers: CORS_HEADERS });
        }
        const url = new URL(request.url);

        if (url.pathname === '/api/reminders' && request.method === 'POST') {
            try {
                const body = await request.json();
                const email = String(body.email || '').trim().toLowerCase();
                if (!email) return jsonResponse({ error: 'Email wajib diisi.' }, 400);
                const enabled = body.enabled ? 1 : 0;
                const channel = body.channel === 'discord' ? 'discord' : 'telegram';
                const discordMode = body.discordMode === 'dm' ? 'dm' : 'webhook';
                const target = String(body.target || '').trim();
                const hour = Math.max(0, Math.min(23, Number(body.hour ?? 19)));
                const minute = Math.max(0, Math.min(59, Number(body.minute ?? 0)));
                const fullName = String(body.full_name || 'Peserta').trim();

                await env.DB.prepare(
                    `INSERT INTO reminders (email, full_name, channel, discord_mode, target, reminder_hour, reminder_minute, enabled, updated_at)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                     ON CONFLICT(email) DO UPDATE SET
                        full_name = excluded.full_name,
                        channel = excluded.channel,
                        discord_mode = excluded.discord_mode,
                        target = excluded.target,
                        reminder_hour = excluded.reminder_hour,
                        reminder_minute = excluded.reminder_minute,
                        enabled = excluded.enabled,
                        updated_at = CURRENT_TIMESTAMP`
                ).bind(email, fullName, channel, discordMode, target, hour, minute, enabled).run();

                return jsonResponse({ ok: true });
            } catch (err) {
                return jsonResponse({ error: err.message }, 500);
            }
        }

        if (url.pathname === '/api/test-reminder' && request.method === 'POST') {
            try {
                const body = await request.json();
                await dispatchReminder(env, body, true);
                return jsonResponse({ ok: true });
            } catch (err) {
                return jsonResponse({ error: err.message }, 400);
            }
        }

        if (url.pathname === '/api/telegram-webhook' && request.method === 'POST') {
            try {
                const update = await request.json();
                const chatId = update?.message?.chat?.id;
                const text = update?.message?.text || '';
                if (chatId && text.startsWith('/start')) {
                    await sendTelegram(
                        env.TELEGRAM_BOT_TOKEN,
                        chatId,
                        `Halo! Chat ID Telegram Anda adalah: <b>${chatId}</b>\nSalin angka ini ke halaman Pengaturan Math Bachelor untuk mengaktifkan pengingat harian.`
                    );
                }
                return jsonResponse({ ok: true });
            } catch (err) {
                return jsonResponse({ error: err.message }, 500);
            }
        }

        return jsonResponse({ status: 'Math Bachelor Reminder Worker aktif' });
    },

    async scheduled(event, env) {
        const dt = new Date(event.scheduledTime);
        const wibHour = (dt.getUTCHours() + 7) % 24;
        const wibMinute = dt.getUTCMinutes();
        const { results } = await env.DB.prepare(
            `SELECT * FROM reminders WHERE enabled = 1 AND reminder_hour = ? AND reminder_minute = ? AND target != ''`
        ).bind(wibHour, wibMinute).all();

        for (const row of results) {
            try {
                await dispatchReminder(env, row, false);
            } catch (err) {
                console.error(`Gagal kirim ke ${row.email}:`, err.message);
            }
        }
    }
};
