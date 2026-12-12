# ProbLab ID — Pengantar Probabilitas Interaktif

Platform pembelajaran **Pengantar Probabilitas** interaktif dari konsep paling dasar (Ruang Sampel & Peluang Klasik) hingga lanjutan (Distribusi Binomial/Poisson/Normal & Central Limit Theorem). Dilengkapi definisi sederhana, contoh soal bolak-balik dalam spoiler, *clue* kuis, simulator visual Canvas, serta sistem pendaftaran, XP, Level, dan pelacakan progres menggunakan **SQLite** di browser (*client-side* via `sql.js` + IndexedDB).

## Silabus (6 Tahap)
1. **Dasar:** Ruang Sampel, Kejadian, & Peluang Klasik
2. **Dasar:** Kombinatorika (Aturan Perkalian, Permutasi, & Kombinasi)
3. **Menengah:** Peluang Bersyarat, Independensi, & Teorema Bayes
4. **Menengah:** Variabel Acak Diskrit, Nilai Harapan, & Varians
5. **Lanjutan:** Distribusi Populer (Binomial, Poisson, & Normal)
6. **Lanjutan:** Hukum Bilangan Besar & Teorema Limit Pusat (CLT)

## Cara Menjalankan di Lokal
```bash
cd probability
python -m http.server 8000
```
Lalu buka `http://localhost:8000`.
