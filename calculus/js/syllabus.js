/**
 * syllabus.js — Silabus Lengkap Kalkulus I, II, dan III (9 Tahap)
 * Dilengkapi contoh terapan Geometri, Ekonomi/Finansial, serta Fisika & Teknik,
 * definisi sederhana (spoiler), soal bolak-balik (spoiler), & kuis ber-clue.
 */

export const SYLLABUS = [
    // ==================== KALKULUS I ====================
    {
        id: 'calc-1-limit',
        stage: 1,
        tier: 'Kalkulus I',
        tierColor: 'emerald',
        title: 'Limit, Kekontinuan, & Asimtot',
        subtitle: 'Perilaku fungsi mendekati titik batas & tak hingga',
        duration: '25 Menit',
        labId: 'lab-calc-limit',
        labTitle: 'Simulator Limit Fungsi (Mendekat dari Kiri & Kanan)',
        labDesc: 'Geser nilai x mendekati titik target a=2 untuk melihat bagaimana nilai f(x) = (x² - 4)/(x - 2) mendekati 4 meski berlubang tepat di x=2.',
        summary: 'Fondasi utama Kalkulus I: memahami nilai yang dituju sebuah fungsi saat mendekati suatu titik kritis atau menuju tak hingga.',
        sections: [
            {
                heading: '1. Intuisi Limit, Limit Tak Hingga, & Kekontinuan',
                body: `
                    <p><strong>Limit</strong> $\\lim_{x \\to a} f(x) = L$ artinya: ketika $x$ bergerak makin dekat ke $a$ dari kiri dan kanan, nilai $f(x)$ makin dekat ke $L$. Fungsi disebut <strong>kontinu</strong> jika grafiknya tersambung mulus tanpa lubang atau lompatan.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh Limit di Geometri, Ekonomi/Finansial, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Geometri:</strong> Keliling dan luas lingkaran ($\\pi r^2$) diperoleh sebagai limit dari segi-$n$ beraturan saat jumlah sisi $n \\to \\infty$.</li>
                                <li><strong>Ekonomi/Finansial:</strong> Bunga majemuk kontinu $PV \\cdot e^{rt}$ adalah limit dari $(1 + r/n)^{nt}$ saat frekuensi bunga $n \\to \\infty$.</li>
                                <li><strong>Fisika &amp; Teknik:</strong> Kecepatan sesaat di spidometer adalah limit kecepatan rata-rata saat selang waktu $\\Delta t \\to 0$; pada rangkaian RC, tegangan kapasitor menuju nilai stabil saat $t \\to \\infty$ (asimtot horizontal).</li>
                            </ul>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$\\lim_{x \\to a} f(x) = L, \\qquad \\lim_{n \\to \\infty} \\left(1 + \\frac{r}{n}\\right)^n = e^r$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Limit (bolak-balik: faktorisasi &amp; cari konstanta $k$ agar kontinu)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menghitung Limit Bentuk $0/0$:</strong><br>
                                $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x-3} = 3 + 3 = \\mathbf{6}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari $k$ agar Sinyal Fisika Kontinu di $x=2$:</strong><br>
                                Agar $f(x) = \\begin{cases} 2x + k, & x < 2 \\\\ x^2 + 3, & x \\ge 2 \\end{cases}$ kontinu, samakan kiri &amp; kanan: $2(2) + k = 2^2 + 3 \\Rightarrow k = \\mathbf{3}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah nilai dari lim (x → 2) untuk (x² - 4) / (x - 2)?',
                clue: 'Faktorkan pembilang $x^2 - 4$ menjadi $(x - 2)(x + 2)$, lalu coret $(x - 2)$ sebelum memasukkan $x = 2$.',
                options: ['0', '2', '4', 'Tidak terdefinisi'],
                correctIndex: 2,
                explanation: '(x² - 4)/(x - 2) = x + 2. Saat x → 2, nilainya menjadi 2 + 2 = 4.'
            },
            {
                question: 'Dalam keuangan, ketika frekuensi komponding bunga (n) menuju tak hingga (n → ∞), rumus (1 + r/n)ⁿ konvergen menuju...',
                clue: 'Limit klasik ini menghasilkan bilangan Euler $e$.',
                options: ['r', 'e^r', '1 + r', 'r²'],
                correctIndex: 1,
                explanation: 'lim (n → ∞) (1 + r/n)ⁿ = eʳ (bunga majemuk kontinu).'
            },
            {
                question: 'Agar fungsi f(x) = { 3x + c untuk x < 1; 5 untuk x ≥ 1 } kontinu di x = 1, berapakah nilai c?',
                clue: 'Samakan limit kiri $3(1) + c$ dengan nilai kanan $5$.',
                options: ['1', '2', '3', '5'],
                correctIndex: 1,
                explanation: '3(1) + c = 5 ⇒ c = 2.'
            }
        ]
    },
    {
        id: 'calc-2-deriv',
        stage: 2,
        tier: 'Kalkulus I',
        tierColor: 'emerald',
        title: 'Turunan (Diferensial) & Aturan Rantai',
        subtitle: 'Laju perubahan sesaat, garis singgung, & turunan implisit',
        duration: '30 Menit',
        labId: 'lab-calc-deriv',
        labTitle: 'Simulator Garis Singgung Turunan f\'(x)',
        labDesc: 'Geser titik x pada kurva parabola untuk melihat bagaimana kemiringan garis singgung f\'(x) berubah dari negatif, nol, hingga positif.',
        summary: 'Inti Kalkulus I: mengukur seberapa cepat suatu besaran berubah pada satu titik menggunakan aturan pangkat, perkalian, pembagian, dan aturan rantai.',
        sections: [
            {
                heading: '1. Aturan Turunan & Aturan Rantai (Chain Rule)',
                body: `
                    <p><strong>Turunan ($f'(x) = \\frac{dy}{dx}$)</strong> adalah kemiringan garis singgung kurva di titik $x$. Jika fungsi tersusun $y = f(g(x))$, gunakan <strong>Aturan Rantai</strong>: $\\frac{dy}{dx} = f'(g(x)) \\cdot g'(x)$.</p>
                    <div class="formula-box">
                        $$\\frac{d}{dx}(x^n) = n x^{n-1}, \\qquad \\frac{d}{dx}(e^{kx}) = k e^{kx}, \\qquad \\frac{d}{dx}(\\ln x) = \\frac{1}{x}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh terapan Turunan di Geometri, Ekonomi, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Garis Singgung):</strong><br>
                                Kurva $y = x^2$. Kemiringan garis singgung di $x = 3$ adalah $y'(3) = 2(3) = \\mathbf{6}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi/Finansial (Biaya Marginal):</strong><br>
                                Total biaya $C(q) = 500 + 20q + 0{,}5q^2$. Biaya Marginalnya $MC = C'(q) = 20 + q$. Di $q = 30$, $MC = \\mathbf{50}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Fisika &amp; Teknik (Kinematika &amp; Hukum Newton):</strong><br>
                                Posisi benda $s(t) = 5t^2 + 10t$. Kecepatannya $v(t) = s'(t) = 10t + 10$, dan percepatannya $a(t) = v'(t) = \\mathbf{10 \\text{ m/s}^2}$. Gaya $F = m \\cdot a(t)$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui fungsi biaya C(q) = 1000 + 50q + 2q². Berapakah Biaya Marginal (C\'(q)) saat q = 10 unit?',
                clue: 'Turunkan $C(q)$ terhadap $q$ menjadi $50 + 4q$, lalu masukkan $q = 10$.',
                options: ['50', '70', '90', '120'],
                correctIndex: 2,
                explanation: 'C\'(q) = 50 + 4q. Pada q = 10, C\'(10) = 50 + 40 = 90.'
            },
            {
                question: 'Dalam fisika, jika posisi benda mengikuti s(t) = 3t³ - 2t, berapakah kecepatannya pada t = 2 detik?',
                clue: 'Kecepatan adalah turunan pertama posisi: $v(t) = s\'(t) = 9t^2 - 2$.',
                options: ['34', '16', '18', '36'],
                correctIndex: 0,
                explanation: 'v(2) = 9(2)² - 2 = 36 - 2 = 34.'
            },
            {
                question: 'Menggunakan Aturan Rantai, berapakah turunan pertama dari f(x) = (2x + 1)³?',
                clue: 'Turunkan pangkat luarnya $3(2x+1)^2$, lalu kalikan dengan turunan dalamnya $(2)$.',
                options: ['3(2x + 1)²', '6(2x + 1)²', '2(2x + 1)²', '6(2x + 1)'],
                correctIndex: 1,
                explanation: 'f\'(x) = 3(2x + 1)² · 2 = 6(2x + 1)².'
            }
        ]
    },
    {
        id: 'calc-3-opt',
        stage: 3,
        tier: 'Kalkulus I',
        tierColor: 'emerald',
        title: 'Aplikasi Turunan: Optimasi & Laju Terkait',
        subtitle: 'Maksimum/Minimum, Related Rates, & Aturan L\'Hôpital',
        duration: '30 Menit',
        labId: 'lab-calc-opt',
        labTitle: 'Simulator Optimasi Laba & Luas Maksimum',
        labDesc: 'Geser jumlah produksi q pada kurva laba π(q) untuk melihat bagaimana puncak tercapai tepat saat turunan pertamanya nol.',
        summary: 'Menggunakan turunan untuk memecahkan masalah nyata: mencari laba terbesar, bahan paling hemat, dan menghitung laju perubahan besaran yang saling terhubung.',
        sections: [
            {
                heading: '1. Optimasi (f\'(x) = 0) & Laju Terkait (Related Rates)',
                body: `
                    <p>Titik puncak atau lembah terjadi saat <strong>$f'(x) = 0$</strong>. Cek turunan kedua: $f''(x) < 0$ (Maksimum), $f''(x) > 0$ (Minimum). Selain itu, jika dua besaran saling terikat (misal jari-jari balon $r$ dan volumenya $V$), kita turunkan kedua sisi terhadap waktu $t$ (<strong>Related Rates</strong>).</p>
                    <details class="spoiler">
                        <summary>Klik untuk 3 contoh soal (Geometri, Ekonomi, &amp; Fisika/Teknik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Luas Pagar Maksimal):</strong><br>
                                Pagar 100 m $\\Rightarrow L(x) = x(50 - x) = 50x - x^2$. $L'(x) = 50 - 2x = 0 \\Rightarrow x = \\mathbf{25\\text{ m}}$ (luas maks $625\\text{ m}^2$).
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Laba Maksimal):</strong><br>
                                $\\pi(q) = 80q - q^2 - 50 \\Rightarrow \\pi'(q) = 80 - 2q = 0 \\Rightarrow q = \\mathbf{40\\text{ unit}}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Fisika &amp; Teknik (Laju Terkait Balon Udara):</strong><br>
                                Volume bola $V = \\frac{4}{3}\\pi r^3$. Jika balon dipompa dengan laju $\\frac{dV}{dt} = 100\\text{ cm}^3/\\text{s}$, seberapa cepat jari-jarinya membesar saat $r = 5\\text{ cm}$?<br>
                                $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} \\Rightarrow 100 = 4\\pi (25) \\frac{dr}{dt} \\Rightarrow \\frac{dr}{dt} = \\frac{1}{\\pi} \\approx \\mathbf{0{,}318\\text{ cm/s}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Fungsi keuntungan perusahaan adalah π(q) = 120q - 3q² - 200. Pada produksi q berapakah keuntungan mencapai maksimum?',
                clue: 'Turunkan $\\pi(q)$ dan samakan dengan nol: $120 - 6q = 0$.',
                options: ['10 unit', '20 unit', '40 unit', '60 unit'],
                correctIndex: 1,
                explanation: '120 - 6q = 0 ⇒ q = 20 unit.'
            },
            {
                question: 'Luas lingkaran A = πr². Jika jari-jari lingkaran membesar dengan laju dr/dt = 2 cm/s, berapakah laju pertambahan luasnya (dA/dt) saat r = 5 cm?',
                clue: 'Turunkan terhadap waktu: $\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$, lalu masukkan $r=5$ dan $dr/dt=2$.',
                options: ['10π cm²/s', '20π cm²/s', '25π cm²/s', '5π cm²/s'],
                correctIndex: 1,
                explanation: 'dA/dt = 2π(5)(2) = 20π cm²/s.'
            },
            {
                question: 'Jika f\'(c) = 0 dan turunan keduanya f\'\'(c) > 0, maka titik c adalah...',
                clue: 'Kurva cekung ke atas ($f\'\' > 0$) berbentuk seperti mangkuk/senyuman.',
                options: ['Titik Maksimum Lokal', 'Titik Minimum Lokal', 'Titik Putus', 'Asimtot'],
                correctIndex: 1,
                explanation: 'f\'\'(c) > 0 berarti kurva cekung ke atas, sehingga c adalah titik minimum lokal.'
            }
        ]
    },

    // ==================== KALKULUS II ====================
    {
        id: 'calc-4-integral',
        stage: 4,
        tier: 'Kalkulus II',
        tierColor: 'sky',
        title: 'Integral & Teknik Pengintegralan',
        subtitle: 'Luas Riemann, Teorema Dasar Kalkulus, Substitusi, & Parsial',
        duration: '30 Menit',
        labId: 'lab-calc-integral',
        labTitle: 'Simulator Penjumlahan Riemann (Luas di Bawah Kurva)',
        labDesc: 'Geser jumlah persegi panjang (N = 4 sampai 60) untuk melihat penjumlahan luas mendekati nilai integral tentu.',
        summary: 'Memasuki Kalkulus II: menghitung total akumulasi (luas, jarak, biaya) dan menguasai teknik substitusi serta integral parsial.',
        sections: [
            {
                heading: '1. Integral Tentu, Substitusi, & Integral Parsial',
                body: `
                    <p><strong>Teorema Dasar Kalkulus</strong> menghubungkan integral dengan anti-turunan $F(x)$: $\\int_a^b f(x)\\,dx = F(b) - F(a)$. Untuk perkalian dua fungsi yang berbeda (misal $x e^x$), gunakan <strong>Integral Parsial</strong>:</p>
                    <div class="formula-box">
                        $$\\int u\\,dv = u v - \\int v\\,du$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh terapan Integral di Geometri, Ekonomi, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri:</strong> Luas di bawah $y = x^2$ pada $[0, 3]$ adalah $\\int_0^3 x^2\\,dx = [x^3/3]_0^3 = \\mathbf{9}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi:</strong> Dari Biaya Marginal $MC(q) = 10 + 2q$ dan biaya tetap 50, total biayanya $C(q) = 10q + q^2 + \\mathbf{50}$.
                            </div>
                            <div class="example-item">
                                <strong>3. Fisika &amp; Teknik (Impuls &amp; Jarak):</strong> Jika kecepatan roket $v(t) = 4t$ m/s, jarak tempuh $0$ sampai $5$ detik adalah $\\int_0^5 4t\\,dt = [2t^2]_0^5 = \\mathbf{50\\text{ m}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah hasil dari integral tentu ∫₀² 3x² dx?',
                clue: 'Anti-turunan $3x^2$ adalah $x^3$. Hitung $2^3 - 0^3$.',
                options: ['4', '6', '8', '12'],
                correctIndex: 2,
                explanation: '∫ 3x² dx = x³. Dari 0 ke 2 nilainya = 2³ - 0³ = 8.'
            },
            {
                question: 'Dalam fisika & teknik, integral dari fungsi gaya terhadap waktu ∫ F(t) dt disebut...',
                clue: 'Perubahan momentum akibat gaya yang bekerja selama selang waktu tertentu.',
                options: ['Percepatan', 'Impuls (Perubahan Momentum)', 'Massa', 'Daya'],
                correctIndex: 1,
                explanation: 'Impuls I = ∫ F(t) dt, yang sama dengan perubahan momentum benda.'
            },
            {
                question: 'Teknik integral manakah yang paling tepat untuk menyelesaikan ∫ x · eˣ dx?',
                clue: 'Rumusnya adalah $\\int u\\,dv = uv - \\int v\\,du$ dengan memilih $u = x$ dan $dv = e^x\\,dx$.',
                options: ['Integral Parsial', 'Aturan L\'Hôpital', 'Deret Geometri', 'Jacobian'],
                correctIndex: 0,
                explanation: 'Perkalian fungsi aljabar x dan eksponensial eˣ diselesaikan dengan Integral Parsial.'
            }
        ]
    },
    {
        id: 'calc-5-apps',
        stage: 5,
        tier: 'Kalkulus II',
        tierColor: 'sky',
        title: 'Aplikasi Integral: Luas, Volume, Luas Permukaan, & Kerja Fisika',
        subtitle: 'Benda putar, Surplus Ekonomi, Usaha Pegas, & Momen Inersia',
        duration: '35 Menit',
        labId: 'lab-calc-tech',
        labTitle: 'Simulator Surplus Konsumen & Luas Antara Dua Kurva',
        labDesc: 'Ubah harga pasar p* untuk melihat bagaimana luas area Surplus Konsumen berubah.',
        summary: 'Menggunakan integral untuk menghitung luasan di antara dua kurva, volume tangki, luas permukaan 3D, surplus ekonomi, serta kerja mekanik dalam fisika.',
        sections: [
            {
                heading: '1. Luasan, Volume Benda Putar, Luas Permukaan, & Kerja Fisika',
                body: `
                    <ul>
                        <li><strong>Luas Antara Dua Kurva:</strong> $L = \\int_a^b [f(x) - g(x)]\\,dx$ (juga dipakai untuk <strong>Surplus Konsumen</strong> di Ekonomi).</li>
                        <li><strong>Volume Benda Putar (Cakram):</strong> $V = \\pi \\int_a^b [f(x)]^2\\,dx$.</li>
                        <li><strong>Luas Permukaan Benda Putar:</strong> $A = 2\\pi \\int_a^b f(x) \\sqrt{1 + [f'(x)]^2}\\,dx$.</li>
                        <li><strong>Fisika &amp; Teknik (Usaha / Work):</strong> Usaha meregangkan pegas sejauh $x$ dengan hukum Hooke $F(x) = kx$ adalah $W = \\int_0^x kt\\,dt = \\frac{1}{2}kx^2$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Surplus Konsumen &amp; Usaha Pegas (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Ekonomi — Surplus Konsumen:</strong><br>
                                Permintaan $P = 100 - 2q$ dan harga pasar $p^* = 40$ ($q^* = 30$).<br>
                                $\\text{CS} = \\int_0^{30} (60 - 2q)\\,dq = [60q - q^2]_0^{30} = \\mathbf{900}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Fisika &amp; Teknik — Mencari Konstanta Pegas $k$ dari Usaha $W$:</strong><br>
                                Usaha $W = 18\\text{ J}$ untuk meregangkan pegas $x = 3\\text{ m} \\Rightarrow \\frac{1}{2}k(3)^2 = 18 \\Rightarrow k = \\mathbf{4\\text{ N/m}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Kurva y = 2 diputar 360° mengelilingi sumbu-x dari x = 0 sampai x = 5. Berapakah volumenya (V = π ∫₀⁵ [f(x)]² dx)?',
                clue: 'Substitusikan $f(x)=2$ sehingga $[f(x)]^2 = 4$, lalu integralkan dari $0$ sampai $5$.',
                options: ['10π', '20π', '4π', '25π'],
                correctIndex: 1,
                explanation: 'V = π ∫₀⁵ 4 dx = 20π.'
            },
            {
                question: 'Berapa usaha (Work) yang diperlukan untuk meregangkan pegas dengan konstanta k = 10 N/m sejauh x = 2 meter?',
                clue: 'Gunakan $W = \\frac{1}{2} k x^2$.',
                options: ['10 Joule', '20 Joule', '40 Joule', '5 Joule'],
                correctIndex: 1,
                explanation: 'W = 0,5 × 10 × 2² = 20 Joule.'
            },
            {
                question: 'Dalam ekonomi mikro, luas area di bawah kurva permintaan dan di atas garis harga pasar p* disebut...',
                clue: 'Manfaat bersih yang dinikmati pembeli karena membayar lebih murah dari batas kesediaan mereka.',
                options: ['Biaya Tetap', 'Surplus Konsumen', 'Inflasi', 'Defisit'],
                correctIndex: 1,
                explanation: 'Surplus Konsumen adalah integral selisih antara kurva permintaan dan harga pasar.'
            }
        ]
    },
    {
        id: 'calc-6-series',
        stage: 6,
        tier: 'Kalkulus II',
        tierColor: 'sky',
        title: 'Deret Tak Hingga, Uji Konvergensi, & Deret Taylor',
        subtitle: 'Deret Geometri, Rasio Konvergensi, & Ekspansi Taylor/Maclaurin',
        duration: '30 Menit',
        labId: 'lab-calc-series',
        labTitle: 'Simulator Konvergensi Deret Geometri Tak Hingga',
        labDesc: 'Geser rasio r (-0,85 sampai +1,05) untuk melihat kapan jumlah deret konvergen ke a/(1-r) dan kapan ia divergen.',
        summary: 'Menutup Kalkulus II: memahami kapan penjumlahan tak terhingga suku menghasilkan nilai tetap serta menghampiri fungsi rumit dengan Deret Taylor.',
        sections: [
            {
                heading: '1. Deret Geometri & Deret Taylor',
                body: `
                    <p>Deret geometri $\\sum_{n=0}^{\\infty} a r^n$ konvergen ke $\\frac{a}{1-r}$ jika <strong>$|r| < 1$</strong>. Sementara <strong>Deret Taylor</strong> menghampiri fungsi mulus menjadi polinomial tak hingga:</p>
                    <div class="formula-box">
                        $$S_{\\infty} = \\frac{a}{1 - r} \\; (|r| < 1), \\qquad e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh di Geometri, Ekonomi (Perpetuitas), &amp; Fisika (Bandul/Relativitas)</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Geometri:</strong> Bola jatuh dari 10 m memantul $60\\%$ terus-menerus: total jarak pantulan naik $= \\frac{6}{1-0{,}6} = \\mathbf{15\\text{ m}}$.</li>
                                <li><strong>Ekonomi:</strong> Nilai sekarang dividen Rp1.000/th selamanya pada bunga 10% $= \\frac{1.000}{0{,}10} = \\mathbf{Rp10.000}$.</li>
                                <li><strong>Fisika:</strong> Untuk sudut ayunan bandul $\\theta$ kecil, Deret Taylor memberi aproksimasi $\\sin(\\theta) \\approx \\theta$, yang membuat persamaan gerak harmonik mudah dipecahkan!</li>
                            </ul>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat mutlak agar deret geometri tak hingga Σ a·rⁿ konvergen adalah...',
                clue: 'Suku-suku harus mengecil menuju nol.',
                options: ['|r| < 1', 'r > 1', 'r = 1', 'a > 1'],
                correctIndex: 0,
                explanation: 'Deret geometri konvergen jika dan hanya jika |r| < 1.'
            },
            {
                question: 'Berapakah hasil penjumlahan tak hingga dari 8 + 4 + 2 + 1 + 0,5 + ... ?',
                clue: 'Gunakan $S = a / (1 - r)$ dengan $a = 8$ dan $r = 0{,}5$.',
                options: ['12', '15', '16', 'Tak hingga'],
                correctIndex: 2,
                explanation: 'S = 8 / (1 - 0,5) = 16.'
            },
            {
                question: 'Dalam fisika ayunan bandul sederhana, aproksimasi Deret Taylor orde-1 untuk sin(θ) pada sudut kecil θ adalah...',
                clue: 'Ekspansi Maclaurin $\\sin(\\theta) = \\theta - \\theta^3/3! + \\dots$',
                options: ['1', 'θ', 'θ²', 'cos(θ)'],
                correctIndex: 1,
                explanation: 'Untuk θ kecil, sin(θ) ≈ θ.'
            }
        ]
    },

    // ==================== KALKULUS III ====================
    {
        id: 'calc-7-multi',
        stage: 7,
        tier: 'Kalkulus III',
        tierColor: 'amber',
        title: 'Turunan Parsial, Vektor Gradien (∇f), & Lagrange',
        subtitle: 'Kalkulus multivariabel, arah tanjakan tercuram, & optimasi berkendala',
        duration: '35 Menit',
        labId: 'lab-calc-multi',
        labTitle: 'Simulator Peta Kontur f(x,y) & Vektor Gradien ∇f',
        labDesc: 'Geser posisi (x, y) pada peta kontur f(x,y) = x² + y² untuk melihat arah Vektor Gradien ∇f yang selalu tegak lurus garis kontur menuju kenaikan tercuram.',
        summary: 'Memasuki Kalkulus III: menganalisis fungsi banyak variabel dengan Turunan Parsial, Vektor Gradien, dan Pengali Lagrange.',
        sections: [
            {
                heading: '1. Turunan Parsial & Vektor Gradien (∇f)',
                body: `
                    <p>Untuk $f(x, y)$, <strong>Turunan Parsial</strong> $\\frac{\\partial f}{\\partial x}$ menurunkan terhadap $x$ sambil menganggap $y$ konstan. Kumpulan turunan parsial membentuk <strong>Vektor Gradien</strong>:</p>
                    <div class="formula-box">
                        $$\\nabla f(x, y) = \\left( \\frac{\\partial f}{\\partial x}, \\; \\frac{\\partial f}{\\partial y} \\right)$$
                    </div>
                    <p>Di fisika, medan gaya konservatif berasal dari gradien energi potensial ($\\mathbf{F} = -\\nabla U$). Di ekonomi/AI, arah $-\\nabla f$ dipakai untuk mencari biaya minimum (<em>Gradient Descent</em>).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Gradien di Fisika &amp; Ekonomi (Cobb-Douglas)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Fisika (Medan Suhu):</strong><br>
                                Suhu pelat logam $T(x, y) = x^2 + 3xy$. Gradiennya $\\nabla T = (2x + 3y, \\; 3x)$. Di titik $(1, 2)$, arah panas naik paling cepat adalah $\\nabla T(1,2) = \\mathbf{(8, 3)}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Fungsi Produksi):</strong><br>
                                Output $f(K, L) = 10 K^2 L \\Rightarrow \\frac{\\partial f}{\\partial K} = 20KL$ dan $\\frac{\\partial f}{\\partial L} = 10K^2$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui potensial listrik V(x, y) = 3x²y + 5y. Berapakah komponen gradien terhadap x (∂V / ∂x)?',
                clue: 'Anggap $y$ sebagai konstanta biasa saat menurunkan terhadap $x$.',
                options: ['6xy + 5', '6xy', '3x² + 5', '6x + 5y'],
                correctIndex: 1,
                explanation: '∂V/∂x = 6xy (turunan 5y terhadap x adalah 0).'
            },
            {
                question: 'Ke arah manakah Vektor Gradien ∇f(x, y) selalu menunjuk?',
                clue: 'Panah gradien selalu tegak lurus garis kontur dan menunjuk ke arah menanjak tercepat.',
                options: [
                    'Arah kenaikan fungsi yang paling curam',
                    'Arah penurunan fungsi yang paling curam',
                    'Selalu sejajar sumbu-x',
                    'Menuju titik (0, 0)'
                ],
                correctIndex: 0,
                explanation: 'Vektor gradien ∇f selalu menunjuk ke arah laju kenaikan fungsi paling cepat.'
            },
            {
                question: 'Jika f(x, y) = x² + y², berapakah Vektor Gradien ∇f di titik (2, -3)?',
                clue: 'Hitung $\\nabla f = (2x, 2y)$ lalu masukkan $x=2, y=-3$.',
                options: ['(4, -6)', '(2, -3)', '(4, 9)', '(-4, 6)'],
                correctIndex: 0,
                explanation: '∇f = (2x, 2y) = (2(2), 2(-3)) = (4, -6).'
            }
        ]
    },
    {
        id: 'calc-8-jacobian',
        stage: 8,
        tier: 'Kalkulus III',
        tierColor: 'amber',
        title: 'Integral Lipat & Determinan Jacobian',
        subtitle: 'Integral 2D/3D & perubahan koordinat Kartesius ke Polar/Silinder',
        duration: '35 Menit',
        labId: 'lab-calc-jacobian',
        labTitle: 'Simulator Transformasi Koordinat & Jacobian (Kartesius ↔ Polar)',
        labDesc: 'Geser jari-jari r dan sudut θ untuk melihat bagaimana kotak melengkung di koordinat Polar memiliki luas dA = r · dr · dθ (faktor r adalah Jacobian!).',
        summary: 'Menghitung volume ruang 3D, massa benda tak seragam, dan menggunakan Determinan Jacobian untuk menyederhanakan integral berbentuk lingkaran atau elips.',
        sections: [
            {
                heading: '1. Integral Lipat & Faktor Skala Jacobian',
                body: `
                    <p>Untuk mengintegralkan fungsi di atas bidang 2D ($\\iint_R f(x,y)\\,dA$), sering kali daerahnya berbentuk lingkaran sehingga sulit dihitung dengan $(x, y)$. Kita ubah ke <strong>Koordinat Polar</strong> ($x = r\\cos\\theta, y = r\\sin\\theta$) menggunakan <strong>Determinan Jacobian ($J$)</strong>:</p>
                    <div class="formula-box">
                        $$J = \\det \\begin{pmatrix} \\frac{\\partial x}{\\partial r} & \\frac{\\partial x}{\\partial \\theta} \\\\ \\frac{\\partial y}{\\partial r} & \\frac{\\partial y}{\\partial \\theta} \\end{pmatrix} = r \\quad \\Longrightarrow \\quad dx\\,dy = r\\,dr\\,d\\theta$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Jacobian &amp; Integral Lipat (Geometri &amp; Fisika)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri — Membuktikan Luas Lingkaran Jari-jari $R$:</strong><br>
                                $L = \\int_0^{2\\pi} \\int_0^R 1 \\cdot r\\,dr\\,d\\theta = \\int_0^{2\\pi} \\left[\\frac{r^2}{2}\\right]_0^R d\\theta = \\int_0^{2\\pi} \\frac{R^2}{2}\\,d\\theta = \\mathbf{\\pi R^2}$!
                            </div>
                            <div class="example-item">
                                <strong>2. Fisika &amp; Teknik — Total Massa Pelat Cakram:</strong><br>
                                Jika kerapatan massa pelat bergantung pada jarak dari pusat $\\rho(r) = k r$, maka total massanya $M = \\int_0^{2\\pi} \\int_0^R (kr) \\cdot r\\,dr\\,d\\theta = \\mathbf{\\frac{2}{3}\\pi k R^3}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Ketika mengubah integral lipat dua dari koordinat Kartesius (dx dy) ke koordinat Polar (dr dθ), berapakah nilai Determinan Jacobian pengalinya?',
                clue: 'Luas busur juring kecil berbanding lurus dengan jari-jari $r$: $dA = ? \\cdot dr\\,d\\theta$.',
                options: ['1', 'r', 'r²', 'cos(θ)'],
                correctIndex: 1,
                explanation: 'Determinan matriks Jacobian transformasi Polar adalah r(cos²θ + sin²θ) = r, sehingga dx dy = r dr dθ.'
            },
            {
                question: 'Dalam fisika, jika kita mengintegralkan fungsi kerapatan massa ρ(x, y, z) ke seluruh volume benda menggunakan integral lipat tiga, hasilnya adalah...',
                clue: 'Massa = kerapatan × volume.',
                options: ['Kecepatan benda', 'Total massa benda', 'Suhu rata-rata', 'Tekanan udara'],
                correctIndex: 1,
                explanation: 'M = ∭ ρ(x, y, z) dV menghasilkan massa total benda.'
            },
            {
                question: 'Berapakah hasil dari integral polar ∫₀^(2π) ∫₀³ r dr dθ?',
                clue: 'Ini sama saja dengan menghitung luas lingkaran berjari-jari $R = 3$ ($\pi R^2$).',
                options: ['3π', '6π', '9π', '18π'],
                correctIndex: 2,
                explanation: '∫₀^(2π) [r²/2]₀³ dθ = ∫₀^(2π) (9/2) dθ = 9π.'
            }
        ]
    },
    {
        id: 'calc-9-vector',
        stage: 9,
        tier: 'Kalkulus III',
        tierColor: 'rose',
        title: 'Kalkulus Vektor: Divergensi, Curl, & Integral Permukaan',
        subtitle: 'Medan vektor, aliran fluida, fluks, Teorema Stokes, & Teorema Gauss',
        duration: '40 Menit',
        labId: 'lab-calc-vectorfield',
        labTitle: 'Simulator Medan Vektor (Divergensi vs Curl/Pusaran)',
        labDesc: 'Pilih jenis medan vektor (Sumber Memancar / Pusaran Rotasi / Aliran Lurus) untuk melihat bagaimana Divergensi mengukur pancaran dan Curl mengukur putaran!',
        summary: 'Puncak Kalkulus III: bahasa matematika di balik mekanika fluida, aerodinamika, dan persamaan elektromagnetisme Maxwell.',
        sections: [
            {
                heading: '1. Medan Vektor, Divergensi (∇·F), & Curl (∇×F)',
                body: `
                    <p><strong>Medan Vektor</strong> $\\mathbf{F}(x, y, z)$ memasangkan satu panah vektor di setiap titik ruang (contoh: kecepatan angin atau medan magnet). Dua operator terpentingnya:</p>
                    <ul>
                        <li><strong>Divergensi ($\\nabla \\cdot \\mathbf{F}$):</strong> Mengukur seberapa kuat medan <em>memancar keluar</em> (sumber) atau <em>menyedot masuk</em> di suatu titik.</li>
                        <li><strong>Curl ($\\nabla \\times \\mathbf{F}$):</strong> Mengukur kecenderungan medan untuk <em>berputar / membentuk pusaran</em> (rotasi) di sekitar suatu titik!</li>
                    </ul>
                    <div class="formula-box">
                        $$\\text{Untuk } \\mathbf{F} = (P, Q) \\text{ di 2D:} \\quad \\text{Div}(\\mathbf{F}) = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y}, \\qquad \\text{Curl}_{2D}(\\mathbf{F}) = \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Divergensi &amp; Curl di Fisika Fluida</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Medan Pusaran Air $\\mathbf{F}(x, y) = (-y, x)$:</strong><br>
                                • Divergensi: $\\frac{\\partial (-y)}{\\partial x} + \\frac{\\partial x}{\\partial y} = 0 + 0 = \\mathbf{0}$ (air hanya berputar, tidak memancar keluar).<br>
                                • Curl: $\\frac{\\partial x}{\\partial x} - \\frac{\\partial (-y)}{\\partial y} = 1 - (-1) = \\mathbf{2}$ (ada pusaran berlawanan jarum jam!).
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Integral Permukaan (Surface Integral), Stokes, & Gauss',
                body: `
                    <p><strong>Integral Permukaan</strong> $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S}$ menghitung <strong>Fluks</strong>—total aliran medan yang menembus tegak lurus suatu permukaan lengkung 3D $S$ (misal angin menembus jaring atau medan listrik menembus bola).</p>
                    <ul>
                        <li><strong>Teorema Divergensi (Gauss):</strong> Total fluks yang keluar dari permukaan tertutup $S$ sama dengan integral Divergensi di dalam volumenya: $\\iint_S \\mathbf{F} \\cdot d\\mathbf{S} = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV$.</li>
                        <li><strong>Teorema Stokes:</strong> Sirkulasi medan di sepanjang pinggiran kurva tertutup $C$ sama dengan integral permukaan dari Curl-nya: $\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}$.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Operator kalkulus vektor manakah yang mengukur tingkat "pusaran" atau kecenderungan rotasi suatu medan vektor?',
                clue: 'Bayangkan kincir air kecil diletakkan di sungai: jika kincir itu berputar, berarti nilai ... tidak nol.',
                options: ['Gradien (∇f)', 'Divergensi (∇·F)', 'Curl (∇×F)', 'Jacobian'],
                correctIndex: 2,
                explanation: 'Curl (∇×F) mengukur rotasi atau pusaran lokal dari suatu medan vektor.'
            },
            {
                question: 'Diketahui medan vektor F(x, y) = (3x, 2y). Berapakah nilai Divergensinya (∂P/∂x + ∂Q/∂y)?',
                clue: 'Turunkan komponen pertama $3x$ terhadap $x$, lalu jumlahkan dengan turunan komponen kedua $2y$ terhadap $y$.',
                options: ['1', '5', '6', '0'],
                correctIndex: 1,
                explanation: 'Div(F) = ∂(3x)/∂x + ∂(2y)/∂y = 3 + 2 = 5.'
            },
            {
                question: 'Dalam fisika, Integral Permukaan ∬_S F · dS digunakan untuk menghitung...',
                clue: 'Mengukur seberapa banyak aliran fluida atau garis medan yang menembus suatu permukaan lengkung 3D.',
                options: [
                    'Fluks (total aliran yang menembus permukaan S)',
                    'Panjang garis lurus',
                    'Akar persamaan kuadrat',
                    'Turunan pertama fungsi skalar'
                ],
                correctIndex: 0,
                explanation: 'Integral permukaan medan vektor menghitung fluks yang menembus permukaan S.'
            }
        ]
    }
];
