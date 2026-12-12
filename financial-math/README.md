# QuantLab ID — Matematika Keuangan Interaktif

Platform pembelajaran **Matematika Keuangan** interaktif dari tingkat paling dasar (*Time Value of Money*) hingga tingkat lanjut (*Stochastic Calculus*, Black-Scholes, & Simulasi Monte Carlo). Dilengkapi ilustrasi visual, simulator interaktif, kuis pemahaman, serta sistem pendaftaran, XP, Level, dan pelacakan progres menggunakan **SQLite** yang berjalan langsung di browser (*client-side* via `sql.js` WebAssembly + IndexedDB), sehingga **siap di-deploy ke GitHub Pages** tanpa memerlukan server backend.

## Fitur Utama
- **Silabus Terstruktur (8 Tahap: Dasar → Expert):**
  1. Nilai Waktu Uang (*Time Value of Money*)
  2. Fondasi Probabilitas & Distribusi
  3. Statistik Keuangan & CAPM
  4. Teori Portofolio (Markowitz) & Manajemen Risiko (VaR)
  5. Deret Waktu Keuangan (*Random Walk*, ARIMA, GARCH)
  6. Derivatif, Opsi, & Model Binomial
  7. Kalkulus Stokastik, Lemma Itô, & Black-Scholes
  8. Simulasi Monte Carlo & *Kelly Criterion*
- **Lab & Ilustrasi Interaktif:** Grafik *real-time* menggunakan HTML5 Canvas & SVG (Bunga Majemuk, Distribusi Normal vs *Fat Tails*, *Efficient Frontier*, *Payoff* Opsi, Gerak Brown, Monte Carlo).
- **Database SQLite Persisten:**
  - Data peserta (`email`, `nama_lengkap`, `tanggal_lahir`, `password_hash`, `level`, `xp`) dan progres belajar tersimpan di **SQLite** yang dipersistensikan otomatis ke **IndexedDB** browser.
  - Mendukung **Export / Import file `.sqlite`** agar peserta bisa memindahkan data antar perangkat.
- **Sistem Gamifikasi:** Kumpulkan XP dari membaca materi & mengerjakan kuis untuk naik Level.

## Cara Menjalankan di Lokal
Karena `sql.js` menggunakan WebAssembly (`.wasm`), jalankan folder ini menggunakan server HTTP statis lokal (jangan langsung klik dua kali `index.html` dengan protokol `file://`):

```bash
# Menggunakan Python
cd financial-math
python -m http.server 8000
```
Lalu buka `http://localhost:8000` di browser.

## Cara Push ke GitHub & Deploy ke GitHub Pages
1. Inisialisasi git di dalam folder `financial-math`:
   ```bash
   cd financial-math
   git init
   git add .
   git commit -m "Initial commit: Platform Belajar Matematika Keuangan"
   ```
2. Buat repository baru di GitHub (misalnya `financial-math`), lalu hubungkan dan push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/USERNAME/financial-math.git
   git push -u origin main
   ```
3. Aktifkan **GitHub Pages**:
   - Buka repository di GitHub → **Settings** → **Pages**.
   - Pada bagian **Source**, pilih **Deploy from a branch**.
   - Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
   - Tunggu 1–2 menit, aplikasi Anda akan aktif di `https://USERNAME.github.io/financial-math/`.
