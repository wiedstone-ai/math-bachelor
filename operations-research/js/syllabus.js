/**
 * syllabus.js — Riset Operasi: Program Linear, Teori Antrian, & Teori Keputusan (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'or-1-lp',
        stage: 1,
        tier: 'Program Linear',
        tierColor: 'emerald',
        title: 'Formulasi Program Linear & Metode Grafik 2D',
        subtitle: 'Fungsi tujuan, kendala, Daerah Layak, & Teorema Titik Pojok',
        duration: '25 Menit',
        labId: 'lab-or-lp',
        labTitle: 'Visualizer Daerah Layak & Titik Pojok Optimal 2D',
        labDesc: 'Geser batas sumber daya untuk melihat bagaimana Daerah Layak (Feasible Region) bergeser dan titik pojok optimalnya berubah.',
        summary: 'Program Linear membantu perusahaan mencari kombinasi produksi terbaik (laba maksimal atau biaya minimal) di tengah keterbatasan bahan baku dan jam kerja.',
        sections: [
            {
                heading: '1. Daerah Layak & Teorema Titik Pojok',
                body: `
                    <p>Setiap masalah Program Linear (LP) punya <strong>Fungsi Tujuan</strong> ($\\max Z = c_1 x_1 + c_2 x_2$) dan <strong>Kendala</strong> pertidaksamaan linear. Irisan semua kendala membentuk <strong>Daerah Layak (Feasible Region)</strong>. Menurut <strong>Teorema Titik Pojok</strong>, solusi optimal pasti berada di salah satu sudut/titik pojok daerah layak tersebut!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Menurut Teorema Titik Pojok dalam Program Linear, jika solusi optimal tunggal ada, maka titik tersebut pasti terletak di...',
                clue: 'Uji saja sudut-sudut poligon Daerah Layak, tidak perlu mengecek bagian tengahnya.',
                options: [
                    'Tepat di tengah-tengah Daerah Layak',
                    'Salah satu titik pojok (sudut) Daerah Layak',
                    'Di luar Daerah Layak',
                    'Selalu di titik (0, 0)'
                ],
                correctIndex: 1,
                explanation: 'Solusi optimal Program Linear selalu dicapai pada minimal satu titik pojok (extreme point) dari Daerah Layak.'
            },
            {
                question: 'Maksimalkan Z = 3x + 5y dengan titik pojok Daerah Layak: (0,0), (4,0), (2,3), dan (0,4). Titik manakah yang memberikan Z maksimum?',
                clue: 'Hitung $Z = 3x + 5y$ di keempat titik tersebut lalu pilih yang paling besar.',
                options: ['(4, 0) → Z=12', '(2, 3) → Z=21', '(0, 4) → Z=20', '(0, 0) → Z=0'],
                correctIndex: 1,
                explanation: 'Di (2, 3): Z = 3(2) + 5(3) = 6 + 15 = 21 (terbesar).'
            },
            {
                question: 'Apa syarat agar suatu masalah disebut "Program Linear"?',
                clue: 'Perhatikan kata "Linear": tidak boleh ada $x^2$, $\\sqrt{x}$, atau perkalian $x \\cdot y$.',
                options: [
                    'Fungsi tujuan dan seluruh kendalanya berbentuk persamaan/pertidaksamaan linear (pangkat 1)',
                    'Hanya punya 1 variabel',
                    'Semua angkanya harus negatif',
                    'Harus berbentuk kuadrat'
                ],
                correctIndex: 0,
                explanation: 'Program Linear mensyaratkan fungsi tujuan dan seluruh fungsi kendala bersifat linear.'
            }
        ]
    },
    {
        id: 'or-2-simplex',
        stage: 2,
        tier: 'Program Linear',
        tierColor: 'emerald',
        title: 'Metode Simpleks, Dualitas, & Shadow Price',
        subtitle: 'Variabel slack, iterasi Simpleks, & analisis sensitivitas',
        duration: '30 Menit',
        labId: 'lab-or-simplex',
        labTitle: 'Simulator Shadow Price (Nilai Tambahan Sumber Daya)',
        labDesc: 'Ubah tambahan bahan baku untuk melihat bagaimana Shadow Price memberi tahu berapa rupiah tambahan laba per 1 unit ekstra bahan baku.',
        summary: 'Jika variabelnya ada puluhan atau ribuan (tidak bisa digambar 2D), George Dantzig menciptakan Metode Simpleks yang melompat dari satu titik pojok ke titik pojok lebih baik.',
        sections: [
            {
                heading: '1. Variabel Slack, Simpleks, & Shadow Price',
                body: `
                    <p>Untuk mengubah kendala $\\le$ menjadi persamaan $=$, kita tambahkan <strong>Variabel Slack</strong> ($s_i \\ge 0$). Setiap masalah LP (Primal) punya kembarannya (<strong>Dual</strong>). Nilai variabel Dual disebut <strong>Shadow Price</strong>: kenaikan nilai tujuan $Z$ jika kapasitas kendala ditambah 1 unit!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam Metode Simpleks, apa fungsi dari "Variabel Slack" (s₁)?',
                clue: 'Misal $2x_1 + x_2 \\le 10$ diubah menjadi $2x_1 + x_2 + s_1 = 10$.',
                options: [
                    'Mengubah kendala pertidaksamaan (≤) menjadi persamaan (=) dengan mewakili sisa sumber daya',
                    'Menghapus fungsi tujuan',
                    'Membuat laba menjadi nol',
                    'Mengalikan semua variabel dengan -1'
                ],
                correctIndex: 0,
                explanation: 'Variabel slack menampung selisih/sisa sumber daya agar pertidaksamaan ≤ berubah menjadi persamaan =.'
            },
            {
                question: 'Jika kendala jam mesin memiliki Shadow Price sebesar Rp50.000 per jam (dalam rentang layak), apa artinya?',
                clue: 'Shadow price mengukur nilai ekonomis marjinal jika kapasitas kendala ditambah 1 unit.',
                options: [
                    'Menambah 1 jam mesin akan menaikkan total keuntungan sebesar Rp50.000',
                    'Biaya listrik mesin Rp50.000',
                    'Mesin harus dimatikan',
                    'Keuntungan turun Rp50.000'
                ],
                correctIndex: 0,
                explanation: 'Shadow price menunjukkan kenaikan nilai optimal Z per 1 unit tambahan kapasitas kendala.'
            },
            {
                question: 'Jika suatu sumber daya masih memiliki sisa (Variabel Slack > 0) pada solusi optimal, berapakah Shadow Price-nya?',
                clue: 'Jika bahan baku saja masih bersisa tidak terpakai, apakah menambah bahan baku lagi akan menaikkan laba?',
                options: ['Nol (0)', 'Tak hingga', 'Sama dengan laba total', 'Negatif'],
                correctIndex: 0,
                explanation: 'Menurut Complementary Slackness, sumber daya yang berlebih (slack > 0) memiliki shadow price = 0.'
            }
        ]
    },
    {
        id: 'or-3-network',
        stage: 3,
        tier: 'Riset Operasi',
        tierColor: 'sky',
        title: 'Transportasi, Penugasan, & Jalur Kritis (CPM)',
        subtitle: 'Meminimalkan ongkos kirim, penugasan Hungarian, & jadwal proyek',
        duration: '25 Menit',
        labId: 'lab-or-cpm',
        labTitle: 'Simulator Jalur Kritis Proyek (CPM)',
        labDesc: 'Geser durasi aktivitas A atau B untuk melihat jalur mana yang menjadi Jalur Kritis (total waktu terpanjang yang menentukan durasi proyek).',
        summary: 'Aplikasi klasik Riset Operasi di logistik dan manajemen proyek: mengirim barang semurah mungkin dan menyelesaikan proyek tepat waktu.',
        sections: [
            {
                heading: '1. Transportasi, Hungarian, & Critical Path Method (CPM)',
                body: `
                    <ul>
                        <li><strong>Transportasi &amp; Penugasan:</strong> Mengalokasikan $m$ pabrik ke $n$ gudang dengan total biaya minimum (atau $n$ pekerja ke $n$ tugas dengan Metode Hungarian).</li>
                        <li><strong>Jalur Kritis (CPM):</strong> Rangkaian aktivitas dengan waktu <em>Slack = 0</em>. Jika satu aktivitas di jalur kritis terlambat 1 hari, seluruh proyek mundur 1 hari!</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam manajemen proyek menggunakan Critical Path Method (CPM), apa ciri utama aktivitas yang berada di "Jalur Kritis"?',
                clue: 'Aktivitas ini tidak boleh terlambat sedetik pun tanpa menunda selesai proyek.',
                options: [
                    'Memiliki waktu kelonggaran (Slack / Float) = 0',
                    'Berdurasi paling singkat',
                    'Biayanya paling murah',
                    'Boleh ditunda kapan saja'
                ],
                correctIndex: 0,
                explanation: 'Aktivitas pada jalur kritis memiliki Slack = 0 dan menentukan durasi total minimum proyek.'
            },
            {
                question: 'Sebuah proyek punya dua jalur paralel dari Awal ke Akhir: Jalur 1 memakan 12 hari, Jalur 2 memakan 9 hari. Berapa hari durasi proyek & mana jalur kritisnya?',
                clue: 'Proyek baru selesai setelah KEDUA jalur rampung.',
                options: [
                    '9 hari, Jalur 2 kritis',
                    '12 hari, Jalur 1 kritis (Jalur 2 punya slack 3 hari)',
                    '21 hari',
                    '3 hari'
                ],
                correctIndex: 1,
                explanation: 'Jalur terpanjang (12 hari) adalah Jalur Kritis; Jalur 2 bisa santai 3 hari (slack = 3).'
            },
            {
                question: 'Metode khusus yang paling terkenal untuk menyelesaikan Masalah Penugasan (n pekerja ke n pekerjaan dengan biaya minimum) adalah...',
                clue: 'Dinamakan menurut negara asal penemunya (Kőnig & Egerváry dari Hungaria).',
                options: ['Metode Hungarian', 'Metode Euler', 'Metode Bisection', 'Metode Simpson'],
                correctIndex: 0,
                explanation: 'Algoritma Hungarian menyelesaikan masalah penugasan secara efisien.'
            }
        ]
    },
    {
        id: 'or-4-queue',
        stage: 4,
        tier: 'Teori Antrian',
        tierColor: 'sky',
        title: 'Teori Antrian (M/M/1) & Hukum Little',
        subtitle: 'Laju kedatangan λ, pelayanan μ, utilisasi ρ, & waktu tunggu',
        duration: '30 Menit',
        labId: 'lab-or-queue',
        labTitle: 'Simulator Antrian M/M/1 (λ vs μ)',
        labDesc: 'Geser laju kedatangan pelanggan λ mendekati kapasitas pelayan μ=10/jam untuk melihat bagaimana panjang antrean meledak tajam saat ρ mendekati 100%!',
        summary: 'Mengapa antrean kasir atau server komputer tiba-tiba mengular panjang meski pelayannya masih di bawah kapasitas 100%? Teori Antrian menjelaskannya.',
        sections: [
            {
                heading: '1. Rumus Antrian M/M/1 & Hukum Little',
                body: `
                    <p>Untuk 1 loket pelayanan dengan kedatangan Poisson laju $\\lambda$ dan pelayanan Eksponensial laju $\\mu$ (syarat stabil $\\rho = \\frac{\\lambda}{\\mu} < 1$):</p>
                    <div class="formula-box">
                        $$L = \\frac{\\rho}{1 - \\rho} = \\frac{\\lambda}{\\mu - \\lambda}, \\qquad L = \\lambda W \\text{ (Hukum Little)}$$
                    </div>
                    <p>Di mana $L$ adalah rata-rata jumlah orang di sistem dan $W$ adalah rata-rata total waktu di sistem.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam sistem antrian M/M/1, pelanggan datang rata-rata λ = 6 orang/jam dan kasir mampu melayani μ = 10 orang/jam. Berapa rata-rata jumlah orang dalam sistem (L)?',
                clue: 'Hitung $L = \\frac{\\lambda}{\\mu - \\lambda} = \\frac{6}{10 - 6}$.',
                options: ['0,6 orang', '1,5 orang', '4 orang', '6 orang'],
                correctIndex: 1,
                explanation: 'L = 6 / (10 - 6) = 6 / 4 = 1,5 orang.'
            },
            {
                question: 'Dengan L = 1,5 orang dan λ = 6 orang/jam pada soal di atas, menurut Hukum Little (L = λW), berapa rata-rata waktu yang dihabiskan 1 orang di sistem (W)?',
                clue: 'Hitung $W = L / \\lambda = 1{,}5 / 6$ jam (lalu ubah ke menit).',
                options: ['6 menit', '15 menit (0,25 jam)', '30 menit', '45 menit'],
                correctIndex: 1,
                explanation: 'W = 1,5 / 6 = 0,25 jam = 15 menit.'
            },
            {
                question: 'Apa syarat mutlak agar sistem antrian M/M/1 tetap stabil dan tidak mengular menuju tak hingga?',
                clue: 'Pelayan harus lebih cepat daripada laju kedatangan ($\\rho = \\lambda / \\mu < ?$).',
                options: ['λ < μ (utilisasi ρ < 1)', 'λ > μ', 'λ = μ', 'μ = 0'],
                correctIndex: 0,
                explanation: 'Antrean stabil hanya jika laju kedatangan lebih kecil dari laju pelayanan (ρ = λ/μ < 1).'
            }
        ]
    },
    {
        id: 'or-5-decision',
        stage: 5,
        tier: 'Teori Keputusan',
        tierColor: 'amber',
        title: 'Teori Keputusan: Ketidakpastian (Maximin, Maximax, Regret)',
        subtitle: 'Pengambilan keputusan saat probabilitas masa depan tidak diketahui',
        duration: '25 Menit',
        labId: 'lab-or-dec',
        labTitle: 'Simulator Kriteria Keputusan (Maximin, Maximax, Hurwicz)',
        labDesc: 'Geser koefisien optimisme α pada kriteria Hurwicz untuk melihat bagaimana sikap pengambil keputusan menentukan pilihan terbaik.',
        summary: 'Ketika kita tidak punya data probabilitas masa depan, pilihan kita bergantung pada sikap menghadapi risiko: apakah optimis, pesimis, atau menghindari penyesalan.',
        sections: [
            {
                heading: '1. Kriteria Keputusan Tanpa Probabilitas',
                body: `
                    <ul>
                        <li><strong>Maximax (Optimis):</strong> Pilih alternatif dengan potensi keuntungan terbesar dari yang terbaik.</li>
                        <li><strong>Maximin (Pesimis / Konservatif):</strong> Lihat hasil terburuk tiap alternatif, lalu pilih yang terburuknya masih paling baik.</li>
                        <li><strong>Minimax Regret (Savage):</strong> Buat tabel penyesalan (selisih dari hasil terbaik di tiap skenario), lalu minimalkan penyesalan terbesarnya.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Proyek A punya hasil (Untung 100, Rugi -40). Proyek B punya hasil (Untung 50, Untung 10). Manajer yang memakai kriteria pesimis MAXIMIN akan memilih...',
                clue: 'Lihat hasil terburuk masing-masing: Proyek A (-40) vs Proyek B (+10). Pilih yang lebih besar!',
                options: ['Proyek A', 'Proyek B', 'Keduanya sama', 'Tidak memilih keduanya'],
                correctIndex: 1,
                explanation: 'Nilai minimum A adalah -40, sedangkan minimum B adalah +10. Maximin memilih +10 (Proyek B).'
            },
            {
                question: 'Pada soal yang sama, manajer yang memakai kriteria optimis MAXIMAX akan memilih...',
                clue: 'Lihat hasil terbaik masing-masing: Proyek A (100) vs Proyek B (50).',
                options: ['Proyek A', 'Proyek B', 'Keduanya sama', 'Tidak memilih'],
                correctIndex: 0,
                explanation: 'Nilai maksimum A adalah 100 > 50, sehingga Maximax memilih Proyek A.'
            },
            {
                question: 'Kriteria Minimax Regret (Savage) bertujuan untuk...',
                clue: 'Menghindari rasa "seandainya kemarin saya pilih opsi yang lain...".',
                options: [
                    'Meminimalkan kerugian peluang / penyesalan maksimum di setiap kondisi alam',
                    'Memaksimalkan biaya produksi',
                    'Menghilangkan semua alternatif',
                    'Selalu memilih nilai rata-rata'
                ],
                correctIndex: 0,
                explanation: 'Minimax Regret meminimalkan penyesalan terbesar (selisih terhadap keputusan terbaik pada skenario yang terjadi).'
            }
        ]
    },
    {
        id: 'or-6-evpi',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Pohon Keputusan, EMV, & Nilai Informasi Sempurna (EVPI)',
        subtitle: 'Keputusan berbasis risiko probabilistik & batas biaya riset pasar',
        duration: '30 Menit',
        labId: 'lab-or-evpi',
        labTitle: 'Simulator EMV & EVPI (Nilai Informasi Sempurna)',
        labDesc: 'Geser peluang pasar cerah p untuk melihat perubahan keputusan optimal (EMV*) dan nilai maksimal yang pantas dibayar untuk riset pasar (EVPI).',
        summary: 'Jika probabilitas skenario diketahui, kita memakai Expected Monetary Value (EMV) dan menghitung EVPI untuk memutuskan apakah menyewa konsultan riset pasar itu layak.',
        sections: [
            {
                heading: '1. EMV & Expected Value of Perfect Information (EVPI)',
                body: `
                    <div class="formula-box">
                        $$\\text{EVPI} = \\text{EVwPI} - \\text{EMV}^*$$
                    </div>
                    <p><strong>EVwPI</strong> adalah rata-rata keuntungan jika kita punya "ramalan sempurna" sebelum memilih, dan <strong>EMV*</strong> adalah nilai harapan terbaik tanpa informasi tambahan. Selisihnya (EVPI) adalah batas maksimal biaya riset yang masuk akal!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika Expected Value with Perfect Information (EVwPI) = Rp150 juta dan EMV terbaik tanpa informasi (EMV*) = Rp120 juta, berapakah nilai EVPI-nya?',
                clue: 'Hitung $\\text{EVPI} = \\text{EVwPI} - \\text{EMV}^*$.',
                options: ['Rp30 juta', 'Rp270 juta', 'Rp150 juta', 'Rp120 juta'],
                correctIndex: 0,
                explanation: 'EVPI = 150 juta - 120 juta = Rp30 juta.'
            },
            {
                question: 'Dengan EVPI = Rp30 juta, jika sebuah lembaga survei menawarkan riset pasar seharga Rp45 juta, keputusan rasionalnya adalah...',
                clue: 'Bandingkan biaya survei (Rp45 juta) dengan manfaat maksimal informasi sempurna (Rp30 juta).',
                options: [
                    'Menolak survei karena biayanya melebihi nilai maksimal informasi sempurna (EVPI)',
                    'Membeli survei karena pasti untung',
                    'Membayar Rp100 juta',
                    'Mengabaikan EMV'
                ],
                correctIndex: 0,
                explanation: 'Biaya informasi tidak boleh melebihi EVPI-nya (Rp45 juta > Rp30 juta, maka tidak layak).'
            },
            {
                question: 'Opsi A menghasilkan +200 (peluang 0,6) atau -50 (peluang 0,4). Berapakah nilai EMV opsi A?',
                clue: 'Hitung $(0{,}6 \\times 200) + (0{,}4 \\times -50)$.',
                options: ['100', '120', '75', '150'],
                correctIndex: 0,
                explanation: 'EMV = 120 - 20 = 100.'
            }
        ]
    }
];
