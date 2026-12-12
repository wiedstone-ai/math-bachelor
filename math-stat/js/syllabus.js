/**
 * syllabus.js — Silabus Lengkap Statistika Matematika (Mathematical Statistics)
 * Mencakup: Deret Taylor/Maclaurin, Densitas (PDF/CDF), Pembangkit Momen (MGF),
 * Keluarga Distribusi, Transformasi Jacobian, Estimasi MLE/MoM, & Uji Hipotesis.
 */

export const SYLLABUS = [
    {
        id: 'ms-1-taylor',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Deret Taylor & Maclaurin untuk Statistika',
        subtitle: 'Menghampiri fungsi rumit menjadi polinomial sederhana & dasar MGF',
        duration: '25 Menit',
        labId: 'lab-ms-taylor',
        labTitle: 'Simulator Aproksimasi Deret Maclaurin eˣ',
        labDesc: 'Geser orde polinomial (N = 1 sampai 7) untuk melihat bagaimana penjumlahan suku pangkat sederhana meniru kurva eksponensial eˣ dengan sangat presisi.',
        summary: 'Mengapa kalkulus deret pangkat wajib dikuasai sebelum belajar statistika matematika? Karena fungsi eksponensial, logaritma, dan pembangkit momen semuanya berdiri di atas Deret Taylor.',
        sections: [
            {
                heading: '1. Intuisi Deret Taylor & Maclaurin',
                body: `
                    <p>Fungsi seperti $e^x$ atau $\\ln(1+x)$ sulit dihitung langsung secara aljabar. <strong>Deret Taylor</strong> mengubah fungsi lengkung yang rumit di sekitar titik $a$ menjadi penjumlahan polinomial biasa ($c_0 + c_1 x + c_2 x^2 + \\dots$). Jika titik pusatnya $a = 0$, namanya disebut <strong>Deret Maclaurin</strong>.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Deret Taylor &amp; Maclaurin</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan Anda melihat jalan berliku dari atas. Jika Anda hanya menaksir arah jalan dengan garis lurus (orde 1), tebakannya cuma akurat di dekat titik berdiri Anda. Jika Anda menambahkan kelengkungan parabola (orde 2), lalu kubik (orde 3), kurva tiruannya makin lama makin persis mengikuti jalan aslinya!</p>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!} x^n \\quad \\Longrightarrow \\quad e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Deret Maclaurin (bolak-balik: aproksimasi $e^x$ &amp; mengenali deret balik ke fungsi)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menaksir Nilai $e^{0{,}2}$ dengan Orde-2:</strong><br>
                                $e^{0{,}2} \\approx 1 + 0{,}2 + \\frac{(0{,}2)^2}{2} = 1 + 0{,}2 + 0{,}02 = \\mathbf{1{,}22}$ (nilai asli $e^{0{,}2} \\approx 1{,}2214$, sangat dekat!).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Menyederhanakan Deret Tak Hingga menjadi Fungsi:</strong><br>
                                Dalam pembuktian distribusi Poisson, sering muncul deret: $1 + \\lambda + \\frac{\\lambda^2}{2!} + \\frac{\\lambda^3}{3!} + \\cdots$. Karena polanya persis Deret Maclaurin dengan $x = \\lambda$, deret panjang ini langsung diringkas menjadi $\\mathbf{e^{\\lambda}}$!
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Ekspansi Logaritma & Metode Delta (Aproksimasi Varians)',
                body: `
                    <p>Dua deret lain yang sering dipakai di statistika adalah ekspansi $\\ln(1+x) \\approx x - \\frac{x^2}{2}$ (untuk $|x| < 1$) dan aproksimasi Taylor orde-1 untuk menaksir rata-rata dan varians fungsi acak $g(X)$ (disebut <strong>Delta Method</strong>):</p>
                    <div class="formula-box">
                        $$E[g(X)] \\approx g(\\mu), \\qquad \\text{Var}(g(X)) \\approx \\left[g'(\\mu)\\right]^2 \\text{Var}(X)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Delta Method (bolak-balik: cari Varians $g(X)$ &amp; cari Varians $X$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menaksir Varians Fungsi $g(X) = X^2$:</strong><br>
                                Jika $\\mu = E[X] = 5$ dan $\\text{Var}(X) = 0{,}4$. Turunan $g'(x) = 2x$, sehingga $g'(5) = 10$.<br>
                                $\\text{Var}(X^2) \\approx (10)^2 \\times 0{,}4 = 100 \\times 0{,}4 = \\mathbf{40}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari $\\text{Var}(X)$ dari $\\text{Var}(\\ln X)$:</strong><br>
                                Diketahui $\\mu = E[X] = 10$ dan $\\text{Var}(\\ln X) \\approx 0{,}04$. Karena $g'(x) = 1/x \\Rightarrow g'(10) = 0{,}1$, maka:<br>
                                $0{,}04 \\approx (0{,}1)^2 \\text{Var}(X) \\Rightarrow \\text{Var}(X) \\approx \\frac{0{,}04}{0{,}01} = \\mathbf{4}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Apa syarat utama agar suatu Deret Taylor disebut secara khusus sebagai Deret Maclaurin?',
                clue: 'Deret Maclaurin adalah kasus khusus Deret Taylor yang diekspansi di sekitar titik nol ($a = ?$).',
                options: [
                    'Diekspansi di sekitar titik pusat a = 0',
                    'Hanya memiliki 2 suku saja',
                    'Hanya berlaku untuk bilangan bulat positif',
                    'Tidak menggunakan turunan sama sekali'
                ],
                correctIndex: 0,
                explanation: 'Deret Maclaurin adalah Deret Taylor yang berpusat di titik a = 0.'
            },
            {
                question: 'Bentuk ringkas dari deret tak hingga 1 + 2t + (2t)²/2! + (2t)³/3! + ... adalah...',
                clue: 'Cocokkan dengan deret Maclaurin $e^x = 1 + x + x^2/2! + x^3/3! + \\dots$ dengan mengganti $x = 2t$.',
                options: ['ln(1 + 2t)', 'e^(2t)', '1 / (1 - 2t)', '(1 + t)²'],
                correctIndex: 1,
                explanation: 'Dengan substitusi x = 2t ke dalam deret Maclaurin eˣ, deret tersebut sama persis dengan e^(2t).'
            },
            {
                question: 'Dengan aproksimasi Maclaurin orde-2 untuk eˣ ≈ 1 + x + x²/2, berapakah taksiran nilai e^(0,1)?',
                clue: 'Substitusikan $x = 0{,}1$ ke $1 + x + x^2 / 2$.',
                options: ['1,100', '1,105', '1,200', '1,050'],
                correctIndex: 1,
                explanation: '1 + 0,1 + (0,1)²/2 = 1 + 0,1 + 0,005 = 1,105.'
            }
        ]
    },
    {
        id: 'ms-2-pdf',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Fungsi Densitas (PDF), CDF, & Ekspektasi Integral',
        subtitle: 'Cara menghitung peluang variabel kontinu sebagai luas daerah di bawah kurva',
        duration: '25 Menit',
        labId: 'lab-ms-pdfcdf',
        labTitle: 'Visualizer PDF (Luas Area) vs CDF F(x)',
        labDesc: 'Geser batas bawah (a) dan batas atas (b) pada kurva densitas untuk melihat bagaimana peluang P(a ≤ X ≤ b) adalah luas daerah di bawah kurva PDF.',
        summary: 'Pada variabel kontinu (seperti waktu tunggu atau tinggi badan), peluang tepat di satu titik adalah nol; peluang hanya ada pada suatu rentang interval.',
        sections: [
            {
                heading: '1. Fungsi Densitas Peluang (PDF) & CDF',
                body: `
                    <p>Untuk variabel acak kontinu $X$, kurvanya disebut <strong>Probability Density Function (PDF)</strong> $f(x)$. Peluang bahwa $X$ jatuh di antara $a$ dan $b$ adalah <strong>luas area</strong> di bawah kurva $f(x)$:</p>
                    <div class="formula-box">
                        $$P(a \\le X \\le b) = \\int_{a}^{b} f(x)\\,dx, \\qquad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh sederhana PDF vs CDF (bolak-balik: cari Konstanta $c$ &amp; cari Peluang)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Konstanta Normalisasi ($c$):</strong><br>
                                Misal $f(x) = c x$ untuk $0 \\le x \\le 2$ (dan 0 di luar itu). Agar sah sebagai PDF, total luasnya harus 1:<br>
                                $\\int_0^2 c x \\, dx = c \\left[\\frac{x^2}{2}\\right]_0^2 = 2c = 1 \\Rightarrow c = \\mathbf{0{,}5}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Mencari CDF $F(x)$ &amp; Peluang $P(X \\le 1)$:</strong><br>
                                $F(x) = \\int_0^x 0{,}5 t\\,dt = 0{,}25 x^2$. Jadi $P(X \\le 1) = F(1) = 0{,}25(1)^2 = \\mathbf{0{,}25}$ (25%).
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Kuantil / Median ($m$):</strong><br>
                                Pada nilai $m$ berapakah peluang kumulatif mencapai tepat 50% ($F(m) = 0{,}5$)?<br>
                                $0{,}25 m^2 = 0{,}5 \\Rightarrow m^2 = 2 \\Rightarrow m = \\sqrt{2} \\approx \\mathbf{1{,}414}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Ekspektasi & Varians dalam Bentuk Integral',
                body: `
                    <p>Jika di variabel diskrit kita menjumlahkan dengan $\\sum$, di variabel kontinu kita menjumlahkan secara mulus dengan integral $\\int$:</p>
                    <div class="formula-box">
                        $$E[X] = \\int_{-\\infty}^{\\infty} x f(x)\\,dx, \\qquad \\text{Var}(X) = E[X^2] - (E[X])^2$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung $E[X]$ untuk $f(x) = 0{,}5x$ pada $[0, 2]$</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                $E[X] = \\int_0^2 x (0{,}5 x)\\,dx = 0{,}5 \\left[\\frac{x^3}{3}\\right]_0^2 = 0{,}5 \\times \\frac{8}{3} = \\frac{4}{3} \\approx \\mathbf{1{,}333}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Pada variabel acak kontinu X, berapakah nilai peluang tepat di satu titik tunggal P(X = 5)?',
                clue: 'Garis vertikal di satu titik saja tidak memiliki lebar, sehingga luas daerahnya adalah...',
                options: ['0', '0,5', '1', 'Sama dengan f(5)'],
                correctIndex: 0,
                explanation: 'Pada distribusi kontinu, peluang merupakan luas daerah di bawah kurva. Satu titik memiliki lebar nol, sehingga P(X = 5) = 0.'
            },
            {
                question: 'Diketahui PDF f(x) = k untuk 0 ≤ x ≤ 4 (distribusi seragam). Berapakah nilai konstanta k agar f(x) sah sebagai PDF?',
                clue: 'Total luas persegi panjang dari 0 sampai 4 dengan tinggi $k$ harus sama dengan 1 ($4 \\times k = 1$).',
                options: ['4', '0,5', '0,25', '1'],
                correctIndex: 2,
                explanation: '∫₀⁴ k dx = 4k = 1, sehingga k = 1/4 = 0,25.'
            },
            {
                question: 'Hubungan kalkulus antara CDF F(x) dan PDF f(x) adalah...',
                clue: 'CDF adalah integral dari PDF, sehingga kebalikannya: PDF adalah ... dari CDF.',
                options: [
                    'f(x) adalah turunan pertama dari F(x)',
                    'F(x) adalah turunan dari f(x)',
                    'f(x) = 1 - F(x)',
                    'Keduanya tidak saling berhubungan'
                ],
                correctIndex: 0,
                explanation: 'Berdasarkan Teorema Dasar Kalkulus, karena F(x) = ∫₋∞ˣ f(t) dt, maka f(x) = dF(x)/dx.'
            }
        ]
    },
    {
        id: 'ms-3-mgf',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Fungsi Pembangkit Momen (MGF) & Momen Tingkat Tinggi',
        subtitle: 'Mesin pembuat rata-rata, varians, & identitas unik distribusi',
        duration: '30 Menit',
        labId: 'lab-ms-mgf',
        labTitle: 'Simulator Fungsi Pembangkit Momen M_X(t)',
        labDesc: 'Lihat bagaimana kemiringan (turunan ke-1) di t=0 menghasilkan Mean E[X] dan kelengkungan (turunan ke-2) menghasilkan E[X²].',
        summary: 'MGF bekerja seperti "sidik jari" distribusi sekaligus mesin praktis untuk mencari momen (rata-rata, varians, skewness, kurtosis) hanya dengan menurunkan fungsi.',
        sections: [
            {
                heading: '1. Definisi Fungsi Pembangkit Momen (MGF)',
                body: `
                    <p><strong>Moment Generating Function (MGF)</strong> dari variabel acak $X$ didefinisikan sebagai nilai harapan dari $e^{tX}$:</p>
                    <div class="formula-box">
                        $$M_X(t) = E[e^{tX}] = 1 + t E[X] + \\frac{t^2}{2!} E[X^2] + \\frac{t^3}{3!} E[X^3] + \\cdots$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk melihat hubungan ajaib MGF dengan Deret Maclaurin!</summary>
                        <div class="spoiler-body">
                            <p>Lihat rumus di atas: jika $e^{tX}$ diuraikan dengan Deret Maclaurin, koefisien di depan $\\frac{t^n}{n!}$ adalah <strong>momen ke-$n$</strong> ($E[X^n]$)! Karena itu, untuk mencari momen ke-$n$, cukup turunkan $M_X(t)$ sebanyak $n$ kali lalu masukkan $t = 0$:</p>
                            <div class="formula-box">$$E[X] = M'_X(0), \\qquad E[X^2] = M''_X(0)$$</div>
                        </div>
                    </details>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal MGF (bolak-balik: cari Momen dari MGF &amp; kenali Distribusi dari MGF)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Mean &amp; Varians dari MGF:</strong><br>
                                Diketahui $M_X(t) = e^{3t + 2t^2}$.<br>
                                • Turunan ke-1: $M'_X(t) = (3 + 4t)e^{3t + 2t^2} \\Rightarrow E[X] = M'_X(0) = \\mathbf{3}$.<br>
                                • Turunan ke-2: $M''_X(t) = 4e^{3t+2t^2} + (3+4t)^2 e^{3t+2t^2} \\Rightarrow E[X^2] = M''_X(0) = 4 + 9 = 13$.<br>
                                • Varians: $\\text{Var}(X) = 13 - 3^2 = \\mathbf{4}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mengenali Distribusi dari MGF-nya (Sifat Unik):</strong><br>
                                Karena MGF distribusi Normal $\\mathcal{N}(\\mu, \\sigma^2)$ adalah $e^{\\mu t + \\frac{1}{2}\\sigma^2 t^2}$, maka dari $M_X(t) = e^{3t + 2t^2}$ kita langsung tahu bahwa $X \\sim \\mathcal{N}(\\mu=3, \\sigma^2=4)$!
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Sifat Penjumlahan Variabel Saling Bebas',
                body: `
                    <p>Jika $X$ dan $Y$ saling bebas, maka MGF dari jumlah $Z = X + Y$ tinggal <strong>dikalikan</strong>: $M_{X+Y}(t) = M_X(t) \\cdot M_Y(t)$. Inilah cara termudah membuktikan bahwa jumlah dua distribusi Normal tetap berdistribusi Normal!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Bagaimana cara mendapatkan nilai momen kedua E[X²] dari sebuah Fungsi Pembangkit Momen M_X(t)?',
                clue: 'Momen ke-1 didapat dari turunan pertama di $t=0$. Momen ke-2 didapat dari turunan ke-... di $t=0$.',
                options: [
                    'Menurunkan M_X(t) dua kali lalu memasukkan t = 0',
                    'Mengintegralkan M_X(t) dari 0 sampai 1',
                    'Memasukkan t = 2 ke M_X(t)',
                    'Mengkuadratkan M_X(0)'
                ],
                correctIndex: 0,
                explanation: 'Momen ke-n adalah turunan ke-n dari M_X(t) yang dievaluasi pada t = 0: E[Xⁿ] = M_X^(n)(0).'
            },
            {
                question: 'Diketahui MGF suatu variabel acak adalah M_X(t) = e^(5t + 4,5t²). Berapakah nilai rata-rata (μ) dan varians (σ²) distribusinya?',
                clue: 'Cocokkan dengan rumus MGF distribusi Normal: $\\exp(\\mu t + \\frac{1}{2}\\sigma^2 t^2)$. Perhatikan bahwa $\\frac{1}{2}\\sigma^2 = 4{,}5$.',
                options: ['μ = 5, σ² = 4,5', 'μ = 5, σ² = 9', 'μ = 4,5, σ² = 5', 'μ = 10, σ² = 9'],
                correctIndex: 1,
                explanation: 'μ = 5 dan (1/2)σ² = 4,5 sehingga σ² = 9.'
            },
            {
                question: 'Jika X dan Y saling bebas, berapakah MGF dari Z = X + Y?',
                clue: 'Karena $e^{t(X+Y)} = e^{tX} \\cdot e^{tY}$ dan keduanya saling bebas, ekspektasinya bisa dipisah menjadi perkalian.',
                options: ['M_X(t) + M_Y(t)', 'M_X(t) · M_Y(t)', 'M_X(t) / M_Y(t)', 'M_X(t) - M_Y(t)'],
                correctIndex: 1,
                explanation: 'M_{X+Y}(t) = E[e^{tX} e^{tY}] = E[e^{tX}] · E[e^{tY}] = M_X(t) · M_Y(t).'
            }
        ]
    },
    {
        id: 'ms-4-families',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Keluarga Distribusi Diskrit & Kontinu Utama',
        subtitle: 'Eksponensial, Gamma, Chi-Square (χ²), Student-t, & Normal',
        duration: '30 Menit',
        labId: 'lab-ms-families',
        labTitle: 'Penjelajah Keluarga Distribusi Kontinu',
        labDesc: 'Bandingkan bentuk kurva PDF Eksponensial, Gamma, Chi-Square (χ²), dan Normal dengan mengubah parameternya secara real-time.',
        summary: 'Mengenal keluarga distribusi kontinu paling penting dalam statistika matematika beserta hubungan erat di antara mereka.',
        sections: [
            {
                heading: '1. Distribusi Eksponensial & Sifat Tanpa Ingatan',
                body: `
                    <p>Jika Poisson menghitung <em>berapa banyak</em> kejadian per jam, <strong>Distribusi Eksponensial</strong> $\\text{Exp}(\\lambda)$ mengukur <em>berapa lama waktu tunggu</em> hingga kejadian berikutnya muncul:</p>
                    <div class="formula-box">
                        $$f(x) = \\lambda e^{-\\lambda x} \\; (x \\ge 0), \\qquad E[X] = \\frac{1}{\\lambda}, \\qquad \\text{Var}(X) = \\frac{1}{\\lambda^2}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Eksponensial (bolak-balik: cari Rata-rata Waktu Tunggu &amp; cari Laju $\\lambda$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Peluang Menunggu Lebih dari $t$:</strong><br>
                                Rata-rata pelanggan datang setiap 5 menit ($E[X] = 5 \\Rightarrow \\lambda = 1/5 = 0{,}2$). Peluang menunggu lebih dari 5 menit = $P(X > 5) = e^{-0{,}2 \\times 5} = e^{-1} \\approx \\mathbf{0{,}368}$ (36,8%).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Laju $\\lambda$ dari Waktu Tunggu:</strong><br>
                                Jika rata-rata waktu antar-kerusakan lampu adalah $E[X] = 1.000$ jam, maka laju kerusakannya $\\lambda = \\frac{1}{1.000} = \\mathbf{0{,}001 \\text{ per jam}}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Keluarga Gamma, Chi-Square (χ²), & Student-t',
                body: `
                    <ul>
                        <li><strong>Distribusi Gamma $\\text{Gamma}(\\alpha, \\lambda)$:</strong> Waktu tunggu hingga kejadian ke-$\\alpha$ muncul (jika $\\alpha = 1$, ia menjadi Eksponensial).</li>
                        <li><strong>Chi-Square ($\\chi^2_k$):</strong> Kasus khusus Gamma yang muncul saat menjumlahkan kuadrat dari $k$ variabel Normal Standar: $Z_1^2 + \\dots + Z_k^2 \\sim \\chi^2_k$. Dipakai untuk uji varians &amp; <em>goodness-of-fit</em>.</li>
                        <li><strong>Student-$t$:</strong> Mirip kurva Normal tetapi berekor lebih tebal; dipakai saat ukuran sampel kecil dan varians populasi tidak diketahui.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika waktu tunggu antar kedatangan bus mengikuti distribusi Eksponensial dengan laju λ = 0,1 bus per menit, berapa rata-rata waktu tunggu (E[X])?',
                clue: 'Gunakan rumus $E[X] = 1 / \\lambda$.',
                options: ['0,1 menit', '5 menit', '10 menit', '100 menit'],
                correctIndex: 2,
                explanation: 'E[X] = 1 / λ = 1 / 0,1 = 10 menit.'
            },
            {
                question: 'Jika Z₁, Z₂, Z₃ saling bebas dan masing-masing berdistribusi Normal Standar N(0, 1), maka jumlah kuadratnya Z₁² + Z₂² + Z₃² berdistribusi...',
                clue: 'Penjumlahan kuadrat $k$ variabel Normal Standar membentuk distribusi yang sering dipakai untuk uji varians.',
                options: ['Poisson(3)', 'Chi-Square dengan derajat bebas 3 (χ²₃)', 'Eksponensial(3)', 'Binomial(3, 0,5)'],
                correctIndex: 1,
                explanation: 'Jumlah kuadrat k variabel Normal Standar independen berdistribusi Chi-Square dengan derajat bebas k.'
            },
            {
                question: 'Distribusi apakah yang merupakan bentuk khusus dari distribusi Gamma saat parameter bentuknya α = 1?',
                clue: 'Waktu tunggu hingga kejadian ke-1 muncul.',
                options: ['Distribusi Normal', 'Distribusi Eksponensial', 'Distribusi Binomial', 'Distribusi Uniform'],
                correctIndex: 1,
                explanation: 'Gamma(1, λ) identik dengan distribusi Eksponensial(λ).'
            }
        ]
    },
    {
        id: 'ms-5-joint',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Distribusi Multivariat & Transformasi Jacobian',
        subtitle: 'Joint PDF, Distribusi Marginal, Kovarians, & Change of Variables',
        duration: '35 Menit',
        labId: 'lab-ms-joint',
        labTitle: 'Visualisasi Distribusi Bivariat Normal (Korelasi ρ)',
        labDesc: 'Geser nilai korelasi ρ dari -0,9 hingga +0,9 untuk melihat bagaimana sebaran dua variabel acak (X, Y) membentuk elips miring.',
        summary: 'Ketika kita mengamati dua variabel atau lebih sekaligus (misal tinggi & berat badan, atau dua aset), kita membutuhkan Joint PDF dan teknik transformasi Jacobian.',
        sections: [
            {
                heading: '1. Joint PDF, Marginal, & Kovarians',
                body: `
                    <p><strong>Joint PDF</strong> $f_{X,Y}(x, y)$ menggambarkan kepadatan peluang dua variabel sekaligus. Untuk mendapatkan distribusi $X$ saja (<strong>Marginal PDF</strong>), kita integralkan seluruh nilai $y$:</p>
                    <div class="formula-box">
                        $$f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x, y)\\,dy, \\qquad \\text{Cov}(X, Y) = E[XY] - E[X]E[Y]$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Marginal PDF &amp; Kovarians (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Marginal $f_X(x)$:</strong><br>
                                Misal $f(x, y) = x + y$ pada $0 \\le x \\le 1, 0 \\le y \\le 1$.<br>
                                $f_X(x) = \\int_0^1 (x + y)\\,dy = \\left[xy + \\frac{y^2}{2}\\right]_0^1 = \\mathbf{x + 0{,}5}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Mencari Korelasi $\\rho$ dari Kovarians:</strong><br>
                                Jika $\\text{Cov}(X,Y) = 6$, $\\sigma_X = 3$, dan $\\sigma_Y = 4$, maka $\\rho = \\frac{\\text{Cov}(X,Y)}{\\sigma_X \\sigma_Y} = \\frac{6}{3 \\times 4} = \\mathbf{0{,}5}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Transformasi Variabel (Teknik Jacobian)',
                body: `
                    <p>Jika kita tahu PDF dari $X$, bagaimana mencari PDF dari variabel baru $Y = g(X)$? Karena perubahan skala mengubah lebar interval, kita harus mengalikan dengan faktor peregangan turunan (<strong>Jacobian</strong>):</p>
                    <div class="formula-box">
                        $$f_Y(y) = f_X(g^{-1}(y)) \\cdot \\left|\\frac{dx}{dy}\\right|$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Transformasi Jacobian ($Y = 2X + 1$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Misal $X \\sim \\text{Uniform}(0, 1)$ sehingga $f_X(x) = 1$, dan kita buat $Y = 2X + 1$ (rentangnya menjadi $[1, 3]$).<br>
                                Inversnya: $x = \\frac{y - 1}{2}$, sehingga $\\left|\\frac{dx}{dy}\\right| = \\frac{1}{2}$.<br>
                                Jadi $f_Y(y) = 1 \\times \\frac{1}{2} = \\mathbf{0{,}5}$ pada $[1, 3]$ (total luas $2 \\times 0{,}5 = 1$, tepat!).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Bagaimana cara mendapatkan distribusi marginal f_X(x) dari sebuah Joint PDF f_{X,Y}(x, y)?',
                clue: 'Untuk menyisakan $x$ saja, kita "menjumlahkan/mengintegralkan" seluruh kemungkinan nilai $y$.',
                options: [
                    'Mengintegralkan f_{X,Y}(x, y) terhadap y dari -∞ sampai ∞',
                    'Menurunkan f_{X,Y}(x, y) terhadap x',
                    'Mengalikan f_{X,Y} dengan y',
                    'Memasukkan x = 0'
                ],
                correctIndex: 0,
                explanation: 'Distribusi marginal X diperoleh dengan mengintegralkan Joint PDF terhadap seluruh rentang y.'
            },
            {
                question: 'Dalam teknik transformasi variabel Y = g(X), mengapa kita wajib mengalikan dengan nilai mutlak |dx/dy| (Jacobian)?',
                clue: 'Saat sumbu $X$ diregangkan atau dipersempit menjadi $Y$, tingginya harus disesuaikan agar total luas kurva tetap 1.',
                options: [
                    'Untuk menjaga agar total luas di bawah kurva PDF yang baru tetap sama dengan 1',
                    'Agar nilai Y selalu positif',
                    'Untuk mengubah distribusi kontinu menjadi diskrit',
                    'Agar rata-ratanya menjadi nol'
                ],
                correctIndex: 0,
                explanation: 'Jacobian |dx/dy| mengompensasi peregangan/penyusutan skala sehingga integral PDF baru tetap bernilai 1.'
            },
            {
                question: 'Jika X ~ Uniform(0, 1) dan Y = 5X, berapakah nilai f_Y(y) pada rentang 0 ≤ y ≤ 5?',
                clue: 'Karena $x = y/5$, maka $|dx/dy| = 1/5$. Kalikan dengan $f_X(x) = 1$.',
                options: ['5', '1', '0,2', '0,5'],
                correctIndex: 2,
                explanation: 'f_Y(y) = f_X(y/5) · |1/5| = 1 × 0,2 = 0,2.'
            }
        ]
    },
    {
        id: 'ms-6-mle',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Teori Estimasi: MoM, Maximum Likelihood (MLE), & Bias',
        subtitle: 'Menaksir parameter populasi yang tidak diketahui dari data sampel',
        duration: '35 Menit',
        labId: 'lab-ms-mle',
        labTitle: 'Simulator Kurva Log-Likelihood (MLE)',
        labDesc: 'Geser dugaan parameter μ pada kurva Log-Likelihood untuk melihat bagaimana MLE mencari puncak tertinggi yang paling cocok dengan data sampel.',
        summary: 'Dalam dunia nyata, parameter populasi (seperti rata-rata μ atau peluang p) tidak pernah kita ketahui. Kita menaksirnya dari sampel menggunakan MoM dan MLE.',
        sections: [
            {
                heading: '1. Method of Moments (MoM) vs Maximum Likelihood (MLE)',
                body: `
                    <ul>
                        <li><strong>Method of Moments (MoM):</strong> Menyamakan momen teoretis ($E[X]$) dengan rata-rata sampel ($\\bar{x}$).</li>
                        <li><strong>Maximum Likelihood Estimation (MLE):</strong> Mencari nilai parameter $\\hat{\\theta}$ yang membuat data sampel yang kita amati punya peluang kemunculan paling besar! Biasanya kita memaksimalkan <strong>Log-Likelihood</strong> $\\ell(\\theta) = \\sum \\ln f(x_i | \\theta)$ lalu mencari turunannya $= 0$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal MLE (Lempar Koin &amp; Distribusi Eksponensial)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. MLE Peluang Koin ($p$):</strong><br>
                                Dari 10 lemparan koin, muncul 7 kali Gambar ($k=7, n=10$). Likelihood-nya $L(p) = p^7(1-p)^3$.<br>
                                Turunan $\\frac{d}{dp} \\ln L(p) = \\frac{7}{p} - \\frac{3}{1-p} = 0 \\Rightarrow \\hat{p}_{\\text{MLE}} = \\frac{7}{10} = \\mathbf{0{,}7}$.
                            </div>
                            <div class="example-item">
                                <strong>2. MLE Laju Eksponensial ($\\lambda$):</strong><br>
                                Jika rata-rata waktu tunggu dari sampel adalah $\\bar{x} = 4$ menit, maka taksiran MLE untuk laju $\\hat{\\lambda}_{\\text{MLE}} = \\frac{1}{\\bar{x}} = \\mathbf{0{,}25}$ per menit.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Bias, Konsistensi, & Mean Squared Error (MSE)',
                body: `
                    <p>Sebuah penaksir $\\hat{\\theta}$ disebut <strong>tak bias (unbiased)</strong> jika rata-ratanya tepat mengenai sasaran: $E[\\hat{\\theta}] = \\theta$. Kualitas total penaksir diukur dengan <strong>MSE</strong>:</p>
                    <div class="formula-box">
                        $$\\text{MSE}(\\hat{\\theta}) = \\text{Var}(\\hat{\\theta}) + \\left[\\text{Bias}(\\hat{\\theta})\\right]^2$$
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: 'Apa prinsip utama di balik metode Maximum Likelihood Estimation (MLE)?',
                clue: 'Sesuai namanya: "Maximum Likelihood" = memaksimalkan kemungkinan munculnya data yang kita pegang.',
                options: [
                    'Mencari nilai parameter yang memaksimalkan peluang teramatinya data sampel',
                    'Menyamakan varians sampel dengan nol',
                    'Memilih parameter secara acak dari distribusi Uniform',
                    'Selalu membagi jumlah sampel dengan 2'
                ],
                correctIndex: 0,
                explanation: 'MLE memilih parameter θ̂ yang membuat fungsi likelihood (peluang munculnya data sampel) mencapai nilai maksimum.'
            },
            {
                question: 'Mengapa dalam praktik MLE hampir selalu menggunakan Log-Likelihood (ln L(θ)) dibanding Likelihood L(θ) biasa?',
                clue: 'Logaritma mengubah perkalian banyak angka kecil menjadi penjumlahan yang jauh lebih mudah diturunkan.',
                options: [
                    'Karena logaritma mengubah perkalian menjadi penjumlahan sehingga lebih mudah diturunkan dan stabil secara numerik',
                    'Karena logaritma selalu membuat hasilnya menjadi 1',
                    'Karena L(θ) tidak punya nilai maksimum',
                    'Agar hasilnya selalu negatif'
                ],
                correctIndex: 0,
                explanation: 'Fungsi ln bersifat monoton naik sehingga titik maksimumnya sama dengan L(θ), namun bentuk penjumlahannya jauh lebih mudah diturunkan.'
            },
            {
                question: 'Sebuah penaksir memiliki Varians = 4 dan Bias = 3. Berapakah Mean Squared Error (MSE) dari penaksir tersebut?',
                clue: 'Gunakan rumus $\\text{MSE} = \\text{Var} + \\text{Bias}^2$. Jangan lupa mengkuadratkan Bias-nya!',
                options: ['7', '13', '25', '10'],
                correctIndex: 1,
                explanation: 'MSE = Var + Bias² = 4 + 3² = 4 + 9 = 13.'
            }
        ]
    },
    {
        id: 'ms-7-inference',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Sufficient Statistics & Teori Uji Hipotesis',
        subtitle: 'Statistik Cukup, Error Tipe I & II, Power, & Lemma Neyman-Pearson',
        duration: '35 Menit',
        labId: 'lab-ms-hypothesis',
        labTitle: 'Visualizer Uji Hipotesis (H₀ vs H₁, α & Power)',
        labDesc: 'Geser perbedaan efek dan batas kritis (α) untuk melihat hubungan tarik-ulur antara Error Tipe I (α), Error Tipe II (β), dan Power Uji (1 - β).',
        summary: 'Puncak statistika matematika: bagaimana meringkas seluruh data tanpa kehilangan informasi (Sufficient Statistics) dan merancang uji hipotesis paling kuat (Neyman-Pearson).',
        sections: [
            {
                heading: '1. Sufficient Statistics (Statistik Cukup)',
                body: `
                    <p>Sebuah ringkasan data $T(X)$ disebut <strong>Sufficient Statistic</strong> bagi parameter $\\theta$ jika ia menyimpan <em>seluruh informasi</em> tentang $\\theta$ yang ada di dalam sampel. Setelah kita tahu $T(X)$, data mentah individual tidak lagi memberi informasi tambahan!</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Sufficient Statistic</summary>
                        <div class="spoiler-body">
                            <p>Jika Anda melempar koin 100 kali untuk menaksir peluang $p$, Anda <strong>tidak perlu</strong> menyimpan urutan 100 hasil (G, A, A, G, ...). Anda cukup menyimpan <strong>total jumlah Gambar ($\\sum X_i$)</strong>. Angka jumlah itulah <em>Sufficient Statistic</em> untuk $p$.</p>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Uji Hipotesis, Error Tipe I/II, & Lemma Neyman-Pearson',
                body: `
                    <p>Dalam menguji Hipotesis Nol ($H_0$) melawan Hipotesis Alternatif ($H_1$), ada dua jenis kesalahan:</p>
                    <ul>
                        <li><strong>Error Tipe I ($\\alpha$):</strong> Menolak $H_0$ padahal $H_0$ benar (<em>False Positive</em>).</li>
                        <li><strong>Error Tipe II ($\\beta$):</strong> Gagal menolak $H_0$ padahal $H_1$ benar (<em>False Negative</em>). <strong>Power</strong> uji $= 1 - \\beta$.</li>
                    </ul>
                    <p><strong>Lemma Neyman-Pearson</strong> membuktikan bahwa untuk tingkat $\\alpha$ yang ditetapkan, uji yang memiliki <em>Power</em> paling tinggi adalah <strong>Likelihood Ratio Test</strong>: tolak $H_0$ jika rasio $\\frac{L(\\theta_1)}{L(\\theta_0)} > k$.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Apa arti dari "Sufficient Statistic" T(X) terhadap sebuah parameter θ?',
                clue: 'Ringkasan data tersebut sudah cukup mewakili seluruh sampel tanpa ada informasi tentang $\\theta$ yang terbuang.',
                options: [
                    'Statistik tersebut merangkum seluruh informasi tentang θ yang terkandung dalam sampel',
                    'Statistik tersebut selalu bernilai sama dengan nol',
                    'Ukuran sampelnya harus tepat 30',
                    'Statistik tersebut hanya berlaku untuk data kualitatif'
                ],
                correctIndex: 0,
                explanation: 'Sufficient statistic menangkap seluruh informasi yang relevan mengenai parameter θ sehingga distribusi bersyarat data terhadap T(X) tidak lagi bergantung pada θ.'
            },
            {
                question: 'Jika dalam uji pengadilan H₀ adalah "Terdakwa Tidak Bersalah", maka Error Tipe I (α) terjadi ketika...',
                clue: 'Error Tipe I = Menolak H₀ padahal H₀ sebenarnya benar.',
                options: [
                    'Menghukum orang yang sebenarnya tidak bersalah (menolak H₀ yang benar)',
                    'Membebaskan orang yang sebenarnya bersalah',
                    'Membebaskan orang yang tidak bersalah',
                    'Menghukum orang yang memang bersalah'
                ],
                correctIndex: 0,
                explanation: 'Error Tipe I adalah menolak H₀ (menyatakan bersalah) padahal H₀ benar (terdakwa tidak bersalah).'
            },
            {
                question: 'Jika probabilitas Error Tipe II adalah β = 0,15, berapakah Power (Kekuatan) dari uji hipotesis tersebut?',
                clue: 'Power adalah peluang berhasil mendeteksi efek yang memang ada: $\\text{Power} = 1 - \\beta$.',
                options: ['0,15', '0,85', '0,30', '0,50'],
                correctIndex: 1,
                explanation: 'Power = 1 - β = 1 - 0,15 = 0,85 (85%).'
            }
        ]
    }
];
