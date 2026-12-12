/**
 * syllabus.js — Silabus Lengkap Pengantar Probabilitas (Dasar → Lanjutan)
 * Setiap tahap dilengkapi definisi sederhana, contoh soal bolak-balik (spoiler), lab interaktif, & kuis ber-clue.
 */

export const SYLLABUS = [
    {
        id: 'prob-1-basics',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Ruang Sampel, Kejadian, & Peluang Klasik',
        subtitle: 'Eksperimen acak, komplemen, & aturan penjumlahan peluang',
        duration: '20 Menit',
        labId: 'lab-prob-dice',
        labTitle: 'Simulator Lempar Dadu (Hukum Bilangan Besar)',
        labDesc: 'Lempar dadu puluhan hingga ribuan kali untuk melihat bagaimana frekuensi munculnya setiap angka mendekati peluang teoretis 1/6 (16,7%).',
        summary: 'Memahami bahasa dasar probabilitas: bagaimana mengukur seberapa mungkin sesuatu terjadi dari skala 0 (mustahil) sampai 1 (pasti).',
        sections: [
            {
                heading: '1. Ruang Sampel, Kejadian, & Peluang Klasik',
                body: `
                    <p><strong>Eksperimen acak</strong> adalah percobaan yang hasilnya belum pasti sebelum dilakukan (seperti melempar dadu). Kumpulan dari <em>semua</em> hasil yang mungkin disebut <strong>Ruang Sampel ($S$)</strong>, sedangkan hasil spesifik yang kita incar disebut <strong>Kejadian ($A$)</strong>.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh sederhana Ruang Sampel &amp; Kejadian</summary>
                        <div class="spoiler-body">
                            <p>Saat Anda melempar 1 dadu bersisi 6:</p>
                            <ul>
                                <li><strong>Ruang Sampel ($S$):</strong> $\\{1, 2, 3, 4, 5, 6\\}$, jadi total ada $n(S) = 6$ kemungkinan.</li>
                                <li><strong>Kejadian ($A$) = "Muncul angka genap":</strong> $A = \\{2, 4, 6\\}$, jadi ada $n(A) = 3$ hasil yang memenuhi.</li>
                            </ul>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$P(A) = \\frac{n(A)}{n(S)} \\qquad \\text{dengan nilai } 0 \\le P(A) \\le 1$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Peluang Klasik (bolak-balik: cari P(A), cari n(A), &amp; cari n(S))</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Peluang $P(A)$:</strong><br>
                                Dalam kotak ada 3 bola merah dan 7 bola biru (total $n(S) = 10$). Berapa peluang terambil 1 bola merah?<br>
                                $P(\\text{Merah}) = \\frac{3}{10} = \\mathbf{0{,}3}$ (atau <strong>30%</strong>).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Jumlah Kejadian $n(A)$:</strong><br>
                                Sebuah kantong berisi $n(S) = 40$ kelereng. Jika peluang terambil kelereng hijau adalah $P(\\text{Hijau}) = 0{,}25$, ada berapa kelereng hijau di dalam kantong?<br>
                                $n(A) = P(A) \\times n(S) = 0{,}25 \\times 40 = \\mathbf{10 \\text{ kelereng}}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Total Isi Kantong $n(S)$:</strong><br>
                                Di dalam kotak ada $n(A) = 6$ kartu emas. Jika peluang mengambil kartu emas adalah $0{,}15$ (15%), berapa total kartu di kotak?<br>
                                $n(S) = \\frac{n(A)}{P(A)} = \\frac{6}{0{,}15} = \\mathbf{40 \\text{ kartu}}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Komplemen & Aturan Penjumlahan',
                body: `
                    <p><strong>Komplemen ($A^c$)</strong> artinya "bukan A". Karena total peluang pasti 1 (100%), peluang <em>tidak</em> terjadinya A tinggal dihitung:</p>
                    <div class="formula-box">
                        $$P(A^c) = 1 - P(A) \\qquad \\text{dan} \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Komplemen &amp; Penjumlahan (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Pakai Komplemen ($P(A^c)$):</strong><br>
                                Jika peluang besok hujan adalah $0{,}35$ (35%), maka peluang besok <em>tidak</em> hujan adalah $1 - 0{,}35 = \\mathbf{0{,}65}$ (65%).
                            </div>
                            <div class="example-item">
                                <strong>2. Aturan Penjumlahan — Mencari $P(A \\cup B)$:</strong><br>
                                Di sebuah kelas, peluang siswa suka Matematika $P(M) = 0{,}5$, suka Bahasa Inggris $P(E) = 0{,}4$, dan suka keduanya $P(M \\cap E) = 0{,}2$. Berapa peluang siswa suka Matematika <em>atau</em> Bahasa Inggris?<br>
                                $P(M \\cup E) = 0{,}5 + 0{,}4 - 0{,}2 = \\mathbf{0{,}7}$ (dikurangi $0{,}2$ agar yang suka keduanya tidak terhitung dua kali!).
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Irisan $P(A \\cap B)$:</strong><br>
                                Jika $P(A) = 0{,}6$, $P(B) = 0{,}5$, dan gabungan $P(A \\cup B) = 0{,}8$, berapa peluang keduanya terjadi bersamaan?<br>
                                $P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}8 = \\mathbf{0{,}3}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dari satu set kartu remi standar (52 kartu), berapa peluang mengambil 1 kartu As (ada 4 kartu As)?',
                clue: 'Gunakan rumus peluang klasik $P(A) = n(A) / n(S)$ dengan $n(A) = 4$ dan $n(S) = 52$, lalu sederhanakan pecahannya.',
                options: ['1/13', '1/4', '4/13', '1/52'],
                correctIndex: 0,
                explanation: 'P(As) = 4 / 52 = 1/13.'
            },
            {
                question: 'Jika peluang sebuah mesin mengalami kerusakan hari ini adalah 0,04, berapakah peluang mesin tersebut bekerja normal (tidak rusak)?',
                clue: 'Gunakan aturan komplemen: $P(\\text{Normal}) = 1 - P(\\text{Rusak})$.',
                options: ['0,04', '0,96', '0,60', '0,90'],
                correctIndex: 1,
                explanation: 'P(Normal) = 1 - 0,04 = 0,96 (96%).'
            },
            {
                question: 'Diketahui P(A) = 0,5, P(B) = 0,3, dan P(A ∩ B) = 0,1. Berapakah nilai P(A ∪ B)?',
                clue: 'Gunakan $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ supaya irisannya tidak dihitung ganda.',
                options: ['0,8', '0,9', '0,7', '0,6'],
                correctIndex: 2,
                explanation: 'P(A ∪ B) = 0,5 + 0,3 - 0,1 = 0,7.'
            }
        ]
    },
    {
        id: 'prob-2-comb',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Kombinatorika: Aturan Perkalian, Permutasi, & Kombinasi',
        subtitle: 'Cara cepat menghitung jumlah kemungkinan tanpa mendaftar satu per satu',
        duration: '25 Menit',
        labId: 'lab-prob-comb',
        labTitle: 'Kalkulator & Visualisasi Permutasi vs Kombinasi',
        labDesc: 'Geser jumlah total item (n) dan jumlah yang dipilih (k) untuk melihat seberapa cepat perbedaan antara susunan berurutan dan tidak berurutan.',
        summary: 'Sebelum menghitung peluang pada kasus besar (seperti PIN ATM, tim proyek, atau undian), kita harus tahu cara menghitung total kemungkinannya dengan cepat.',
        sections: [
            {
                heading: '1. Aturan Perkalian (Counting Principle)',
                body: `
                    <p>Jika satu keputusan terdiri dari beberapa langkah berurutan, cukup <strong>kalikan</strong> jumlah pilihan di setiap langkahnya.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Aturan Perkalian (Outfit &amp; PIN)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Kombinasi Baju:</strong> Anda punya 4 kemeja dan 3 celana. Banyaknya pasangan pakaian yang bisa dibuat = $4 \\times 3 = \\mathbf{12 \\text{ setel}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. PIN 4 Angka:</strong> Setiap digit punya 10 pilihan (0–9). Banyaknya kemungkinan PIN = $10 \\times 10 \\times 10 \\times 10 = \\mathbf{10.000 \\text{ PIN}}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Permutasi (Urutan Dianggap Penting)',
                body: `
                    <p>Gunakan <strong>Permutasi</strong> ketika <em>siapa di posisi ke-1, ke-2, dst</em> itu berbeda (misal: Juara 1, Juara 2, Juara 3, atau jabatan Ketua &amp; Wakil).</p>
                    <div class="formula-box">
                        $$P(n, k) = \\frac{n!}{(n - k)!}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Permutasi (bolak-balik: cari Susunan &amp; cari $n$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Banyak Susunan $P(n,k)$:</strong><br>
                                Dari 5 pelari, berapa banyak kemungkinan susunan Juara 1 dan Juara 2 ($k=2$)?<br>
                                $P(5, 2) = \\frac{5!}{(5-2)!} = 5 \\times 4 = \\mathbf{20 \\text{ susunan}}$ (Andi-Budi berbeda dengan Budi-Andi!).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Jumlah Kandidat ($n$):</strong><br>
                                Ada $P(n, 2) = 30$ cara memilih Ketua dan Wakil dari $n$ orang. Berapa orangkah $n$?<br>
                                $n(n-1) = 30 \\Rightarrow 6 \\times 5 = 30$, jadi $n = \\mathbf{6 \\text{ orang}}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Kombinasi (Urutan Tidak Penting)',
                body: `
                    <p>Gunakan <strong>Kombinasi</strong> ketika kita hanya peduli <em>siapa saja yang terpilih</em> dalam satu kelompok, tidak peduli urutannya (misal: memilih 3 orang untuk tim kerja, atau mengambil 2 bola sekaligus).</p>
                    <div class="formula-box">
                        $$\\binom{n}{k} = C(n, k) = \\frac{n!}{k!\\,(n - k)!}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Kombinasi (bolak-balik: hitung Tim &amp; hitung Peluang dari Kombinasi)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Memilih Tim Kerja $C(n,k)$:</strong><br>
                                Dari 5 orang, dipilih 2 orang untuk tim piket (Andi-Budi sama saja dengan Budi-Andi).<br>
                                $C(5, 2) = \\frac{5!}{2! \\cdot 3!} = \\frac{5 \\times 4}{2 \\times 1} = \\mathbf{10 \\text{ tim}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Aplikasi Peluang dengan Kombinasi:</strong><br>
                                Dari 5 bola (3 merah, 2 biru), diambil 2 bola sekaligus. Berapa peluang keduanya merah?<br>
                                Total cara ambil 2 dari 5 = $C(5,2) = 10$. Cara ambil 2 dari 3 merah = $C(3,2) = 3$.<br>
                                Jadi $P = \\frac{3}{10} = \\mathbf{0{,}3}$ (30%).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah restoran menawarkan 3 jenis nasi, 4 jenis lauk, dan 2 jenis minuman. Berapa banyak paket makan (1 nasi + 1 lauk + 1 minuman) yang bisa dipesan?',
                clue: 'Gunakan Aturan Perkalian: kalikan jumlah pilihan dari masing-masing kategori.',
                options: ['9', '12', '24', '14'],
                correctIndex: 2,
                explanation: 'Total paket = 3 × 4 × 2 = 24 pilihan.'
            },
            {
                question: 'Dari 6 orang kandidat, akan dipilih 2 orang untuk menjadi tim relawan tanpa jabatan berbeda. Berapa banyak tim yang mungkin terbentuk?',
                clue: 'Karena tidak ada perbedaan jabatan (urutan tidak penting), gunakan Kombinasi $C(6, 2) = \\frac{6 \\times 5}{2 \\times 1}$.',
                options: ['12', '15', '30', '36'],
                correctIndex: 1,
                explanation: 'C(6, 2) = (6 × 5) / (2 × 1) = 15 tim.'
            },
            {
                question: 'Dari 4 pelari (A, B, C, D), berapa banyak cara menentukan pemenang Juara 1 dan Juara 2?',
                clue: 'Juara 1 dan Juara 2 memiliki posisi berbeda (urutan penting!), jadi gunakan Permutasi $P(4, 2) = 4 \\times 3$.',
                options: ['6', '8', '12', '24'],
                correctIndex: 2,
                explanation: 'P(4, 2) = 4! / 2! = 4 × 3 = 12 susunan.'
            }
        ]
    },
    {
        id: 'prob-3-bayes',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Peluang Bersyarat, Independensi, & Teorema Bayes',
        subtitle: 'Memperbarui peluang saat informasi baru datang',
        duration: '30 Menit',
        labId: 'lab-prob-bayes',
        labTitle: 'Simulator Teorema Bayes (Tes Medis & Deteksi Spam)',
        labDesc: 'Ubah tingkat kejadian asli (Prevalence), akurasi tes (Sensitivity), dan kesalahan positif (False Positive) untuk melihat peluang aslinya!',
        summary: 'Bagaimana peluang berubah ketika kita mendapat petunjuk baru? Konsep ini adalah jantung dari diagnosis medis, filter spam, hingga kecerdasan buatan.',
        sections: [
            {
                heading: '1. Peluang Bersyarat (Conditional Probability)',
                body: `
                    <p><strong>Peluang bersyarat</strong> $P(A|B)$ dibaca: <em>"peluang A terjadi, jika diketahui B sudah terjadi"</em>. Informasi B mempersempit ruang sampel kita dari $S$ menjadi $B$ saja.</p>
                    <div class="formula-box">
                        $$P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\qquad \\Longleftrightarrow \\qquad P(A \\cap B) = P(A|B) \\cdot P(B)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Peluang Bersyarat (bolak-balik: cari $P(A|B)$ &amp; cari $P(A \\cap B)$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari $P(A|B)$:</strong><br>
                                Peluang siswa lulus Matematika $P(M) = 0{,}6$ dan lulus keduanya (Matematika &amp; Fisika) $P(M \\cap F) = 0{,}45$. Jika siswa tersebut diketahui lulus Matematika, berapa peluang ia juga lulus Fisika?<br>
                                $P(F|M) = \\frac{0{,}45}{0{,}6} = \\mathbf{0{,}75}$ (75%).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Irisan $P(A \\cap B)$:</strong><br>
                                Peluang hujan $P(H) = 0{,}4$. Jika hujan, peluang jalanan macet $P(\\text{Macet}|H) = 0{,}8$. Berapa peluang hari ini hujan DAN macet?<br>
                                $P(H \\cap \\text{Macet}) = 0{,}8 \\times 0{,}4 = \\mathbf{0{,}32}$ (32%).
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Kejadian Saling Bebas (Independent)',
                body: `
                    <p>Dua kejadian dikatakan <strong>saling bebas</strong> jika terjadinya B tidak memengaruhi peluang A sama sekali: $P(A|B) = P(A)$, sehingga $P(A \\cap B) = P(A) \\cdot P(B)$.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi Saling Bebas vs Saling Lepas (jangan tertukar!)</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Saling Bebas (Independent):</strong> Lempar koin 2 kali. Hasil lemparan pertama (Gambar) tidak memengaruhi hasil lemparan kedua. Peluang keduanya Gambar = $0{,}5 \\times 0{,}5 = 0{,}25$.</li>
                                <li><strong>Saling Lepas (Mutually Exclusive):</strong> Tidak bisa terjadi bersamaan. Misalnya pada 1 lemparan dadu, muncul angka 2 dan angka 5 tidak mungkin terjadi bareng ($P(A \\cap B) = 0$).</li>
                            </ul>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Teorema Bayes',
                body: `
                    <p>Sering kali kita tahu $P(\\text{Gejala}|\\text{Sakit})$, tetapi yang ingin kita ketahui adalah kebalikannya: $P(\\text{Sakit}|\\text{Gejala})$. <strong>Teorema Bayes</strong> membalik arah peluang bersyarat tersebut:</p>
                    <div class="formula-box">
                        $$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Teorema Bayes (Filter Email Spam)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Kasus Filter Spam:</strong><br>
                                20% email yang masuk adalah Spam ($P(S) = 0{,}20$). Kata "GRATIS" muncul di 80% email Spam ($P(G|S) = 0{,}80$), namun juga muncul di 5% email normal ($P(G|\\text{Normal}) = 0{,}05$). Jika Anda menerima email berisi kata "GRATIS", berapa peluang email itu benar-benar Spam?<br>
                                $P(G) = (0{,}80 \\times 0{,}20) + (0{,}05 \\times 0{,}80) = 0{,}16 + 0{,}04 = 0{,}20$<br>
                                $P(S|G) = \\frac{0{,}80 \\times 0{,}20}{0{,}20} = \\mathbf{0{,}80}$ (80%!).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah koin adil dilempar 2 kali berturut-turut. Berapakah peluang munculnya sisi "Gambar" pada kedua lemparan?',
                clue: 'Lemparan ke-1 dan ke-2 saling bebas (independent). Kalikan peluang masing-masing lemparan: $0{,}5 \\times 0{,}5$.',
                options: ['0,50', '0,25', '0,75', '0,125'],
                correctIndex: 1,
                explanation: 'Karena saling bebas, P(G1 ∩ G2) = 0,5 × 0,5 = 0,25.'
            },
            {
                question: 'Diketahui P(A ∩ B) = 0,24 dan P(B) = 0,60. Berapakah peluang bersyarat P(A|B)?',
                clue: 'Gunakan rumus $P(A|B) = P(A \\cap B) / P(B)$.',
                options: ['0,144', '0,40', '0,60', '0,84'],
                correctIndex: 1,
                explanation: 'P(A|B) = 0,24 / 0,60 = 0,40.'
            },
            {
                question: 'Mengapa Teorema Bayes sangat penting dalam tes medis untuk penyakit yang sangat langka?',
                clue: 'Jika penyakit sangat langka ($P(\\text{Sakit})$ amat kecil), jumlah "alarm palsu" dari orang sehat bisa menyaingi jumlah kasus positif asli.',
                options: [
                    'Karena Teorema Bayes menggabungkan akurasi tes dengan seberapa langka penyakit itu di populasi (prior)',
                    'Karena Teorema Bayes selalu menghasilkan 100%',
                    'Karena Teorema Bayes menghilangkan kebutuhan tes lab',
                    'Karena semua kejadian medis saling lepas'
                ],
                correctIndex: 0,
                explanation: 'Base rate (prior) sangat memengaruhi hasil akhir: untuk penyakit langka, hasil positif palsu dari populasi sehat yang besar membuat peluang sakit sebenarnya jauh lebih kecil dari akurasi tes.'
            }
        ]
    },
    {
        id: 'prob-4-rv',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Variabel Acak Diskrit, Ekspektasi, & Varians',
        subtitle: 'PMF, CDF, Nilai Harapan (Mean), dan ukuran penyebaran data',
        duration: '25 Menit',
        labId: 'lab-prob-rv',
        labTitle: 'Simulator Variabel Acak & Titik Keseimbangan E[X]',
        labDesc: 'Atur bobot peluang dari angka 1, 2, 3, dan 4 untuk melihat bagaimana Nilai Harapan (titik tumpu) dan Standar Deviasi bergerak.',
        summary: 'Mengubah hasil acak menjadi angka (seperti skor dadu atau hadiah undian) agar kita bisa menghitung rata-rata harapan dan tingkat penyebarannya.',
        sections: [
            {
                heading: '1. Variabel Acak, PMF, & CDF',
                body: `
                    <p><strong>Variabel Acak ($X$)</strong> adalah cara menerjemahkan hasil acak menjadi angka. Untuk variabel diskrit (bisa dihitung satu per satu), daftar peluang tiap nilainya disebut <strong>PMF</strong> ($P(X=x)$), dan jumlah peluang kumulatif sampai titik tertentu disebut <strong>CDF</strong> ($F(x) = P(X \\le x)$).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret PMF &amp; CDF (Lempar 2 Koin)</summary>
                        <div class="spoiler-body">
                            <p>Misal $X$ = jumlah sisi "Gambar" saat melempar 2 koin:</p>
                            <ul>
                                <li><strong>PMF:</strong> $P(X=0)=0{,}25$, $P(X=1)=0{,}50$, $P(X=2)=0{,}25$ (total harus = 1).</li>
                                <li><strong>CDF:</strong> $F(1) = P(X \\le 1) = P(X=0) + P(X=1) = 0{,}25 + 0{,}50 = \\mathbf{0{,}75}$.</li>
                            </ul>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Nilai Harapan (Ekspektasi) & Varians',
                body: `
                    <p><strong>Ekspektasi ($E[X]$)</strong> adalah rata-rata jangka panjang jika percobaan diulang ribuan kali. <strong>Varians ($\\text{Var}(X)$)</strong> mengukur seberapa jauh angka-angka menyebar dari rata-ratanya.</p>
                    <div class="formula-box">
                        $$E[X] = \\sum_{i} x_i \\, p_i, \\qquad \\text{Var}(X) = E[X^2] - (E[X])^2, \\qquad \\sigma = \\sqrt{\\text{Var}(X)}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Ekspektasi &amp; Varians (bolak-balik: cari $E[X]$, $\\sigma$, &amp; hadiah adil)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Ekspektasi ($E[X]$) &amp; Standar Deviasi ($\\sigma$):</strong><br>
                                Permainan melempar koin: dapat Rp10 ribu jika Gambar ($p=0{,}5$) dan Rp0 jika Angka ($p=0{,}5$).<br>
                                $E[X] = 10(0{,}5) + 0(0{,}5) = \\mathbf{Rp5 \\text{ ribu}}$.<br>
                                $E[X^2] = 10^2(0{,}5) + 0^2(0{,}5) = 50$.<br>
                                $\\text{Var}(X) = 50 - 5^2 = 25 \\Rightarrow \\sigma = \\sqrt{25} = \\mathbf{Rp5 \\text{ ribu}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Menentukan Harga Tiket yang Adil:</strong><br>
                                Sebuah undian berhadiah Rp100.000 dengan peluang menang 10% ($0{,}10$), sisanya Rp0. Berapa harga tiket yang adil (agar ekspektasi untung = 0)?<br>
                                $\\text{Harga Tiket} = E[\\text{Hadiah}] = 100.000 \\times 0{,}10 = \\mathbf{Rp10.000}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah variabel acak X bernilai 2 (peluang 0,3), 4 (peluang 0,5), dan 6 (peluang 0,2). Berapakah E[X]?',
                clue: 'Kalikan tiap nilai dengan peluangnya lalu jumlahkan: $(2\\times 0{,}3) + (4\\times 0{,}5) + (6\\times 0{,}2)$.',
                options: ['3,8', '4,0', '4,2', '3,5'],
                correctIndex: 0,
                explanation: 'E[X] = 0,6 + 2,0 + 1,2 = 3,8.'
            },
            {
                question: 'Jika diketahui E[X] = 3 dan E[X²] = 13, berapakah Standar Deviasi (σ) dari X?',
                clue: 'Hitung dulu $\\text{Var}(X) = E[X^2] - (E[X])^2 = 13 - 3^2$, lalu tarik akarnya!',
                options: ['4', '2', '10', '3,6'],
                correctIndex: 1,
                explanation: 'Var(X) = 13 - 9 = 4, sehingga standar deviasi σ = √4 = 2.'
            },
            {
                question: 'Syarat wajib agar sebuah fungsi P(X=x) menjadi distribusi probabilitas diskrit (PMF) yang sah adalah...',
                clue: 'Setiap peluang tidak boleh negatif, dan jika semua peluang dijumlahkan hasilnya harus tepat 100% (1).',
                options: [
                    'Semua peluang ≥ 0 dan total jumlah seluruh peluang = 1',
                    'Rata-ratanya harus sama dengan nol',
                    'Semua nilai X harus positif',
                    'Variansnya harus sama dengan 1'
                ],
                correctIndex: 0,
                explanation: 'Setiap probabilitas berada di [0, 1] dan jumlah total seluruh probabilitas dalam ruang sampel harus tepat 1.'
            }
        ]
    },
    {
        id: 'prob-5-dist',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Distribusi Populer: Binomial, Poisson, & Normal',
        subtitle: 'Pola probabilitas yang paling sering muncul di sains, bisnis, & data',
        duration: '30 Menit',
        labId: 'lab-prob-dist',
        labTitle: 'Simulator Distribusi Binomial & Poisson',
        labDesc: 'Geser jumlah percobaan (n), peluang sukses (p), dan rata-rata kedatangan (λ) untuk melihat bentuk distribusi peluang secara langsung.',
        summary: 'Mengenali 3 "cetakan" distribusi paling terkenal di dunia nyata: jumlah sukses (Binomial), antrean/kejadian langka (Poisson), dan kurva lonceng (Normal).',
        sections: [
            {
                heading: '1. Distribusi Binomial B(n, p)',
                body: `
                    <p>Dipakai saat kita mengulang percobaan Ya/Tidak (sukses/gagal) sebanyak $n$ kali secara saling bebas dengan peluang sukses $p$:</p>
                    <div class="formula-box">
                        $$P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}, \\qquad E[X] = n \\cdot p$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Binomial (bolak-balik: cari Peluang $P(X=k)$ &amp; cari Ekspektasi $E[X]$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Peluang Tepat $k$ Sukses:</strong><br>
                                Peluang tembakan penalti masuk adalah $p = 0{,}8$. Dari $n = 3$ tendangan, berapa peluang tepat $k = 2$ gol?<br>
                                $P(X=2) = \\binom{3}{2} (0{,}8)^2 (0{,}2)^1 = 3 \\times 0{,}64 \\times 0{,}2 = \\mathbf{0{,}384}$ (38,4%).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Peluang Sukses ($p$) dari Rata-rata:</strong><br>
                                Dari $n = 200$ email promosi, rata-rata ada $E[X] = 10$ orang yang membeli. Berapa rasio peluang beli ($p$) per email?<br>
                                $p = \\frac{E[X]}{n} = \\frac{10}{200} = \\mathbf{0{,}05}$ (5%).
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Distribusi Poisson Pois(λ)',
                body: `
                    <p>Dipakai untuk menghitung <strong>jumlah kejadian dalam selang waktu/ruang tertentu</strong> (misal: jumlah pelanggan masuk toko per jam, atau jumlah bug per 1.000 baris kode) dengan rata-rata $\\lambda$:</p>
                    <div class="formula-box">
                        $$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}, \\qquad E[X] = \\text{Var}(X) = \\lambda$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Poisson (kasus Antrean Kasir)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Contoh Antrean:</strong><br>
                                Rata-rata ada $\\lambda = 2$ pelanggan datang ke loket setiap menit. Berapa peluang tidak ada satu pun pelanggan datang ($k=0$) pada menit berikutnya?<br>
                                $P(X=0) = \\frac{2^0 e^{-2}}{0!} = e^{-2} \\approx \\mathbf{0{,}135}$ (13,5%).
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Distribusi Normal & Aturan 68–95–99,7',
                body: `
                    <p>Untuk data kontinu (tinggi badan, nilai ujian, error pengukuran), kurva lonceng <strong>Normal $\\mathcal{N}(\\mu, \\sigma^2)$</strong> mendominasi. Sekitar <strong>68%</strong> data berada di $\\mu \\pm 1\\sigma$, <strong>95%</strong> di $\\mu \\pm 2\\sigma$, dan <strong>99,7%</strong> di $\\mu \\pm 3\\sigma$.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah koin adil (p = 0,5) dilempar n = 100 kali. Berapa rata-rata ekspektasi munculnya sisi Angka?',
                clue: 'Untuk distribusi Binomial, nilai harapannya sangat sederhana: $E[X] = n \\times p$.',
                options: ['25', '50', '75', '10'],
                correctIndex: 1,
                explanation: 'E[X] = n × p = 100 × 0,5 = 50 kali.'
            },
            {
                question: 'Distribusi manakah yang paling tepat untuk memodelkan jumlah panggilan telepon masuk ke call center dalam 1 jam?',
                clue: 'Menghitung berapa kali suatu kejadian muncul dalam interval waktu tertentu dengan laju rata-rata λ.',
                options: ['Distribusi Binomial', 'Distribusi Poisson', 'Distribusi Seragam', 'Permutasi'],
                correctIndex: 1,
                explanation: 'Distribusi Poisson memodelkan jumlah kejadian dalam interval waktu/ruang tertentu dengan rata-rata laju λ.'
            },
            {
                question: 'Pada distribusi Normal dengan rata-rata μ = 70 dan standar deviasi σ = 10, sekitar berapa persen data yang berada di antara nilai 60 hingga 80?',
                clue: 'Perhatikan bahwa 60 dan 80 berjarak tepat $\\pm 1\\sigma$ dari rata-rata $\\mu = 70$. Ingat aturan 68–95–99,7!',
                options: ['50%', '68%', '95%', '99,7%'],
                correctIndex: 1,
                explanation: 'Rentang μ ± 1σ (60 sampai 80) mencakup sekitar 68% dari seluruh data pada distribusi Normal.'
            }
        ]
    },
    {
        id: 'prob-6-clt',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Hukum Bilangan Besar & Central Limit Theorem (CLT)',
        subtitle: 'Mengapa kurva lonceng Normal muncul di mana-mana dalam statistik',
        duration: '25 Menit',
        labId: 'lab-prob-clt',
        labTitle: 'Simulator Central Limit Theorem (Lempar n Dadu)',
        labDesc: 'Pilih berapa banyak dadu yang dirata-ratakan per sampel (n), lalu klik Simulasi untuk melihat histogram rata-ratanya berubah menjadi kurva lonceng Normal!',
        summary: 'Dua teorema paling menakjubkan dalam probabilitas yang menjadi fondasi seluruh statistik modern, survei pemilu, dan kendali mutu.',
        sections: [
            {
                heading: '1. Hukum Bilangan Besar (Law of Large Numbers)',
                body: `
                    <p>Jika Anda melempar koin hanya 4 kali, bisa saja semuanya muncul Gambar (100%). Namun jika Anda melempar 10.000 kali, persentase Gambar hampir pasti mendekati <strong>50%</strong>. Inilah <strong>Hukum Bilangan Besar</strong>: rata-rata sampel $\\bar{X}_n$ akan mendekati nilai harapan aslinya $\\mu$ saat ukuran sampel $n$ makin besar.</p>
                `
            },
            {
                heading: '2. Central Limit Theorem (CLT)',
                body: `
                    <p>Inilah "keajaiban" terbesar statistik: <strong>tidak peduli seperti apa bentuk distribusi aslinya</strong> (entah itu dadu yang rata, atau distribusi miring), jika kita mengambil sampel berukuran $n$ cukup besar ($n \\ge 30$) dan menghitung rata-ratanya $\\bar{X}$, maka distribusi dari rata-rata sampel tersebut akan berbentuk <strong>kurva lonceng Normal</strong>!</p>
                    <div class="formula-box">
                        $$\\bar{X} \\approx \\mathcal{N}\\left(\\mu, \\; \\frac{\\sigma^2}{n}\\right) \\qquad \\text{dengan Standard Error } SE = \\frac{\\sigma}{\\sqrt{n}}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Standard Error CLT (bolak-balik: cari $SE$ &amp; cari Ukuran Sampel $n$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Standard Error ($SE$):</strong><br>
                                Populasi punya standar deviasi $\\sigma = 20$. Jika kita ambil sampel $n = 100$ orang, berapa simpangan baku dari rata-rata sampelnya?<br>
                                $SE = \\frac{20}{\\sqrt{100}} = \\frac{20}{10} = \\mathbf{2}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Ukuran Sampel ($n$) untuk Survei:</strong><br>
                                Dengan $\\sigma = 20$, lembaga survei ingin memperkecil $SE$ menjadi $\\mathbf{1}$ saja. Berapa responden $n$ yang harus disurvei?<br>
                                $1 = \\frac{20}{\\sqrt{n}} \\Rightarrow \\sqrt{n} = 20 \\Rightarrow n = 20^2 = \\mathbf{400 \\text{ responden}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Menurut Central Limit Theorem (CLT), jika ukuran sampel (n) diperbesar 4 kali lipat, apa yang terjadi pada Standard Error (SE) rata-rata sampel?',
                clue: 'Rumus Standard Error adalah $SE = \\sigma / \\sqrt{n}$. Jika $n$ dikali 4, maka $\\sqrt{n}$ dikali 2.',
                options: [
                    'Menjadi 4 kali lebih besar',
                    'Menjadi setengahnya (1/2)',
                    'Tetap sama',
                    'Menjadi 1/4-nya'
                ],
                correctIndex: 1,
                explanation: 'Karena SE = σ / √n, memperbesar n sebesar 4× membuat √n naik 2×, sehingga SE turun menjadi setengahnya.'
            },
            {
                question: 'Mengapa perusahaan asuransi bisa memprediksi total klaim ribuan nasabah dengan akurat meski nasib 1 orang sangat acak?',
                clue: 'Menggabungkan ribuan kejadian acak membuat rata-rata aktual mendekati nilai harapan teoretis.',
                options: [
                    'Karena Hukum Bilangan Besar & CLT menstabilkan rata-rata pada sampel besar',
                    'Karena nasabah tidak pernah sakit',
                    'Karena peluang selalu bernilai 1',
                    'Karena distribusi Normal tidak punya varians'
                ],
                correctIndex: 0,
                explanation: 'Pada jumlah polis yang sangat besar, Hukum Bilangan Besar menjamin rata-rata klaim mendekati ekspektasi, dan CLT membuat penyimpangannya terukur.'
            },
            {
                question: 'Diketahui standar deviasi populasi σ = 15 dan ukuran sampel n = 25. Berapakah Standard Error (SE) dari rata-rata sampelnya?',
                clue: 'Hitung $SE = \\sigma / \\sqrt{n} = 15 / \\sqrt{25}$.',
                options: ['0,6', '3', '5', '15'],
                correctIndex: 1,
                explanation: 'SE = 15 / √25 = 15 / 5 = 3.'
            }
        ]
    }
];
