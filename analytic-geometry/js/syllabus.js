/**
 * syllabus.js — Geometri Analitik & Analisis Vektor Lanjut (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'ag-1-conics',
        stage: 1,
        tier: 'Geometri Analitik',
        tierColor: 'emerald',
        title: 'Garis, Lingkaran, & Irisan Kerucut',
        subtitle: 'Parabola, Elips, Hiperbola, & Eksentrisitas (e)',
        duration: '25 Menit',
        labId: 'lab-ag-conic',
        labTitle: 'Simulator Irisan Kerucut (Eksentrisitas e)',
        labDesc: 'Geser nilai eksentrisitas e dari 0 (Lingkaran), 0 < e < 1 (Elips), e = 1 (Parabola), hingga e > 1 (Hiperbola) untuk melihat perubahan bentuk irisan kerucut.',
        summary: 'Memahami bagaimana persamaan kuadrat dua variabel menggambarkan lintasan planet (elips), reflektor parabola, dan hiperbola.',
        sections: [
            {
                heading: '1. Persamaan Irisan Kerucut & Eksentrisitas',
                body: `
                    <p>Semua irisan kerucut memiliki parameter <strong>Eksentrisitas ($e \\ge 0$)</strong>: $e=0$ (Lingkaran), $0 < e < 1$ (Elips), $e=1$ (Parabola), dan $e > 1$ (Hiperbola). Bentuk standar Elips dan Hiperbola berpusat di $(0,0)$:</p>
                    <div class="formula-box">
                        $$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\text{ (Elips)}, \\qquad \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\text{ (Hiperbola)}$$
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah irisan kerucut memiliki eksentrisitas e = 0,6. Bentuk kurva apakah itu?',
                clue: 'Karena $0 < 0{,}6 < 1$, kurva tersebut tertutup namun tidak bulat sempurna.',
                options: ['Lingkaran', 'Elips', 'Parabola', 'Hiperbola'],
                correctIndex: 1,
                explanation: '0 < e < 1 adalah ciri khas Elips (seperti orbit planet Bumi mengelilingi Matahari).'
            },
            {
                question: 'Jika persamaan elips adalah x²/25 + y²/9 = 1, berapakah panjang sumbu semi-mayor (a) dan semi-minor (b)?',
                clue: 'Cocokkan $a^2 = 25$ dan $b^2 = 9$.',
                options: ['a = 25, b = 9', 'a = 5, b = 3', 'a = 3, b = 5', 'a = 10, b = 6'],
                correctIndex: 1,
                explanation: 'a = √25 = 5 dan b = √9 = 3.'
            },
            {
                question: 'Berapakah jarak antara titik P(3, 4) dan garis x = -2?',
                clue: 'Garis $x = -2$ adalah garis vertikal. Hitung jarak mendatar $|3 - (-2)|$.',
                options: ['1', '5', '6', '7'],
                correctIndex: 1,
                explanation: 'Jarak horizontal dari x = -2 ke x = 3 adalah |3 - (-2)| = 5.'
            }
        ]
    },
    {
        id: 'ag-2-space',
        stage: 2,
        tier: 'Geometri Analitik',
        tierColor: 'emerald',
        title: 'Geometri Ruang ℝ³: Bidang, Garis, & Cross Product',
        subtitle: 'Perkalian silang u × v, vektor normal bidang, & jarak titik-ke-bidang',
        duration: '25 Menit',
        labId: 'lab-ag-plane',
        labTitle: 'Simulator Jarak Titik ke Garis (Normal Vektor)',
        labDesc: 'Geser posisi titik P untuk melihat garis proyeksi tegak lurus (jarak terpendek) dari titik ke garis ax + by = c.',
        summary: 'Di ruang 3D, Cross Product menghasilkan vektor yang tegak lurus terhadap dua vektor sekaligus—sangat penting untuk menentukan persamaan bidang dan torsi fisika.',
        sections: [
            {
                heading: '1. Cross Product (u × v) & Persamaan Bidang',
                body: `
                    <p><strong>Cross Product $\\mathbf{u} \\times \\mathbf{v}$</strong> di $\\mathbb{R}^3$ menghasilkan vektor baru yang tegak lurus terhadap bidang yang memuat $\\mathbf{u}$ dan $\\mathbf{v}$, dengan panjang $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta$ (luas jajar genjang).</p>
                    <div class="formula-box">
                        $$\\mathbf{n} = (A, B, C) \\implies \\text{Persamaan Bidang: } A(x-x_0) + B(y-y_0) + C(z-z_0) = 0$$
                    </div>
                `
            }
        ],
        quiz: [
            {
                question: 'Diberikan bidang 2x - 3y + 6z = 12. Manakah vektor normal n yang tegak lurus terhadap bidang tersebut?',
                clue: 'Ambil koefisien $(x, y, z)$ langsung dari persamaan bidang.',
                options: ['(2, 3, 6)', '(2, -3, 6)', '(12, -3, 6)', '(1, 1, 1)'],
                correctIndex: 1,
                explanation: 'Koefisien x, y, z pada Ax + By + Cz = D membentuk vektor normal n = (2, -3, 6).'
            },
            {
                question: 'Berapakah hasil dari Cross Product i × j (vektor satuan sumbu-x disilang dengan sumbu-y)?',
                clue: 'Gunakan kaidah tangan kanan: ibu jari mengarah ke sumbu-z positif ($\\mathbf{k}$).',
                options: ['0', '1', 'k', '-k'],
                correctIndex: 2,
                explanation: 'Menurut kaidah tangan kanan, i × j = k.'
            },
            {
                question: 'Jika dua vektor tak nol u dan v sejajar (sudut θ = 0°), berapakah nilai u × v?',
                clue: 'Ingat $\\|\\mathbf{u} \\times \\mathbf{v}\\| = \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin(0^\\circ)$.',
                options: ['Vektor nol 0', '1', 'u · v', 'Tak hingga'],
                correctIndex: 0,
                explanation: 'Karena sin(0°) = 0, cross product dua vektor sejajar adalah vektor nol.'
            }
        ]
    },
    {
        id: 'ag-3-curves',
        stage: 3,
        tier: 'Analisis Vektor',
        tierColor: 'sky',
        title: 'Fungsi Vektor & Kurva Ruang (Frenet-Serret)',
        subtitle: 'Vektor singgung T, normal N, binormal B, & kelengkungan κ',
        duration: '30 Menit',
        labId: 'lab-ag-curve',
        labTitle: 'Simulator Kurva Parametrik & Vektor Singgung T(t)',
        labDesc: 'Geser parameter waktu t untuk menggerakkan partikel sepanjang kurva lintasan dan melihat arah Vektor Singgung Satuan T(t).',
        summary: 'Mempelajari geometri lintasan bergerak di ruang 3D menggunakan kerangka bergerak Frenet-Serret (T, N, B) dan kelengkungan kurva.',
        sections: [
            {
                heading: '1. Kerangka T-N-B & Kelengkungan (Curvature κ)',
                body: `
                    <ul>
                        <li><strong>Vektor Singgung Satuan:</strong> $\\mathbf{T}(t) = \\frac{\\mathbf{r}'(t)}{\\|\\mathbf{r}'(t)\\|}$.</li>
                        <li><strong>Vektor Normal Utama:</strong> $\\mathbf{N}(t) = \\frac{\\mathbf{T}'(t)}{\\|\\mathbf{T}'(t)\\|}$ (menunjuk ke pusat belokan!).</li>
                        <li><strong>Kelengkungan ($\\kappa$):</strong> Mengukur seberapa tajam kurva berbelok. Untuk lingkaran berjari-jari $R$, kelengkungannya konstan: $\\kappa = \\frac{1}{R}$.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah kelengkungan (κ) dari sebuah lingkaran yang memiliki jari-jari R = 5?',
                clue: 'Semakin besar jari-jari lingkaran, semakin landai belokannya: $\\kappa = 1 / R$.',
                options: ['5', '0,2', '25', '0'],
                correctIndex: 1,
                explanation: 'Kelengkungan lingkaran adalah κ = 1/R = 1/5 = 0,2.'
            },
            {
                question: 'Kelengkungan (κ) dari sebuah garis lurus adalah...',
                clue: 'Garis lurus tidak pernah berbelok sama sekali.',
                options: ['0', '1', 'Tak hingga', '-1'],
                correctIndex: 0,
                explanation: 'Karena arah vektor singgung T(t) konstan, T\'(t) = 0 sehingga κ = 0.'
            },
            {
                question: 'Vektor Binormal B pada kerangka Frenet-Serret didefinisikan sebagai...',
                clue: 'Tegak lurus terhadap $\\mathbf{T}$ dan $\\mathbf{N}$ sekaligus.',
                options: ['T + N', 'T × N', 'T · N', 'T - N'],
                correctIndex: 1,
                explanation: 'B = T × N membentuk sistem koordinat ortonormal tangan kanan (T, N, B).'
            }
        ]
    },
    {
        id: 'ag-4-dir',
        stage: 4,
        tier: 'Analisis Vektor',
        tierColor: 'sky',
        title: 'Medan Skalar, Gradien, & Turunan Berarah',
        subtitle: 'Laju perubahan fungsi ke segala arah u & bidang singgung',
        duration: '25 Menit',
        labId: 'lab-ag-dir',
        labTitle: 'Simulator Turunan Berarah D_u f = ∇f · u',
        labDesc: 'Putar sudut arah jalan u terhadap panah Gradien ∇f untuk melihat kapan kemiringan mencapai maksimum, nol (jalan datar/kontur), atau minimum.',
        summary: 'Turunan berarah mengukur seberapa curam medan skalar (misal ketinggian gunung atau suhu) jika kita melangkah ke arah vektor satuan u tertentu.',
        sections: [
            {
                heading: '1. Turunan Berarah (D_u f)',
                body: `
                    <p>Untuk vektor satuan $\\mathbf{u}$ ($\\|\\mathbf{u}\\| = 1$), laju perubahan $f$ ke arah $\\mathbf{u}$ adalah:</p>
                    <div class="formula-box">
                        $$D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u} = \\|\\nabla f\\| \\cos\\theta$$
                    </div>
                    <p>Nilai terbesar terjadi saat $\\theta = 0^\\circ$ (searah $\\nabla f$), dan bernilai <strong>0</strong> saat melangkah tegak lurus $\\nabla f$ (menyusuri garis kontur).</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui ∇f(1, 2) = (3, 4). Berapakah nilai laju kenaikan MAKSIMUM fungsi f di titik (1, 2)?',
                clue: 'Nilai maksimum $D_{\\mathbf{u}} f$ adalah panjang vektor gradien $\\|\\nabla f\\| = \\sqrt{3^2 + 4^2}$.',
                options: ['3', '4', '5', '7'],
                correctIndex: 2,
                explanation: '||∇f|| = √(3² + 4²) = √25 = 5.'
            },
            {
                question: 'Jika kita berjalan tepat sejajar dengan garis ketinggian (kurva kontur), berapakah nilai turunan berarah D_u f?',
                clue: 'Di sepanjang garis kontur, ketinggiannya tetap (tidak naik maupun turun).',
                options: ['Maksimum', '0', 'Negatif', 'Tak hingga'],
                correctIndex: 1,
                explanation: 'Berjalan di sepanjang kurva kontur tegak lurus terhadap ∇f (cos 90° = 0), sehingga D_u f = 0.'
            },
            {
                question: 'Syarat wajib bagi vektor arah u agar rumus D_u f = ∇f · u berlaku sah adalah...',
                clue: 'Panjang vektor arahnya harus dinormalisasi menjadi 1.',
                options: ['||u|| = 1 (vektor satuan)', 'u = 0', '||u|| = 2', 'u tegak lurus sumbu-x'],
                correctIndex: 0,
                explanation: 'Vektor u harus berupa vektor satuan (||u|| = 1).'
            }
        ]
    },
    {
        id: 'ag-5-green',
        stage: 5,
        tier: 'Analisis Vektor',
        tierColor: 'amber',
        title: 'Integral Garis, Medan Konservatif, & Teorema Green',
        subtitle: 'Usaha di sepanjang kurva, potensial skalar, & sirkulasi 2D',
        duration: '30 Menit',
        labId: 'lab-ag-green',
        labTitle: 'Simulator Teorema Green (Sirkulasi Pinggiran vs Curl)',
        labDesc: 'Ubah jari-jari lingkaran C untuk melihat bagaimana sirkulasi integral garis ∮ (-y dx + x dy) tepat sama dengan 2 × Luas Lingkaran (∬ 2 dA).',
        summary: 'Teorema Green menjembatani integral garis mengelilingi pinggiran kurva tertutup 2D dengan integral lipat dua di dalam daerahnya.',
        sections: [
            {
                heading: '1. Medan Konservatif & Teorema Green',
                body: `
                    <ul>
                        <li><strong>Medan Konservatif:</strong> Kerja $\\int_C \\mathbf{F}\\cdot d\\mathbf{r}$ tidak bergantung pada lintasan (hanya titik awal &amp; akhir), sehingga mengelilingi lintasan tertutup hasilnya $\\mathbf{0}$.</li>
                        <li><strong>Teorema Green:</strong> $\\oint_C (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)\\,dA$.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika medan gaya F bersifat KONSERVATIF, berapakah usaha total ∮_C F · dr mengelilingi lintasan tertutup C?',
                clue: 'Titik awal dan titik akhir lintasan tertutup adalah titik yang sama.',
                options: ['0', '2π', '1', 'Bergantung pada bentuk lintasan'],
                correctIndex: 0,
                explanation: 'Untuk medan konservatif, integral garis pada lintasan tertutup selalu bernilai 0.'
            },
            {
                question: 'Menggunakan Teorema Green untuk F = (-y, x) mengelilingi daerah D berluas 10, berapakah nilai ∮_C (-y dx + x dy)?',
                clue: 'Hitung $\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 1 - (-1) = 2$, lalu kalikan dengan luas $D$.',
                options: ['10', '20', '5', '0'],
                correctIndex: 1,
                explanation: '∬_D (1 - (-1)) dA = 2 × Luas(D) = 2 × 10 = 20.'
            },
            {
                question: 'Syarat agar medan vektor F = (P, Q) pada bidang ℝ² bersifat konservatif adalah...',
                clue: 'Curl 2D-nya harus bernilai nol.',
                options: ['∂Q/∂x = ∂P/∂y', 'P + Q = 0', '∂P/∂x = 0', 'Q = 0'],
                correctIndex: 0,
                explanation: 'Syarat konservatif di daerah terhubung sederhana adalah ∂Q/∂x - ∂P/∂y = 0.'
            }
        ]
    },
    {
        id: 'ag-6-stokes',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Teorema Stokes, Teorema Gauss, & Koordinat Lengkung',
        subtitle: 'Integral permukaan 3D, fluks medan vektor, & koordinat bola',
        duration: '35 Menit',
        labId: 'lab-ag-flux',
        labTitle: 'Simulator Fluks Medan Vektor Menembus Permukaan',
        labDesc: 'Ubah kekuatan sumber pancaran untuk melihat bagaimana fluks total yang menembus permukaan tertutup selalu sebanding dengan muatan/sumber di dalamnya (Hukum Gauss).',
        summary: 'Generalisasi 3D dari Teorema Green: Teorema Stokes dan Teorema Divergensi Gauss adalah puncak dari Analisis Vektor.',
        sections: [
            {
                heading: '1. Teorema Stokes, Gauss, & Elemen Volume Bola',
                body: `
                    <ul>
                        <li><strong>Teorema Stokes:</strong> $\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F})\\cdot d\\mathbf{S}$ (perluasan 3D dari Teorema Green).</li>
                        <li><strong>Teorema Divergensi Gauss:</strong> $\\iint_S \\mathbf{F}\\cdot d\\mathbf{S} = \\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV$ (fluks keluar permukaan tertutup = total sumber di dalam volume).</li>
                        <li><strong>Koordinat Bola $(\\rho, \\phi, \\theta)$:</strong> Elemen volumenya menggunakan Jacobian $dV = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Teorema manakah yang menyamakan fluks total yang menembus permukaan tertutup S dengan integral lipat tiga dari Divergensi di dalam volumenya?',
                clue: 'Nama lain dari teorema ini adalah Teorema Divergensi.',
                options: ['Teorema Green', 'Teorema Stokes', 'Teorema Divergensi Gauss', 'Teorema Lagrange'],
                correctIndex: 2,
                explanation: 'Teorema Divergensi Gauss menghubungkan fluks pada permukaan tertutup S dengan divergensi di dalam volume V.'
            },
            {
                question: 'Dalam transformasi ke Koordinat Bola (ρ, φ, θ), faktor Jacobian pengali untuk elemen volume dV = ? · dρ dφ dθ adalah...',
                clue: 'Bukan $r$ (itu Polar/Silinder), melainkan melibatkan $\\rho^2 \\sin\\phi$.',
                options: ['ρ', 'ρ²', 'ρ² sin(φ)', 'r cos(θ)'],
                correctIndex: 2,
                explanation: 'Jacobian koordinat bola adalah ρ² sin(φ).'
            },
            {
                question: 'Menurut Teorema Stokes, dua permukaan S₁ dan S₂ berbeda yang memiliki kurva pinggiran (boundary) C yang sama akan memiliki nilai ∬ (∇×F)·dS yang...',
                clue: 'Karena keduanya bergantung hanya pada integral garis sepanjang pinggiran $C$ yang sama.',
                options: ['Selalu sama', 'Selalu nol', 'Berlawanan tanda', 'Berbeda jauh'],
                correctIndex: 0,
                explanation: 'Menurut Teorema Stokes, nilainya sama dengan ∮_C F·dr yang hanya bergantung pada kurva batas C.'
            }
        ]
    }
];
