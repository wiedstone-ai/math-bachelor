# Cloudflare Worker — Pengingat Belajar Harian (Telegram & Discord)

Folder ini berisi backend ringan gratis (Cloudflare Workers + D1 SQLite) untuk menyimpan preferensi pengingat harian dan mengirimkannya setiap hari sesuai jam WIB yang dipilih peserta.

## Langkah Deploy (Sekali Saja)

1. Masuk ke folder `worker` dan login ke Cloudflare:
   ```powershell
   cd worker
   npx wrangler login
   ```
2. Buat database D1:
   ```powershell
   npx wrangler d1 create math_bachelor_reminders
   ```
   Salin `database_id` yang muncul ke dalam `wrangler.toml`.
3. Terapkan skema tabel D1:
   ```powershell
   npx wrangler d1 execute math_bachelor_reminders --remote --file=./schema.sql
   ```
4. Simpan token bot secara rahasia (tidak pernah masuk ke Git):
   ```powershell
   npx wrangler secret put TELEGRAM_BOT_TOKEN
   npx wrangler secret put DISCORD_BOT_TOKEN
   ```
5. Deploy Worker:
   ```powershell
   npx wrangler deploy
   ```
6. (Opsional) Pasang Webhook Telegram agar saat peserta klik `/start` di `@bachelor_of_math_bot`, bot otomatis membalas `Chat ID`-nya:
   Buka URL berikut di browser (ganti `<TOKEN>` dan `<WORKER_URL>`):
   `https://api.telegram.org/bot<TOKEN>/setWebhook?url=<WORKER_URL>/api/telegram-webhook`
7. Salin `<WORKER_URL>` ke `DEFAULT_WORKER_URL` di `js/settings.js` (atau isi langsung di kolom URL Worker pada halaman `settings.html`).
