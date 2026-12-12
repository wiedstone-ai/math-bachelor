/**
 * syllabus.js — Persamaan Diferensial Parsial (PDE) & Deret Fourier (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'pde-1-class',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Konsep Dasar PDE & Klasifikasi Orde-2',
        subtitle: 'Eliptik (Laplace), Parabolik (Panas), & Hiperbolik (Gelombang)',
        duration: '25 Menit',
        labId: 'lab-pde-class',
        labTitle: 'Pengklasifikasi PDE Orde-2 (B² - 4AC)',
        labDesc: 'Ubah koefisien A, B, dan C pada A u_xx + B u_xy + C u_yy = 0 untuk melihat apakah PDE termasuk tipe Eliptik, Parabolik, atau Hiperbolik.',
        summary: 'PDE melibatkan turunan parsial terhadap dua atau lebih variabel bebas (misal ruang x dan waktu t). Hampir seluruh hukum fisika kontinu ditulis sebagai PDE.',
        sections: [
            {
                heading: '1. Klasifikasi PDE Orde-2 (Diskriminan B² - 4AC)',
                body: `
                    <p>Untuk PDE linear orde-2 $A u_{xx} + B u_{xy} + C u_{yy} + \\dots = 0$, jenisnya ditentukan oleh $D = B^2 - 4AC$:</p>
                    <ul>
                        <li><strong>$D < 0$ (Eliptik):</strong> Menggambarkan kondisi setimbang (contoh: Persamaan Laplace $u_{xx} + u_{yy} = 0$).</li>
                        <li><strong>$D = 0$ (Parabolik):</strong> Menggambarkan proses difusi/penyebaran (contoh: Persamaan Panas $u_t = \\alpha u_{xx}$ &amp; Black-Scholes!).</li>
                        <li><strong>$D > 0$ (Hiperbolik):</strong> Menggambarkan perambatan gelombang (contoh: Persamaan Gelombang $u_{tt} = c^2 u_{xx}$).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Persamaan Panas 1D: u_t = α u_xx (atau α u_xx - u_t = 0) termasuk dalam klasifikasi PDE tipe apa?',
                clue: 'Perhatikan tidak ada $u_{tt}$ ($C = 0$) dan tidak ada $u_{xt}$ ($B = 0$), sehingga $B^2 - 4AC = 0$.',
                options: ['Eliptik', 'Parabolik', 'Hiperbolik', 'Aljabar Linear'],
                correctIndex: 1,
                explanation: 'Karena B² - 4AC = 0 - 4(α)(0) = 0, Persamaan Panas bertipe Parabolik.'
            },
            {
                question: 'Persamaan Laplace 2D: u_xx + u_yy = 0 memiliki nilai A = 1, B = 0, C = 1. Apa tipenya?',
                clue: 'Hitung $B^2 - 4AC = 0 - 4(1)(1) = -4 < 0$.',
                options: ['Eliptik', 'Parabolik', 'Hiperbolik', 'Singular'],
                correctIndex: 0,
                explanation: 'Karena B² - 4AC = -4 < 0, Persamaan Laplace bertipe Eliptik.'
            },
            {
                question: 'Perbedaan mendasar antara ODE dan PDE terletak pada...',
                clue: 'Lihat jumlah variabel bebasnya (misal $t$ saja vs $x$ dan $t$).',
                options: [
                    'ODE punya 1 variabel bebas, sedangkan PDE punya 2 atau lebih variabel bebas',
                    'ODE selalu linear, PDE selalu tak linear',
                    'PDE tidak memakai turunan',
                    'ODE tidak punya solusi'
                ],
                correctIndex: 0,
                explanation: 'PDE memuat turunan parsial terhadap dua atau lebih variabel bebas.'
            }
        ]
    },
    {
        id: 'pde-2-fourier',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Deret Fourier & Fungsi Genap/Ganjil',
        subtitle: 'Menguraikan gelombang kompleks menjadi jumlah sinus dan kosinus',
        duration: '30 Menit',
        labId: 'lab-pde-fourier',
        labTitle: 'Simulator Deret Fourier Gelombang Kotak',
        labDesc: 'Geser jumlah suku harmonik N untuk melihat bagaimana penjumlahan gelombang sinus mulus membentuk gelombang kotak yang tajam.',
        summary: 'Ide brilian Joseph Fourier: fungsi periodik berbentuk apa pun (kotak, segitiga, audio) dapat dibangun dari gabungan gelombang sinus dan kosinus sederhana.',
        sections: [
            {
                heading: '1. Deret Fourier pada [-L, L]',
                body: `
                    <div class="formula-box">
                        $$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left[ a_n \\cos\\left(\\frac{n\\pi x}{L}\\right) + b_n \\sin\\left(\\frac{n\\pi x}{L}\\right) \\right]$$
                    </div>
                    <p>Jika $f(x)$ <strong>fungsi ganjil</strong> ($f(-x) = -f(x)$), maka semua $a_n = 0$ (hanya tersisa suku $\\sin$). Jika $f(x)$ <strong>fungsi genap</strong> ($f(-x) = f(x)$), semua $b_n = 0$ (hanya tersisa suku $\\cos$).</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika suatu fungsi f(x) pada [-L, L] bersifat GANJIL (f(-x) = -f(x)), koefisien Deret Fourier manakah yang pasti bernilai NOL semua?',
                clue: 'Kosinus adalah fungsi genap, sedangkan Sinus adalah fungsi ganjil.',
                options: ['Semua b_n = 0', 'Semua a_0 dan a_n = 0', 'Semua koefisien tidak nol', 'Hanya a_1 = 0'],
                correctIndex: 1,
                explanation: 'Deret Fourier fungsi ganjil hanya mengandung suku sinus, sehingga a₀ = 0 dan semua aₙ = 0.'
            },
            {
                question: 'Fenomena lonjakan kecil (~9%) di dekat titik lompatan saat menghampiri gelombang kotak dengan Deret Fourier berhingga disebut...',
                clue: 'Dinamakan menurut fisikawan Amerika Josiah Willard ...',
                options: ['Efek Doppler', 'Fenomena Gibbs', 'Resonansi', 'Hukum Hooke'],
                correctIndex: 1,
                explanation: 'Fenomena Gibbs adalah overshoot di sekitar diskontinuitas lompatan pada aproksimasi Deret Fourier.'
            },
            {
                question: 'Nilai a₀ / 2 dalam Deret Fourier pada [-L, L] secara geometris menyatakan...',
                clue: 'Untuk $n=0$, $\\cos(0) = 1$, sehingga ini adalah nilai rata-rata fungsi pada satu periode.',
                options: [
                    'Nilai rata-rata fungsi f(x) pada interval [-L, L]',
                    'Frekuensi tertinggi',
                    'Turunan pertama di x = 0',
                    'Amplitudo maksimum'
                ],
                correctIndex: 0,
                explanation: 'a₀/2 = (1/(2L)) ∫₋L^L f(x) dx adalah nilai rata-rata fungsi pada satu periode.'
            }
        ]
    },
    {
        id: 'pde-3-heat',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Persamaan Panas (Heat Equation) & Pemisahan Variabel',
        subtitle: 'Difusi suhu 1D u_t = α u_xx & peluruhan mode eksponensial',
        duration: '30 Menit',
        labId: 'lab-pde-heat',
        labTitle: 'Simulator Difusi Panas Batang Logam 1D',
        labDesc: 'Geser waktu t untuk melihat bagaimana profil suhu awal pada batang (ujung dipertahankan 0°) perlahan mendingin dan merata menuju nol.',
        summary: 'Pemisahan variabel memecah satu PDE menjadi dua ODE terpisah: satu untuk ruang X(x) yang menghasilkan fungsi sinus, dan satu untuk waktu T(t) yang meluruh eksponensial.',
        sections: [
            {
                heading: '1. Pemisahan Variabel u(x, t) = X(x) T(t)',
                body: `
                    <p>Untuk batang sepanjang $L$ dengan ujung dijaga $0^\\circ$ ($u(0,t)=u(L,t)=0$), solusi Persamaan Panas $u_t = \\alpha u_{xx}$ adalah:</p>
                    <div class="formula-box">
                        $$u(x, t) = \\sum_{n=1}^{\\infty} B_n \\sin\\left(\\frac{n\\pi x}{L}\\right) e^{-\\alpha \\left(\\frac{n\\pi}{L}\\right)^2 t}$$
                    </div>
                    <p>Perhatikan faktor $e^{-\\alpha (n\\pi/L)^2 t}$: semakin besar $n$ (lekukan tajam), semakin cepat ia meluruh dan menghilang, menyisakan kurva suhu yang mulus!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam solusi Persamaan Panas u_t = α u_xx, apa yang terjadi pada distribusi suhu u(x, t) saat waktu t → ∞ (dengan ujung dijaga 0°)?',
                clue: 'Lihat faktor eksponensial $e^{-\\alpha (n\\pi/L)^2 t}$ saat $t \\to \\infty$.',
                options: [
                    'Berosilasi abadi tanpa henti',
                    'Meluruh menuju kondisi stabil 0°',
                    'Meledak menuju tak hingga',
                    'Menjadi gelombang kotak'
                ],
                correctIndex: 1,
                explanation: 'Suku e^(-α(nπ/L)²t) → 0 saat t → ∞, sehingga suhu batang mendingin merata menuju 0°.'
            },
            {
                question: 'Langkah pertama metode Pemisahan Variabel untuk menyelesaikan PDE u(x, t) adalah mengasumsikan solusi berbentuk...',
                clue: 'Memisahkan ketergantungan ruang $x$ dan waktu $t$ dalam bentuk perkalian.',
                options: ['u(x, t) = X(x) + T(t)', 'u(x, t) = X(x) · T(t)', 'u(x, t) = X(x) / T(t)', 'u(x, t) = x · t'],
                correctIndex: 1,
                explanation: 'Pemisahan variabel mengasumsikan u(x, t) = X(x) T(t).'
            },
            {
                question: 'Konstanta α > 0 pada u_t = α u_xx dalam fisika menyatakan...',
                clue: 'Mengatur seberapa cepat panas menyebar di dalam bahan (misal tembaga vs kayu).',
                options: ['Difusivitas termal bahan', 'Kecepatan suara', 'Massa jenis', 'Frekuensi gelombang'],
                correctIndex: 0,
                explanation: 'α adalah konstanta difusivitas termal (thermal diffusivity).'
            }
        ]
    },
    {
        id: 'pde-4-wave',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Persamaan Gelombang (Wave Equation)',
        subtitle: 'Getaran senar gitar u_tt = c² u_xx & solusi d\'Alembert',
        duration: '30 Menit',
        labId: 'lab-pde-wave',
        labTitle: 'Simulator Gelombang Senar Berdiri (Harmonik n)',
        labDesc: 'Pilih mode harmonik n (1, 2, 3) dan geser waktu t untuk melihat simpul-simpul diam (nodes) pada getaran senar.',
        summary: 'Berbeda dengan panas yang meluruh, Persamaan Gelombang mempertahankan energinya dan bergetar bolak-balik membentuk nada harmonik.',
        sections: [
            {
                heading: '1. Persamaan Gelombang & Solusi d\'Alembert',
                body: `
                    <p>Untuk senar bergetar dengan kecepatan rambat gelombang $c$, persamaannya adalah $u_{tt} = c^2 u_{xx}$. Solusi umum <strong>d'Alembert</strong> pada domain tak hingga adalah gabungan gelombang berjalan ke kanan dan ke kiri:</p>
                    <div class="formula-box">
                        $$u(x, t) = f(x - ct) + g(x + ct)$$
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam solusi d\'Alembert u(x, t) = f(x - ct) + g(x + ct), suku f(x - ct) menggambarkan...',
                clue: 'Agar nilai $x - ct$ tetap konstan saat $t$ bertambah, $x$ harus bergerak ke kanan ($x = ct$).',
                options: [
                    'Gelombang yang merambat ke kanan dengan kecepatan c',
                    'Gelombang yang merambat ke kiri',
                    'Gelombang diam',
                    'Peluruhan suhu'
                ],
                correctIndex: 0,
                explanation: 'f(x - ct) adalah profil gelombang yang bergerak ke arah x positif (kanan) dengan laju c.'
            },
            {
                question: 'Jika senar gitar sepanjang L = 1 bergetar pada mode harmonik ke-2 (sin(2πx)), ada berapa titik simpul (node) yang diam di bagian tengah (0 < x < 1)?',
                clue: 'Selesaikan $\\sin(2\\pi x) = 0$ di dalam $(0, 1)$, yaitu saat $2x = 1 \\Rightarrow x = 0{,}5$.',
                options: ['0 titik', '1 titik (di tengah x = 0,5)', '2 titik', '3 titik'],
                correctIndex: 1,
                explanation: 'sin(2πx) bernilai 0 di tengah senar x = 0,5 (1 simpul dalam).'
            },
            {
                question: 'Apa arti konstanta c pada Persamaan Gelombang u_tt = c² u_xx?',
                clue: 'Menentukan seberapa cepat gangguan merambat sepanjang senar.',
                options: ['Kecepatan rambat gelombang', 'Suhu awal', 'Kapasitas panas', 'Massa total'],
                correctIndex: 0,
                explanation: 'c = √(T/ρ) adalah kecepatan rambat gelombang.'
            }
        ]
    },
    {
        id: 'pde-5-laplace',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Persamaan Laplace & Kesetimbangan (Steady-State)',
        subtitle: '∇²u = 0, suhu pelat 2D stabil, & Sifat Nilai Rata-Rata',
        duration: '30 Menit',
        labId: 'lab-pde-laplace',
        labTitle: 'Simulator Suhu Steady-State Pelat 2D',
        labDesc: 'Lihat peta panas pelat persegi 2D dengan sisi atas dipanaskan 100° dan tiga sisi lainnya 0°.',
        summary: 'Persamaan Laplace ∇²u = 0 adalah model kesetimbangan: tidak ada lagi perubahan terhadap waktu, sehingga suhu setiap titik tepat sama dengan rata-rata tetangganya.',
        sections: [
            {
                heading: '1. Persamaan Laplace ∇²u = 0 & Prinsip Maksimum',
                body: `
                    <p>Saat sistem panas mencapai kondisi stabil ($u_t = 0$), Persamaan Panas menjadi <strong>Persamaan Laplace</strong>: $u_{xx} + u_{yy} = 0$. Akibatnya berlaku <strong>Prinsip Maksimum</strong>: suhu tertinggi dan terendah pada pelat pasti berada di <em>tepi batas</em>, bukan di tengah pelat (jika tidak ada pemanas internal)!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika suhu di seluruh tepi pelat logam dijaga antara 20°C hingga 80°C dan telah mencapai kondisi steady-state Laplace (∇²u = 0), mungkinkah ada titik di tengah pelat yang suhunya 95°C (tanpa sumber panas internal)?',
                clue: 'Ingat Prinsip Maksimum & Sifat Nilai Rata-Rata fungsi harmonik.',
                options: [
                    'Tidak mungkin, suhu maksimum dan minimum pasti berada di tepi batas',
                    'Sangat mungkin',
                    'Pasti 100°C di tengah',
                    'Selalu 0°C'
                ],
                correctIndex: 0,
                explanation: 'Menurut Prinsip Maksimum fungsi harmonik, nilai ekstrem tidak boleh berada di interior domain.'
            },
            {
                question: 'Persamaan Laplace ∇²u = 0 dapat diperoleh sebagai kasus khusus dari Persamaan Panas u_t = α ∇²u ketika...',
                clue: 'Kondisi steady-state berarti tidak ada lagi perubahan suhu terhadap waktu.',
                options: ['u_t = 0 (kondisi tunak/stabil)', 'α = 0', 't = 0', 'u = 0'],
                correctIndex: 0,
                explanation: 'Saat sistem tunak (steady-state), u_t = 0 sehingga α ∇²u = 0 ⇒ ∇²u = 0.'
            },
            {
                question: 'Fungsi yang memenuhi Persamaan Laplace ∇²u = 0 disebut...',
                clue: 'Sama seperti bagian real dan imajiner fungsi analitik kompleks.',
                options: ['Fungsi Harmonik', 'Fungsi Diskrit', 'Fungsi Tangga', 'Fungsi Tak Kontinu'],
                correctIndex: 0,
                explanation: 'Setiap fungsi kelas C² yang memenuhi ∇²u = 0 disebut fungsi harmonik.'
            }
        ]
    },
    {
        id: 'pde-6-fdm',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Transformasi Fourier & Metode Beda Hingga (FDM)',
        subtitle: 'Diskritisasi grid PDE komputer & Stencil 5-Titik Laplace',
        duration: '30 Menit',
        labId: 'lab-pde-fdm',
        labTitle: 'Simulator Stencil 5-Titik Laplace (Rata-rata Tetangga)',
        labDesc: 'Ubah suhu 4 titik tetangga (Atas, Bawah, Kiri, Kanan) untuk melihat bagaimana FDM menghitung suhu titik tengah sebagai rata-rata keempatnya.',
        summary: 'Di industri teknik dan keuangan (seperti Black-Scholes PDE), PDE diselesaikan secara numerik di komputer menggunakan Metode Beda Hingga (Finite Difference Method).',
        sections: [
            {
                heading: '1. Diskritisasi Turunan Kedua & Stencil 5-Titik',
                body: `
                    <p>Dengan mengganti turunan kedua dengan selisih nilai grid berjarak $h$: $u_{xx} \\approx \\frac{u_{i+1,j} - 2u_{i,j} + u_{i-1,j}}{h^2}$, maka Persamaan Laplace $u_{xx} + u_{yy} = 0$ berubah menjadi aturan super sederhana untuk komputer:</p>
                    <div class="formula-box">
                        $$u_{i,j} = \\frac{u_{i+1,j} + u_{i-1,j} + u_{i,j+1} + u_{i,j-1}}{4}$$
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam Metode Beda Hingga (FDM) untuk Persamaan Laplace 2D, jika suhu 4 titik tetangga di sekitar titik (i,j) adalah 20°, 40°, 60°, dan 80°, berapakah taksiran suhu di titik tengah u_{i,j}?',
                clue: 'Hitung rata-rata dari keempat tetangganya: $(20 + 40 + 60 + 80) / 4$.',
                options: ['40°', '50°', '60°', '200°'],
                correctIndex: 1,
                explanation: '(20 + 40 + 60 + 80) / 4 = 200 / 4 = 50°.'
            },
            {
                question: 'Rumus beda hingga pusat (central difference) untuk mengaproksimasi turunan kedua u\'\'(x) dengan jarak grid h adalah...',
                clue: 'Melibatkan titik kiri $(x-h)$, titik tengah $(x)$, dan titik kanan $(x+h)$.',
                options: [
                    '(u(x+h) - u(x)) / h',
                    '(u(x+h) - 2u(x) + u(x-h)) / h²',
                    '(u(x+h) + u(x-h)) / 2',
                    'u(x) / h²'
                ],
                correctIndex: 1,
                explanation: 'Aproksimasi orde-2 untuk u\'\'(x) adalah (u(x+h) - 2u(x) + u(x-h)) / h².'
            },
            {
                question: 'Untuk domain tak hingga (-∞, ∞) yang tidak periodik, alat analisis lanjutan yang menggantikan Deret Fourier adalah...',
                clue: 'Mengubah penjumlahan diskrit menjadi integral kontinu.',
                options: ['Transformasi Fourier', 'Aturan Cramer', 'Uji Ratio', 'Teorema Lagrange'],
                correctIndex: 0,
                explanation: 'Transformasi Fourier memperluas Deret Fourier ke fungsi non-periodik pada (-∞, ∞).'
            }
        ]
    }
];
