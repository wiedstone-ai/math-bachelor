/**
 * syllabus.js — Aljabar Linear I & II (7 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'la-1-spl',
        stage: 1,
        tier: 'Aljabar Linear I',
        tierColor: 'emerald',
        title: 'Vektor, Operasi Matriks, & Sistem Persamaan Linear',
        subtitle: 'Dot product, perkalian matriks, & Eliminasi Gauss-Jordan',
        duration: '25 Menit',
        labId: 'lab-la-spl',
        labTitle: 'Visualizer Perpotongan 2 Garis SPL',
        labDesc: 'Ubah kemiringan dan konstanta garis kedua untuk melihat kapan SPL memiliki 1 solusi unik (berpotongan), tak hingga solusi (berimpit), atau tidak ada solusi (sejajar).',
        summary: 'Aljabar linear dimulai dari menyelesaikan sistem persamaan linear (SPL) menggunakan matriks dan memahami geometri di balik vektor.',
        sections: [
            {
                heading: '1. Vektor, Matriks, & Eliminasi Gauss-Jordan',
                body: `
                    <p><strong>Sistem Persamaan Linear (SPL)</strong> $A\\mathbf{x} = \\mathbf{b}$ dapat diselesaikan secara sistematis dengan menyusun matriks diperbesar $[A|\\mathbf{b}]$ lalu melakukan Operasi Baris Elementer (Eliminasi Gauss-Jordan) hingga berbentuk matriks eselon tereduksi.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh terapan SPL di Geometri, Ekonomi, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Geometri:</strong> Mencari titik potong dua garis di bidang 2D atau tiga bidang di ruang 3D.</li>
                                <li><strong>Ekonomi/Finansial:</strong> Menentukan harga keseimbangan multi-pasar atau bobot portofolio untuk target return tertentu.</li>
                                <li><strong>Fisika &amp; Teknik:</strong> Menghitung arus listrik tiap cabang rangkaian menggunakan Hukum Kirchhoff ($I_1 + I_2 = I_3$).</li>
                            </ul>
                        </div>
                    </details>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung Dot Product &amp; Perkalian Matriks</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Dot Product (Perkalian Titik):</strong><br>
                                Jika gaya $\\mathbf{F} = (3, 4)$ dan perpindahan $\\mathbf{d} = (2, 1)$, usahanya $W = \\mathbf{F} \\cdot \\mathbf{d} = (3)(2) + (4)(1) = \\mathbf{10}$. Jika hasilnya $0$, kedua vektor saling tegak lurus (ortogonal)!
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Secara geometri di bidang 2D, kapan suatu Sistem Persamaan Linear (2 garis) TIDAK memiliki solusi sama sekali?',
                clue: 'Agar tidak punya titik potong, kedua garis harus sejajar dan tidak berimpit.',
                options: [
                    'Saat kedua garis saling tegak lurus',
                    'Saat kedua garis sejajar dan terpisah',
                    'Saat kedua garis berimpit',
                    'Saat kedua garis melewati titik (0, 0)'
                ],
                correctIndex: 1,
                explanation: 'Dua garis yang sejajar dan tidak berimpit tidak pernah berpotongan, sehingga SPL tidak memiliki solusi.'
            },
            {
                question: 'Jika vektor u = (2, -3) dan v = (6, k) saling tegak lurus (ortogonal), berapakah nilai k?',
                clue: 'Syarat dua vektor tegak lurus adalah dot product-nya nol: $(2)(6) + (-3)(k) = 0$.',
                options: ['2', '4', '-4', '6'],
                correctIndex: 1,
                explanation: '12 - 3k = 0 ⇒ k = 4.'
            },
            {
                question: 'Jika matriks A berukuran 2 × 3 dan matriks B berukuran 3 × 4, berapakah ukuran matriks hasil perkalian A · B?',
                clue: 'Jumlah kolom A (3) harus sama dengan jumlah baris B (3), dan ukuran hasilnya adalah (baris A) × (kolom B).',
                options: ['3 × 3', '2 × 4', '4 × 2', 'Tidak bisa dikalikan'],
                correctIndex: 1,
                explanation: 'Perkalian (2×3) · (3×4) menghasilkan matriks berukuran 2 × 4.'
            }
        ]
    },
    {
        id: 'la-2-det',
        stage: 2,
        tier: 'Aljabar Linear I',
        tierColor: 'emerald',
        title: 'Determinan & Invers Matriks',
        subtitle: 'Makna geometri luas/volume, matriks singular, & Aturan Cramer',
        duration: '25 Menit',
        labId: 'lab-la-det',
        labTitle: 'Simulator Determinan sebagai Luas Jajar Genjang',
        labDesc: 'Geser komponen vektor kolom v₁ dan v₂ untuk melihat bagaimana nilai determinan det(A) tepat sama dengan luas jajar genjang yang dibentuknya.',
        summary: 'Determinan bukan sekadar rumus silang ad - bc; secara geometri ia adalah faktor skala luas (2D) atau volume (3D) dari transformasi matriks.',
        sections: [
            {
                heading: '1. Determinan & Invers Matriks 2×2',
                body: `
                    <p>Untuk matriks $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, determinannya $\\det(A) = ad - bc$. Jika $\\det(A) \\neq 0$, matriks memiliki invers:</p>
                    <div class="formula-box">
                        $$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$
                    </div>
                    <p>Jika $\\det(A) = 0$, matriks disebut <strong>singular</strong> (tidak punya invers, artinya transformasinya memipihkan ruang sehingga luasnya nol).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Determinan &amp; Invers (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Determinan &amp; Invers:</strong><br>
                                $A = \\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix} \\Rightarrow \\det(A) = 4(3) - 2(1) = \\mathbf{10}$.<br>
                                $A^{-1} = \\frac{1}{10} \\begin{pmatrix} 3 & -2 \\\\ -1 & 4 \\end{pmatrix}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Nilai $x$ agar Matriks Singular ($\det = 0$):</strong><br>
                                Agar $B = \\begin{pmatrix} x & 6 \\\\ 2 & 3 \\end{pmatrix}$ tidak punya invers, $3x - 12 = 0 \\Rightarrow x = \\mathbf{4}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Agar matriks A = [[k, 4], [2, 8]] bersifat singular (tidak memiliki invers), berapakah nilai k?',
                clue: 'Matriks singular memiliki determinan = 0: $(k)(8) - (4)(2) = 0$.',
                options: ['0', '1', '2', '4'],
                correctIndex: 1,
                explanation: '8k - 8 = 0 ⇒ k = 1.'
            },
            {
                question: 'Jika determinan matriks A berukuran 2×2 adalah 5, berapakah determinan dari matriks 2A?',
                clue: 'Hati-hati! Mengalikan matriks $n\\times n$ dengan skalar $c$ mengalikan determinannya dengan $c^n$, bukan $c$. Di sini $n = 2$.',
                options: ['10', '20', '25', '5'],
                correctIndex: 1,
                explanation: 'det(cA) = cⁿ det(A) = 2² × 5 = 4 × 5 = 20.'
            },
            {
                question: 'Jika det(A) = 4 dan det(B) = 3, berapakah nilai dari det(A · B)?',
                clue: 'Gunakan sifat determinan perkalian: $\\det(AB) = \\det(A) \\cdot \\det(B)$.',
                options: ['7', '12', '1', '4/3'],
                correctIndex: 1,
                explanation: 'det(AB) = det(A) × det(B) = 4 × 3 = 12.'
            }
        ]
    },
    {
        id: 'la-3-vectorspace',
        stage: 3,
        tier: 'Aljabar Linear I',
        tierColor: 'emerald',
        title: 'Ruang Vektor, Basis, Dimensi, & Rank',
        subtitle: 'Kombinasi linear, Span, kebebasan linear, & Teorema Rank-Nullity',
        duration: '30 Menit',
        labId: 'lab-la-span',
        labTitle: 'Simulator Kombinasi Linear (Span v₁, v₂)',
        labDesc: 'Geser skalar c₁ dan c₂ untuk melihat bagaimana vektor hasil c₁v₁ + c₂v₂ dapat menjangkau titik-titik di bidang 2D.',
        summary: 'Memahami struktur abstrak Ruang Vektor: himpunan vektor pembangun minimal (Basis) dan ukuran derajat kebebasannya (Dimensi).',
        sections: [
            {
                heading: '1. Bebas Linear, Basis, & Teorema Rank-Nullity',
                body: `
                    <ul>
                        <li><strong>Basis:</strong> Sekumpulan vektor yang <em>bebas linear</em> (tidak ada yang merupakan kelipatan/kombinasi yang lain) dan sanggup membangun seluruh ruang (<em>Span</em>).</li>
                        <li><strong>Dimensi:</strong> Jumlah vektor di dalam Basis (misal $\\mathbb{R}^3$ berdimensi 3).</li>
                        <li><strong>Teorema Rank-Nullity:</strong> Untuk matriks $A$ dengan $n$ kolom, berlaku $\\text{rank}(A) + \\text{nullity}(A) = n$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh cek Kebebasan Linear &amp; Rank-Nullity</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Cek Bebas Linear:</strong> $\\mathbf{v}_1 = (1, 2)$ dan $\\mathbf{v}_2 = (2, 4)$ <em>tidak</em> bebas linear (bergantung linear) karena $\\mathbf{v}_2 = 2\\mathbf{v}_1$.</li>
                            </div>
                            <div class="example-item">
                                <strong>2. Rank-Nullity:</strong> Matriks $A$ berukuran $3 \\times 5$ ($n = 5$ kolom) punya $\\text{rank}(A) = 3$. Maka dimensi ruang nolnya $\\text{nullity}(A) = 5 - 3 = \\mathbf{2}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dua vektor (1, 0) dan (0, 1) di ℝ² membentuk...',
                clue: 'Keduanya tegak lurus, tidak saling berkelipatan, dan dapat membangun seluruh titik (x, y) di ℝ².',
                options: ['Basis standar untuk ℝ²', 'Himpunan bergantung linear', 'Matriks singular', 'Ruang nol'],
                correctIndex: 0,
                explanation: 'Vektor (1, 0) dan (0, 1) bebas linear dan merentang (span) seluruh ℝ², sehingga merupakan basis standar.'
            },
            {
                question: 'Diketahui matriks A berukuran 4 × 6 memiliki rank(A) = 4. Berapakah dimensi ruang nol (nullity) dari A?',
                clue: 'Gunakan Teorema Rank-Nullity: $\\text{rank}(A) + \\text{nullity}(A) = \\text{jumlah kolom } (n=6)$.',
                options: ['0', '2', '4', '6'],
                correctIndex: 1,
                explanation: 'nullity(A) = 6 - 4 = 2.'
            },
            {
                question: 'Jika himpunan {v₁, v₂, v₃} di ℝ² berisi 3 vektor, apakah mungkin ketiganya bebas linear?',
                clue: 'Jumlah maksimal vektor yang bebas linear di ruang berdimensi 2 adalah 2.',
                options: [
                    'Tidak mungkin, pasti bergantung linear karena jumlahnya melebihi dimensi ruang (2)',
                    'Selalu bebas linear',
                    'Mungkin jika semuanya nol',
                    'Mungkin jika determinannya nol'
                ],
                correctIndex: 0,
                explanation: 'Di ruang berdimensi d, himpunan dengan lebih dari d vektor selalu bergantung linear.'
            }
        ]
    },
    {
        id: 'la-4-trans',
        stage: 4,
        tier: 'Aljabar Linear II',
        tierColor: 'sky',
        title: 'Transformasi Linear & Matriks Representasi',
        subtitle: 'Rotasi, Refleksi, Shearing, Kernel, & Range',
        duration: '30 Menit',
        labId: 'lab-la-trans',
        labTitle: 'Simulator Transformasi Linear 2D',
        labDesc: 'Pilih jenis transformasi (Rotasi, Shearing, Skala, atau Refleksi) untuk melihat bagaimana matriks mengubah bentuk persegi satuan di bidang 2D.',
        summary: 'Memasuki Aljabar Linear II: melihat matriks bukan sekadar kotak angka, melainkan mesin pemindah/pengubah ruang (Transformasi Linear).',
        sections: [
            {
                heading: '1. Sifat Transformasi Linear, Kernel, & Range',
                body: `
                    <p>Pemetaan $T: V \\to W$ disebut <strong>linear</strong> jika menjaga penjumlahan dan perkalian skalar: $T(a\\mathbf{u} + b\\mathbf{v}) = aT(\\mathbf{u}) + bT(\\mathbf{v})$ (garis lurus tetap lurus dan titik asal $(0,0)$ tidak berpindah).</p>
                    <ul>
                        <li><strong>Kernel ($\\ker(T)$):</strong> Semua vektor input yang dipetakan menjadi $\\mathbf{0}$.</li>
                        <li><strong>Matriks Rotasi sudut $\\theta$:</strong> $R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh Transformasi Rotasi 90° &amp; Cek Linearitas</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Rotasi 90° berlawanan jarum jam:</strong><br>
                                $\\cos 90^\\circ = 0, \\sin 90^\\circ = 1 \\Rightarrow R(90^\\circ) = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$. Titik $(3, 0)$ berputar menjadi $(0, 3)$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Manakah pemetaan T: ℝ² → ℝ² berikut yang BUKAN merupakan transformasi linear?',
                clue: 'Transformasi linear wajib memetakan titik asal $(0, 0)$ ke $(0, 0)$.',
                options: [
                    'T(x, y) = (2x, x + y)',
                    'T(x, y) = (x + 1, y)',
                    'T(x, y) = (-y, x)',
                    'T(x, y) = (0, 0)'
                ],
                correctIndex: 1,
                explanation: 'T(0, 0) = (1, 0) ≠ (0, 0), sehingga T(x, y) = (x + 1, y) adalah translasi (bukan transformasi linear).'
            },
            {
                question: 'Kumpulan seluruh vektor v sehingga T(v) = 0 disebut...',
                clue: 'Bahasa Inggrisnya berarti "inti" (atau Ruang Nol).',
                options: ['Range', 'Kernel (Ruang Nol)', 'Basis', 'Determinan'],
                correctIndex: 1,
                explanation: 'Kernel dari T adalah himpunan semua vektor yang dipetakan ke vektor nol.'
            },
            {
                question: 'Jika titik (1, 0) diputar 90° berlawanan jarum jam mengelilingi titik asal, hasilnya adalah...',
                clue: 'Sumbu-x positif diputar 90° berlawanan jarum jam menuju sumbu-y positif.',
                options: ['(0, 1)', '(0, -1)', '(-1, 0)', '(1, 1)'],
                correctIndex: 0,
                explanation: 'Rotasi 90° memetakan (1, 0) ke (0, 1).'
            }
        ]
    },
    {
        id: 'la-5-eigen',
        stage: 5,
        tier: 'Aljabar Linear II',
        tierColor: 'sky',
        title: 'Nilai Eigen, Vektor Eigen, & Diagonalisasi',
        subtitle: 'A v = λ v, persamaan karakteristik, Rantai Markov, & getaran',
        duration: '35 Menit',
        labId: 'lab-la-eigen',
        labTitle: 'Visualizer Vektor Eigen (Arah Tetap saat Transformasi)',
        labDesc: 'Ubah sudut vektor uji untuk melihat bahwa hanya pada sudut tertentu (Vektor Eigen) vektor hasil A·v sejajar sempurna dengan vektor awalnya v!',
        summary: 'Konsep paling berpengaruh dari Aljabar Linear di sains & teknik: mencari arah istimewa (vektor eigen) yang tidak berputar saat dikenai matriks.',
        sections: [
            {
                heading: '1. Nilai Eigen (λ) & Vektor Eigen (v)',
                body: `
                    <p>Sebuah vektor tak nol $\\mathbf{v}$ disebut <strong>vektor eigen</strong> dari matriks $A$ jika saat dikalikan $A$, arahnya tidak berubah—hanya memanjang/memendek sebesar faktor skalar $\\lambda$ (<strong>nilai eigen</strong>):</p>
                    <div class="formula-box">
                        $$A\\mathbf{v} = \\lambda \\mathbf{v} \\quad \\Longleftrightarrow \\quad \\det(A - \\lambda I) = 0$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung Nilai Eigen &amp; Aplikasi Rantai Markov</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Nilai Eigen $A = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}$:</strong><br>
                                $\\det\\begin{pmatrix} 5-\\lambda & 0 \\\\ 0 & 2-\\lambda \\end{pmatrix} = (5-\\lambda)(2-\\lambda) = 0 \\Rightarrow \\lambda_1 = \\mathbf{5}, \\lambda_2 = \\mathbf{2}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Aplikasi Ekonomi &amp; PageRank Google (Rantai Markov):</strong><br>
                                Kondisi stabil jangka panjang pangsa pasar atau peringkat halaman web adalah vektor eigen yang bersesuaian dengan nilai eigen $\\lambda = 1$!
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui matriks A dan vektor v = (1, 2) memenuhi A·v = (3, 6). Berapakah nilai eigen (λ) yang bersesuaian?',
                clue: 'Perhatikan $(3, 6) = ? \\times (1, 2)$.',
                options: ['1', '2', '3', '6'],
                correctIndex: 2,
                explanation: 'A·v = (3, 6) = 3(1, 2) = 3v, maka λ = 3.'
            },
            {
                question: 'Persamaan yang diselesaikan untuk mencari semua nilai eigen λ dari matriks A adalah...',
                clue: 'Agar $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$ punya solusi tak nol, matriks $(A - \\lambda I)$ harus singular (determinannya nol).',
                options: ['det(A - λI) = 0', 'A + λI = 0', 'det(A) = λ', 'A⁻¹ = λI'],
                correctIndex: 0,
                explanation: 'Nilai eigen adalah akar dari persamaan karakteristik det(A - λI) = 0.'
            },
            {
                question: 'Nilai eigen dari matriks segitiga atas [[4, 7], [0, 9]] adalah...',
                clue: 'Untuk matriks diagonal maupun matriks segitiga, nilai eigennya langsung terlihat pada elemen diagonal utamanya.',
                options: ['4 dan 7', '4 dan 9', '7 dan 9', '0 dan 9'],
                correctIndex: 1,
                explanation: 'det([[4-λ, 7], [0, 9-λ]]) = (4-λ)(9-λ) = 0 ⇒ λ = 4 dan 9.'
            }
        ]
    },
    {
        id: 'la-6-orthog',
        stage: 6,
        tier: 'Aljabar Linear II',
        tierColor: 'amber',
        title: 'Ortogonalitas, Gram-Schmidt, & Least Squares',
        subtitle: 'Proyeksi vektor, basis ortonormal, & regresi kuadrat terkecil',
        duration: '30 Menit',
        labId: 'lab-la-proj',
        labTitle: 'Simulator Proyeksi Ortogonal Vektor',
        labDesc: 'Geser arah vektor u untuk melihat bayangan proyeksinya di atas vektor v beserta komponen galat yang selalu tegak lurus.',
        summary: 'Ketika data eksperimen terlalu banyak sehingga SPL A x = b tidak punya solusi eksak, kita memproyeksikan b untuk mencari solusi terbaik (Least Squares).',
        sections: [
            {
                heading: '1. Proyeksi Ortogonal & Persamaan Normal Least Squares',
                body: `
                    <p><strong>Proyeksi</strong> vektor $\\mathbf{u}$ ke $\\mathbf{v}$ adalah $\\text{proj}_{\\mathbf{v}}\\mathbf{u} = \\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\mathbf{v}\\cdot\\mathbf{v}}\\mathbf{v}$. Prinsip inilah yang dipakai dalam <strong>Regresi Linear (Least Squares)</strong> saat mencari garis terbaik untuk data yang tidak segaris:</p>
                    <div class="formula-box">
                        $$A^T A \\hat{\\mathbf{x}} = A^T \\mathbf{b}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Proyeksi Vektor</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Proyeksikan $\\mathbf{u} = (3, 4)$ ke sumbu-x $\\mathbf{v} = (1, 0)$:<br>
                                $\\frac{(3)(1) + (4)(0)}{1^2 + 0^2} (1, 0) = \\mathbf{(3, 0)}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam metode Least Squares untuk sistem tak konsisten Ax = b, persamaan normal yang diselesaikan untuk mencari taksiran terbaik x̂ adalah...',
                clue: 'Kalikan kedua sisi $A\\hat{\\mathbf{x}} = \\mathbf{b}$ dari kiri dengan transpos $A^T$.',
                options: ['A x̂ = b', 'Aᵀ A x̂ = Aᵀ b', 'A Aᵀ x̂ = b', 'x̂ = A b'],
                correctIndex: 1,
                explanation: 'Persamaan normal Least Squares adalah Aᵀ A x̂ = Aᵀ b.'
            },
            {
                question: 'Apa tujuan utama dari Proses Gram-Schmidt?',
                clue: 'Mengubah sekumpulan vektor basis biasa menjadi basis yang saling tegak lurus (dan panjangnya 1).',
                options: [
                    'Mengubah basis sembarang menjadi basis ortogonal / ortonormal',
                    'Mencari determinan matriks',
                    'Menghitung turunan matriks',
                    'Membuat matriks menjadi singular'
                ],
                correctIndex: 0,
                explanation: 'Proses Gram-Schmidt menghasilkan himpunan vektor yang saling ortogonal (atau ortonormal).'
            },
            {
                question: 'Berapakah panjang (norm) dari vektor v = (3, 4)?',
                clue: 'Gunakan Teorema Pythagoras: $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2}$.',
                options: ['5', '7', '12', '25'],
                correctIndex: 0,
                explanation: '√(9 + 16) = √25 = 5.'
            }
        ]
    },
    {
        id: 'la-7-svd',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Matriks Simetris & Singular Value Decomposition (SVD)',
        subtitle: 'Teorema Spektral, PCA, & kompresi data/citra dengan SVD',
        duration: '35 Menit',
        labId: 'lab-la-svd',
        labTitle: 'Simulator Aproksimasi Rank-k (Intuisi SVD & Kompresi)',
        labDesc: 'Geser jumlah nilai singular yang dipertahankan (Rank k) untuk melihat bagaimana sebagian kecil komponen utama sudah cukup merekonstruksi pola data.',
        summary: 'Puncak Aljabar Linear Modern: SVD memfaktorkan matriks ukuran APA SAJA (tidak harus persegi) dan menjadi mesin utama di balik PCA, sistem rekomendasi, & kompresi gambar.',
        sections: [
            {
                heading: '1. Teorema Spektral & SVD (A = U Σ Vᵀ)',
                body: `
                    <p>Untuk matriks simetris ($A = A^T$), semua nilai eigennya dijamin <strong>real</strong> dan vektor eigennya <strong>saling tegak lurus</strong>. Untuk matriks persegi panjang ukuran $m \\times n$ apa pun, kita gunakan <strong>SVD</strong>:</p>
                    <div class="formula-box">
                        $$A = U \\Sigma V^T$$
                    </div>
                    <p>Di mana $\\Sigma$ berisi <strong>Nilai Singular ($\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$)</strong> yang merupakan akar dari nilai eigen $A^T A$. Dengan hanya menyimpan beberapa nilai singular terbesar, kita bisa mengompres ukuran gambar atau mereduksi dimensi data (PCA) tanpa banyak kehilangan informasi!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Keunggulan utama Singular Value Decomposition (SVD) dibanding diagonalisasi eigen biasa adalah...',
                clue: 'Diagonalisasi biasa hanya berlaku untuk matriks persegi tertentu, sedangkan SVD berlaku untuk...',
                options: [
                    'SVD berlaku untuk semua matriks berukuran m × n apa pun (tidak harus persegi)',
                    'SVD hanya berlaku untuk matriks 2×2',
                    'SVD selalu menghasilkan nilai singular negatif',
                    'SVD hanya dipakai di geometri dasar'
                ],
                correctIndex: 0,
                explanation: 'Setiap matriks real atau kompleks berukuran m × n selalu memiliki faktorisasi SVD A = U Σ Vᵀ.'
            },
            {
                question: 'Untuk matriks simetris real (A = Aᵀ), Teorema Spektral menjamin bahwa...',
                clue: 'Matriks simetris punya sifat terbaik: nilai eigennya tidak pernah bilangan imajiner.',
                options: [
                    'Semua nilai eigennya real dan vektor eigen dari nilai eigen berbeda saling ortogonal',
                    'Determinannya selalu nol',
                    'Semua nilai eigennya kompleks',
                    'Tidak memiliki invers'
                ],
                correctIndex: 0,
                explanation: 'Teorema Spektral menyatakan matriks simetris real selalu dapat didiagonalisasi secara ortogonal dengan nilai eigen real.'
            },
            {
                question: 'Nilai singular σ_i dari matriks A berkaitan erat dengan nilai eigen dari matriks Aᵀ A melalui hubungan...',
                clue: 'Nilai singular adalah akar kuadrat dari nilai eigen $A^T A$.',
                options: ['σ_i = λ_i²', 'σ_i = √λ_i', 'σ_i = 1 / λ_i', 'σ_i = -λ_i'],
                correctIndex: 1,
                explanation: 'Nilai singular σ_i = √λ_i(Aᵀ A).'
            }
        ]
    }
];
