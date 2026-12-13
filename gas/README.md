# Google Apps Script Backend (Google Sheet Database)

Skrip ini menghubungkan web **Math Bachelor** langsung ke Google Sheet Anda (`1rcWgjUJC4fkieoaAQT9Mw9gB1TCeCnWELfLxoSeBPBw`) untuk menyimpan:
- `users` (data peserta, password hash, level, XP)
- `user_progress` (materi dibaca, skor kuis terbaik, status lulus)
- `quiz_history` (riwayat kuis)
- `user_settings` (pengaturan pengingat harian)
- `admin` (kolom `key` = `admin_password`, kolom `value` = password admin Anda — default `wwwwwwww`, bisa langsung diubah di Google Sheet!)

## Cara Deploy Sekali Saja
1. Buka Google Sheet Anda: https://docs.google.com/spreadsheets/d/1rcWgjUJC4fkieoaAQT9Mw9gB1TCeCnWELfLxoSeBPBw/edit
2. Klik menu **Extensions → Apps Script**.
3. Hapus isi editor, lalu salin seluruh isi file `Code.gs` di folder ini dan tempelkan ke editor Apps Script.
4. Klik **Save** (ikon disket), lalu di toolbar pilih fungsi `setupSheets` dan klik **Run** sekali (berikan izin akses Google Sheet saat diminta) agar ke-5 tab sheet langsung terbuat otomatis.
5. Klik **Deploy → New deployment**:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Klik **Deploy**, lalu salin **Web app URL** (berakhiran `/exec`).
6. Tempelkan **Web app URL** tersebut ke `GAS_WEBAPP_URL` di `js/db.js` (atau kirimkan URL-nya ke saya untuk langsung saya pasang & push).
