/**
 * syllabus.js — Fungsi Variabel Kompleks / Analisis Kompleks (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'ca-1-argand',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Bilangan Kompleks, Bidang Argand, & Rumus Euler',
        subtitle: 'Bentuk Kartesius, Polar, Modulus, & Teorema De Moivre',
        duration: '25 Menit',
        labId: 'lab-ca-argand',
        labTitle: 'Simulator Bidang Argand & Perkalian Kompleks',
        labDesc: 'Ubah sudut θ₁ dan θ₂ untuk melihat bagaimana perkalian z₁ · z₂ memutar vektor (sudut dijumlahkan) dan mengalikan panjangnya.',
        summary: 'Bilangan kompleks z = x + iy memperluas garis bilangan 1D menjadi bidang 2D (Bidang Argand) di mana perkalian berarti rotasi dan penskalaan.',
        sections: [
            {
                heading: '1. Bentuk Polar & Rumus Euler (e^(iθ) = cos θ + i sin θ)',
                body: `
                    <p>Bilangan kompleks $z = x + iy$ (dengan $i^2 = -1$) memiliki panjang <strong>Modulus</strong> $r = |z| = \\sqrt{x^2 + y^2}$ dan sudut <strong>Argumen</strong> $\\theta$. Menggunakan <strong>Rumus Euler</strong>, kita mendapat bentuk eksponensial:</p>
                    <div class="formula-box">
                        $$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}, \\qquad z^n = r^n e^{in\\theta} \\text{ (De Moivre)}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Modulus, Polar, &amp; Rumus Euler ($e^{i\\pi} + 1 = 0$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mengubah ke Bentuk Polar:</strong> $z = 1 + i \\Rightarrow r = \\sqrt{1^2+1^2} = \\sqrt{2}$ dan $\\theta = 45^\\circ = \\frac{\\pi}{4}$, jadi $z = \\mathbf{\\sqrt{2} e^{i\\pi/4}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Identitas Terindah Matematika:</strong> Untuk $\\theta = \\pi$, $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1 + 0 = -1 \\Rightarrow \\mathbf{e^{i\\pi} + 1 = 0}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah nilai Modulus |z| dari bilangan kompleks z = 3 - 4i?',
                clue: 'Gunakan $|z| = \\sqrt{x^2 + y^2} = \\sqrt{3^2 + (-4)^2}$.',
                options: ['1', '5', '7', '25'],
                correctIndex: 1,
                explanation: '|3 - 4i| = √(9 + 16) = √25 = 5.'
            },
            {
                question: 'Menurut Rumus Euler, berapakah nilai dari e^(iπ)?',
                clue: 'Substitusikan $\\theta = \\pi$ ke dalam $\\cos\\theta + i\\sin\\theta$.',
                options: ['1', '-1', 'i', '-i'],
                correctIndex: 1,
                explanation: 'e^(iπ) = cos(π) + i sin(π) = -1 + 0 = -1.'
            },
            {
                question: 'Secara geometri di Bidang Argand, mengalikan suatu bilangan kompleks z dengan i (yaitu e^(iπ/2)) berarti...',
                clue: 'Bilangan $i$ punya modulus $1$ dan sudut $\\pi/2 = 90^\\circ$.',
                options: [
                    'Memutar z sebesar 90° berlawanan jarum jam',
                    'Menggeser z ke kanan sejauh 1 satuan',
                    'Memperpanjang z menjadi dua kali lipat',
                    'Mencerminkan z terhadap sumbu-x'
                ],
                correctIndex: 0,
                explanation: 'Mengalikan dengan i = e^(iπ/2) memutar vektor sebesar 90° berlawanan jarum jam.'
            }
        ]
    },
    {
        id: 'ca-2-cr',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Fungsi Analitik & Persamaan Cauchy-Riemann',
        subtitle: 'Keterdiferensialan kompleks, holomorfik, & pemetaan konformal',
        duration: '30 Menit',
        labId: 'lab-ca-cr',
        labTitle: 'Visualizer Pemetaan Konformal w = z²',
        labDesc: 'Lihat bagaimana fungsi analitik w = z² memetakan garis kisi siku-siku menjadi kurva parabola yang tetap berpotongan tegak lurus (90°).',
        summary: 'Syarat sebuah fungsi kompleks f(z) = u + iv dapat diturunkan jauh lebih ketat daripada kalkulus real—ia wajib memenuhi Persamaan Cauchy-Riemann.',
        sections: [
            {
                heading: '1. Persamaan Cauchy-Riemann (CR)',
                body: `
                    <p>Untuk $f(z) = u(x, y) + i v(x, y)$, agar turunannya $f'(z)$ sama dari arah sumbu-$x$ maupun sumbu-$y$, harus dipenuhi <strong>Persamaan Cauchy-Riemann</strong>:</p>
                    <div class="formula-box">
                        $$\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y} \\qquad \\text{dan} \\qquad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$$
                    </div>
                    <p>Jika syarat ini terpenuhi di suatu daerah terbuka (dan turunan parsialnya kontinu), $f$ disebut <strong>Analitik (Holomorfik)</strong>. Menariknya, baik $u$ maupun $v$ otomatis menjadi fungsi harmonik ($\\nabla^2 u = 0$, sangat berguna di fisika elektrostatika &amp; fluida!).</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Manakah pasangan persamaan yang merupakan syarat wajib Persamaan Cauchy-Riemann untuk f(z) = u + iv?',
                clue: 'Ingat $u_x = v_y$ dan yang satunya bertanda minus.',
                options: [
                    'u_x = v_y dan u_y = -v_x',
                    'u_x = -v_y dan u_y = v_x',
                    'u_x = u_y dan v_x = v_y',
                    'u_x + v_y = 1'
                ],
                correctIndex: 0,
                explanation: 'Persamaan Cauchy-Riemann adalah ∂u/∂x = ∂v/∂y dan ∂u/∂y = -∂v/∂x.'
            },
            {
                question: 'Mengapa fungsi konjugat f(z) = z̄ = x - iy TIDAK analitik di mana pun?',
                clue: 'Di sini $u = x$ ($u_x = 1$) dan $v = -y$ ($v_y = -1$). Apakah $u_x = v_y$?',
                options: [
                    'Karena u_x = 1 sedangkan v_y = -1 (melanggar Cauchy-Riemann)',
                    'Karena tidak kontinu',
                    'Karena bernilai nol di (0,0)',
                    'Karena tidak punya bagian imajiner'
                ],
                correctIndex: 0,
                explanation: 'u_x = 1 ≠ -1 = v_y, sehingga f(z) = z̄ gagal memenuhi persamaan Cauchy-Riemann di setiap titik.'
            },
            {
                question: 'Sifat geometri khas dari fungsi analitik (dengan f\'(z) ≠ 0) saat memetakan bidang kompleks adalah menjaga besar sudut perpotongan antar kurva, yang disebut pemetaan...',
                clue: 'Berasal dari kata "conformal" (mempertahankan sudut lokal).',
                options: ['Konformal', 'Singular', 'Diskrit', 'Divergen'],
                correctIndex: 0,
                explanation: 'Pemetaan oleh fungsi analitik dengan f\'(z) ≠ 0 bersifat konformal (menjaga besar dan arah sudut).'
            }
        ]
    },
    {
        id: 'ca-3-elem',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Fungsi Elementer Kompleks (eᶻ, ln z, sin z)',
        subtitle: 'Keperiodikan eksponensial kompleks & logaritma bernilai banyak',
        duration: '25 Menit',
        labId: 'lab-ca-exp',
        labTitle: 'Simulator Lintasan e^(a + it) di Bidang Kompleks',
        labDesc: 'Ubah bagian real (a) dan imajiner (t) untuk melihat bagaimana a mengatur jari-jari spiral e^a dan t memutar posisi di bidang kompleks.',
        summary: 'Di dunia kompleks, fungsi eᶻ menjadi periodik terhadap arah imajiner, dan sin(z) tidak lagi terbatas di [-1, 1]!',
        sections: [
            {
                heading: '1. Eksponensial & Logaritma Kompleks',
                body: `
                    <ul>
                        <li><strong>Eksponensial:</strong> $e^{x+iy} = e^x(\\cos y + i\\sin y)$, sehingga $|e^z| = e^x$ dan $e^{z + 2\\pi i} = e^z$ (periodik dengan periode $2\\pi i$!).</li>
                        <li><strong>Logaritma Kompleks:</strong> $\\ln(z) = \\ln|z| + i(\\arg(z) + 2k\\pi)$ bernilai banyak (<em>multi-valued</em>) karena sudut $\\theta$ berulang setiap $2\\pi$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung Nilai Utama Logaritma $\\text{Ln}(-1)$ &amp; $i^i$</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. $\\text{Ln}(-1)$:</strong> Karena $|-1| = 1$ dan sudut utamanya $\\pi$, maka $\\text{Ln}(-1) = \\ln(1) + i\\pi = \\mathbf{i\\pi}$!
                            </div>
                            <div class="example-item">
                                <strong>2. Keajaiban $i^i$:</strong> $i = e^{i\\pi/2} \\Rightarrow i^i = (e^{i\\pi/2})^i = e^{i^2 \\pi/2} = \\mathbf{e^{-\\pi/2} \\approx 0{,}2079}$ (bilangan real murni!).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah nilai modulus |e^(2 + 5i)|?',
                clue: 'Karena $|e^{iy}| = |\\cos y + i\\sin y| = 1$, maka $|e^{x+iy}| = e^x$.',
                options: ['e²', 'e⁵', '2 + 5', '1'],
                correctIndex: 0,
                explanation: '|e^(2+5i)| = e² · |e^(5i)| = e² · 1 = e².'
            },
            {
                question: 'Berapakah nilai utama logaritma kompleks Ln(-1)?',
                clue: 'Gunakan $\\text{Ln}(z) = \\ln|z| + i\\,\\text{Arg}(z)$ dengan $|-1|=1$ dan $\\text{Arg}(-1)=\\pi$.',
                options: ['0', '-1', 'iπ', '2πi'],
                correctIndex: 2,
                explanation: 'Ln(-1) = ln(1) + iπ = iπ.'
            },
            {
                question: 'Fungsi eksponensial kompleks eᶻ bersifat periodik dengan periode...',
                clue: 'Ingat $e^{2\\pi i} = \\cos(2\\pi) + i\\sin(2\\pi) = 1$.',
                options: ['2π', '2πi', 'π', '1'],
                correctIndex: 1,
                explanation: 'e^(z + 2πi) = e^z · e^(2πi) = e^z · 1 = e^z.'
            }
        ]
    },
    {
        id: 'ca-4-cauchy',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Integral Kontur & Teorema Integral Cauchy',
        subtitle: 'Teorema Cauchy-Goursat & Rumus Integral Cauchy',
        duration: '30 Menit',
        labId: 'lab-ca-cauchy',
        labTitle: 'Visualizer Kontur Tertutup & Singularitas z₀',
        labDesc: 'Geser posisi titik kutub z₀ agar berada di DALAM atau di LUAR lingkaran kontur C untuk melihat kapan integral tertutup bernilai 0 vs 2πi.',
        summary: 'Salah satu keajaiban terbesar Analisis Kompleks: integral fungsi analitik mengelilingi lintasan tertutup mana pun selalu bernilai NOL!',
        sections: [
            {
                heading: '1. Teorema Cauchy-Goursat & Rumus Integral Cauchy',
                body: `
                    <ul>
                        <li><strong>Teorema Cauchy-Goursat:</strong> Jika $f(z)$ analitik di seluruh bagian dalam dan pada lintasan tertutup sederhana $C$, maka $\\oint_C f(z)\\,dz = \\mathbf{0}$.</li>
                        <li><strong>Rumus Integral Cauchy:</strong> Jika ada satu titik lubang $z_0$ di dalam $C$, maka:
                            <div class="formula-box">$$\\oint_C \\frac{f(z)}{z - z_0}\\,dz = 2\\pi i \\cdot f(z_0)$$</div>
                        </li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika C adalah lingkaran satuan |z| = 1 berlawanan jarum jam, berapakah nilai dari ∮_C eᶻ dz?',
                clue: 'Fungsi $e^z$ analitik di seluruh bidang kompleks (tidak ada singularitas di dalam $|z|=1$).',
                options: ['2πi', '0', 'e', '1'],
                correctIndex: 1,
                explanation: 'Menurut Teorema Cauchy-Goursat, karena eᶻ analitik di dalam dan pada C, integral tertutupnya = 0.'
            },
            {
                question: 'Dengan Rumus Integral Cauchy, berapakah nilai ∮_C (z² + 3)/(z - 1) dz pada kontur lingkaran |z| = 2?',
                clue: 'Titik $z_0 = 1$ berada DI DALAM lingkaran $|z| = 2$. Gunakan $2\\pi i \\cdot f(1)$ dengan $f(z) = z^2 + 3$.',
                options: ['0', '4πi', '8πi', '2πi'],
                correctIndex: 2,
                explanation: '2πi · f(1) = 2πi · (1² + 3) = 8πi.'
            },
            {
                question: 'Jika titik z₀ = 5 berada di LUAR lingkaran |z| = 2, maka nilai ∮_{|z|=2} 1/(z - 5) dz adalah...',
                clue: 'Karena $z_0 = 5$ di luar kontur, fungsi $1/(z-5)$ analitik di seluruh bagian dalam lingkaran $|z| = 2$.',
                options: ['0', '2πi', '-2πi', '1/5'],
                correctIndex: 0,
                explanation: 'Karena tidak ada singularitas di dalam kontur |z| = 2, integralnya = 0.'
            }
        ]
    },
    {
        id: 'ca-5-laurent',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Deret Taylor, Deret Laurent, & Klasifikasi Singularitas',
        subtitle: 'Jari-jari konvergensi, pangkat negatif, & jenis kutub (pole)',
        duration: '30 Menit',
        labId: 'lab-ca-laurent',
        labTitle: 'Simulator Jari-jari Konvergensi Taylor',
        labDesc: 'Pindahkan posisi titik singularitas z₀ untuk melihat bagaimana lingkaran konvergensi Deret Taylor selalu berhenti tepat di singularitas terdekat.',
        summary: 'Deret Laurent memperluas Deret Taylor dengan mengizinkan pangkat negatif (z - z₀)⁻ⁿ untuk memetakan perilaku fungsi di sekitar titik singularitas.',
        sections: [
            {
                heading: '1. Deret Laurent & 3 Jenis Singularitas Terisolasi',
                body: `
                    <p>Di sekitar singularitas $z_0$, ekspansi Laurent berbentuk $f(z) = \\sum_{n=0}^\\infty a_n (z-z_0)^n + \\sum_{n=1}^\\infty \\frac{b_n}{(z-z_0)^n}$. Berdasarkan bagian pangkat negatifnya (<em>Principal Part</em>), ada 3 jenis singularitas:</p>
                    <ul>
                        <li><strong>Terhapuskan (Removable):</strong> Tidak ada pangkat negatif ($b_n = 0$ semua), contoh $\\frac{\\sin z}{z}$ di $z=0$.</li>
                        <li><strong>Kutub (Pole) Orde-$m$:</strong> Pangkat negatifnya berhenti hingga $(z-z_0)^{-m}$, contoh $\\frac{1}{(z-2)^3}$ punya kutub orde-3 di $z=2$.</li>
                        <li><strong>Singularitas Esensial:</strong> Pangkat negatifnya ada tak terhingga banyaknya, contoh $e^{1/z}$ di $z=0$.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Fungsi f(z) = 1 / (z - 3)² memiliki jenis singularitas apa di titik z = 3?',
                clue: 'Perhatikan pangkat penyebut $(z - 3)$ adalah $2$.',
                options: [
                    'Singularitas terhapuskan',
                    'Kutub (Pole) orde-2',
                    'Singularitas esensial',
                    'Analitik di z = 3'
                ],
                correctIndex: 1,
                explanation: 'Karena berbentuk (z - 3)⁻², titik z = 3 adalah kutub (pole) orde-2.'
            },
            {
                question: 'Berapakah jari-jari konvergensi Deret Taylor untuk f(z) = 1 / (1 + z²) di sekitar z = 0?',
                clue: 'Penyebut $1 + z^2 = 0$ di $z = \\pm i$. Jarak dari pusat $0$ ke titik singular $\\pm i$ adalah $|\\pm i|$.',
                options: ['0', '1', '2', 'Tak hingga'],
                correctIndex: 1,
                explanation: 'Singularitas terdekat dari z = 0 adalah z = ±i yang berjarak |±i| = 1, sehingga R = 1.'
            },
            {
                question: 'Koefisien khusus pada Deret Laurent yang berada tepat di suku (z - z₀)⁻¹ (yaitu b₁) dikenal sebagai...',
                clue: 'Koefisien inilah yang menentukan nilai integral kontur tertutup.',
                options: ['Modulus', 'Residu', 'Argumen', 'Konjugat'],
                correctIndex: 1,
                explanation: 'Koefisien b₁ pada (z - z₀)⁻¹ disebut Residu dari f di z₀.'
            }
        ]
    },
    {
        id: 'ca-6-residue',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Teorema Residu & Aplikasi Integral Real',
        subtitle: 'Menghitung residu, Teorema Residu Cauchy, & integral tak wajar',
        duration: '35 Menit',
        labId: 'lab-ca-residue',
        labTitle: 'Simulator Teorema Residu pada Kontur',
        labDesc: 'Ubah jari-jari kontur R untuk melihat bagaimana nilai integral berubah melompat setiap kali kontur mencakup kutub baru di dalamnya.',
        summary: 'Puncak Analisis Kompleks: Teorema Residu mengubah perhitungan integral kontur maupun integral tak wajar fisika/teknik yang sulit menjadi penjumlahan aljabar sederhana.',
        sections: [
            {
                heading: '1. Teorema Residu Cauchy & Menghitung Residu',
                body: `
                    <p>Jika kontur tertutup sederhana $C$ mengelilingi beberapa singularitas $z_1, z_2, \\dots, z_k$ di dalamnya, maka:</p>
                    <div class="formula-box">
                        $$\\oint_C f(z)\\,dz = 2\\pi i \\sum_{j=1}^{k} \\text{Res}(f, z_j)$$
                    </div>
                    <p>Untuk <strong>Kutub Sederhana (Orde-1)</strong> di $z_0$: $\\text{Res}(f, z_0) = \\lim_{z \\to z_0} (z - z_0) f(z)$.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh menghitung Integral Real $\\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2}$ dengan Residu!</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Di setengah bidang atas ($\\text{Im}(z) > 0$), fungsi $f(z) = \\frac{1}{z^2 + 1} = \\frac{1}{(z-i)(z+i)}$ hanya punya satu kutub di $z = i$.<br>
                                $\\text{Res}(f, i) = \\lim_{z \\to i} (z - i) \\frac{1}{(z-i)(z+i)} = \\frac{1}{2i}$.<br>
                                Maka $\\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2} = 2\\pi i \\cdot \\left(\\frac{1}{2i}\\right) = \\mathbf{\\pi}$!
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah Residu dari f(z) = 6 / (z - 2) di titik kutub z₀ = 2?',
                clue: 'Hitung $\\lim_{z \\to 2} (z - 2) \\cdot \\frac{6}{z - 2}$.',
                options: ['2', '3', '6', '12πi'],
                correctIndex: 2,
                explanation: 'Res(f, 2) = lim_{z→2} (z - 2) · 6/(z - 2) = 6.'
            },
            {
                question: 'Jika di dalam kontur C terdapat dua kutub dengan residu masing-masing Res₁ = 3 dan Res₂ = -1, berapakah nilai ∮_C f(z) dz?',
                clue: 'Gunakan Teorema Residu: $2\\pi i \\cdot (\\text{Res}_1 + \\text{Res}_2)$.',
                options: ['2', '4πi', '6πi', '2πi'],
                correctIndex: 1,
                explanation: '2πi × (3 + (-1)) = 2πi × 2 = 4πi.'
            },
            {
                question: 'Berapakah Residu dari f(z) = 1 / (z² + 4) di kutub z₀ = 2i?',
                clue: 'Faktorkan $z^2 + 4 = (z - 2i)(z + 2i)$, lalu hitung $\\lim_{z \\to 2i} (z - 2i) f(z)$.',
                options: ['1 / (4i)', '1 / (2i)', '4i', '2i'],
                correctIndex: 0,
                explanation: 'Res(f, 2i) = 1 / (2i + 2i) = 1 / (4i).'
            }
        ]
    }
];
