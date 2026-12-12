/**
 * syllabus.js — Metode Numerik (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'nm-1-bisect',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Galat Numerik & Akar Persamaan (Bisection)',
        subtitle: 'Galat mutlak/relatif & Metode Bagi Dua untuk mencari f(x) = 0',
        duration: '25 Menit',
        labId: 'lab-nm-bisect',
        labTitle: 'Simulator Metode Bisection (Mencari √2)',
        labDesc: 'Geser jumlah iterasi k untuk melihat bagaimana interval [a, b] terus dibelah dua dan selalu mengurung akar x² - 2 = 0.',
        summary: 'Banyak persamaan di dunia nyata (seperti mencari IRR di keuangan atau sudut peluncuran di fisika) tidak punya rumus aljabar eksak—kita mencarinya secara numerik.',
        sections: [
            {
                heading: '1. Metode Bagi Dua (Bisection Method)',
                body: `
                    <p>Jika $f$ kontinu pada $[a, b]$ dan <strong>$f(a) \\cdot f(b) < 0$</strong> (berbeda tanda), Teorema Nilai Antara menjamin ada akar di dalam $(a, b)$. Ambil titik tengah $c = \\frac{a+b}{2}$, lalu buang setengah interval yang tidak memuat perubahan tanda. Setiap langkah, lebar galatnya menyusut tepat setengahnya!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat wajib awal agar Metode Bisection dapat dimulai pada interval [a, b] adalah...',
                clue: 'Agar dijamin ada akar yang memotong sumbu-x, $f(a)$ dan $f(b)$ harus berada di sisi berlawanan (satu positif, satu negatif).',
                options: ['f(a) · f(b) < 0', 'f(a) = f(b)', 'f\'(a) = 0', 'a = 0'],
                correctIndex: 0,
                explanation: 'f(a)·f(b) < 0 berarti f(a) dan f(b) berlawanan tanda, menjamin adanya akar di (a, b).'
            },
            {
                question: 'Jika interval awal Bisection adalah [0, 8] (lebar = 8), berapakah lebar interval maksimum setelah 3 kali iterasi pembelahan?',
                clue: 'Setiap iterasi membagi lebar interval dengan $2$: $8 / 2^3$.',
                options: ['4', '2', '1', '0,5'],
                correctIndex: 2,
                explanation: 'Lebar setelah 3 iterasi = 8 / 2³ = 8 / 8 = 1.'
            },
            {
                question: 'Jika nilai eksak adalah 100 dan hasil hampiran numerik adalah 98, berapakah Galat Relatif-nya?',
                clue: 'Gunakan $|\\text{Eksak} - \\text{Hampiran}| / |\\text{Eksak}| = |100 - 98| / 100$.',
                options: ['2%', '98%', '0,2%', '20%'],
                correctIndex: 0,
                explanation: '|100 - 98| / 100 = 2 / 100 = 2%.'
            }
        ]
    },
    {
        id: 'nm-2-newton',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Metode Terbuka: Newton-Raphson & Secant',
        subtitle: 'Konvergensi kuadratik cepat menggunakan garis singgung',
        duration: '25 Menit',
        labId: 'lab-nm-newton',
        labTitle: 'Simulator Iterasi Newton-Raphson pada x² - 2 = 0',
        labDesc: 'Geser tebakan awal x₀ untuk melihat bagaimana garis singgung melompat sangat cepat menuju akar √2 ≈ 1,4142.',
        summary: 'Newton-Raphson jauh lebih cepat dari Bisection (jumlah digit benar berlipat ganda tiap langkah!), asalkan kita tahu turunannya f\'(x) dan f\'(x) ≠ 0.',
        sections: [
            {
                heading: '1. Rumus Iterasi Newton-Raphson',
                body: `
                    <div class="formula-box">
                        $$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$
                    </div>
                    <p>Jika turunan $f'(x)$ sulit dihitung, kita menggantinya dengan kemiringan tali busur antara dua titik terakhir (<strong>Metode Secant</strong>).</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Diberikan f(x) = x² - 4 dengan tebakan awal x₀ = 3. Berapakah nilai x₁ menggunakan 1 langkah Newton-Raphson?',
                clue: 'Di sini $f(3) = 9 - 4 = 5$ dan $f\'(x) = 2x \\Rightarrow f\'(3) = 6$. Hitung $3 - 5/6$.',
                options: ['2,00', '2,17 (13/6)', '2,50', '1,50'],
                correctIndex: 1,
                explanation: 'x₁ = 3 - (3² - 4)/(2·3) = 3 - 5/6 = 13/6 ≈ 2,17.'
            },
            {
                question: 'Kapan Metode Newton-Raphson akan GAGAL (mengalami pembagian dengan nol)?',
                clue: 'Lihat penyebut pada rumus $x_{n+1} = x_n - f(x_n)/f\'(x_n)$.',
                options: [
                    'Saat f\'(x_n) = 0 (garis singgung mendatar)',
                    'Saat f(x_n) > 0',
                    'Saat x₀ bernilai negatif',
                    'Saat akar berupa bilangan bulat'
                ],
                correctIndex: 0,
                explanation: 'Jika f\'(x_n) = 0, garis singgung sejajar sumbu-x sehingga tidak pernah memotong sumbu-x (pembagian nol).'
            },
            {
                question: 'Metode terbuka yang menggantikan turunan f\'(x) pada Newton-Raphson dengan kemiringan garis potong dua titik sebelumnya disebut...',
                clue: 'Bahasa Latin dari garis potong adalah "secans".',
                options: ['Metode Bisection', 'Metode Secant', 'Aturan Simpson', 'Metode Jacobi'],
                correctIndex: 1,
                explanation: 'Metode Secant mengaproksimasi f\'(x_n) menggunakan beda hingga dua titik sebelumnya.'
            }
        ]
    },
    {
        id: 'nm-3-linear',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'SPL Numerik: LU, Pivoting, & Gauss-Seidel',
        subtitle: 'Menghindari pembagian nol, Faktorisasi LU, & iterasi matriks besar',
        duration: '30 Menit',
        labId: 'lab-nm-iter',
        labTitle: 'Simulator Iterasi Gauss-Seidel (SPL 2×2)',
        labDesc: 'Geser jumlah iterasi untuk melihat pasangan (x, y) bergerak zig-zag menuju solusi eksak sistem persamaan linear.',
        summary: 'Komputer tidak memakai Aturan Cramer untuk matriks 1000×1000 karena terlalu lambat; ia memakai Faktorisasi LU atau metode iteratif Gauss-Seidel.',
        sections: [
            {
                heading: '1. Partial Pivoting, LU, & Gauss-Seidel',
                body: `
                    <ul>
                        <li><strong>Partial Pivoting:</strong> Menukar baris agar elemen diagonal utama (<em>pivot</em>) bernilai paling besar secara mutlak guna mencegah galat pembulatan besar.</li>
                        <li><strong>Faktorisasi LU:</strong> Memecah $A = L \\cdot U$ (segitiga bawah × atas) agar sangat cepat saat menyelesaikan banyak vektor $\\mathbf{b}$ berbeda.</li>
                        <li><strong>Gauss-Seidel:</strong> Metode iteratif yang dijamin konvergen jika matriks bersifat <strong>Dominan Secara Diagonal</strong> ($|a_{ii}| > \\sum_{j \\neq i} |a_{ij}|$).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat cukup agar metode iterasi Jacobi dan Gauss-Seidel DIJAMIN konvergen menuju solusi eksak adalah matriks A bersifat...',
                clue: 'Nilai mutlak elemen diagonal utama harus lebih besar dari jumlah nilai mutlak elemen lain di baris yang sama.',
                options: ['Singular', 'Dominan secara diagonal', 'Simetris miring', 'Berukuran 2×2 saja'],
                correctIndex: 1,
                explanation: 'Matriks yang dominan secara diagonal menjamin konvergensi iterasi Jacobi dan Gauss-Seidel.'
            },
            {
                question: 'Mengapa "Partial Pivoting" (menukar baris) penting dilakukan dalam Eliminasi Gauss di komputer?',
                clue: 'Membagi dengan angka yang sangat kecil (mendekati nol) memperbesar galat pembulatan komputer.',
                options: [
                    'Untuk menghindari pembagian dengan nol atau angka sangat kecil agar galat pembulatan minimal',
                    'Agar matriks menjadi persegi panjang',
                    'Untuk mengubah tanda determinan menjadi nol',
                    'Agar tidak perlu substitusi balik'
                ],
                correctIndex: 0,
                explanation: 'Partial pivoting memilih elemen terbesar sebagai pivot untuk menjaga stabilitas numerik.'
            },
            {
                question: 'Kelebihan utama Faktorisasi A = LU dibanding Eliminasi Gauss biasa adalah...',
                clue: 'Jika matriks koefisien $A$ tetap sama namun ruas kanan $\\mathbf{b}$ berganti berkali-kali.',
                options: [
                    'Sangat efisien jika harus menyelesaikan SPL dengan matriks A sama tetapi vektor b berubah-ubah',
                    'Hanya butuh 1 operasi saja',
                    'Tidak menggunakan memori',
                    'Berlaku untuk sistem tak linear'
                ],
                correctIndex: 0,
                explanation: 'Faktor L dan U hanya dihitung sekali, lalu bisa dipakai berulang untuk berbagai vektor b.'
            }
        ]
    },
    {
        id: 'nm-4-interp',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Interpolasi Polinomial & Cubic Spline',
        subtitle: 'Polinomial Lagrange/Newton, Fenomena Runge, & Spline mulus',
        duration: '25 Menit',
        labId: 'lab-nm-interp',
        labTitle: 'Simulator Interpolasi Polinomial',
        labDesc: 'Ubah ketinggian titik kontrol tengah untuk melihat bagaimana polinomial derajat 3 melengkung tepat melewati seluruh titik data.',
        summary: 'Interpolasi membuat kurva mulus yang melewati tepat titik-titik data hasil eksperimen untuk menaksir nilai di antara titik ukur.',
        sections: [
            {
                heading: '1. Polinomial Lagrange & Fenomena Runge',
                body: `
                    <p>Melalui $n+1$ titik data berbeda, terdapat tepat satu polinomial berderajat maksimal $n$ yang melewatinya (dapat dibangun dengan <strong>Polinomial Lagrange</strong> atau Newton). Namun hati-hati: jika $n$ terlalu besar, polinomial berosilasi liar di pinggir interval (<strong>Fenomena Runge</strong>). Solusinya: sambungkan potongan kurva derajat-3 secara mulus (<strong>Cubic Spline</strong>)!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Melalui 5 titik data yang absisnya berbeda, berapakah derajat maksimal polinomial interpolasi unik yang tepat melewati kelima titik tersebut?',
                clue: 'Melalui $n + 1$ titik, derajat maksimal polinomialnya adalah $n$.',
                options: ['3', '4', '5', '6'],
                correctIndex: 1,
                explanation: 'Untuk 5 titik (n + 1 = 5), polinomial uniknya berderajat maksimal n = 4.'
            },
            {
                question: 'Masalah osilasi liar di dekat ujung-ujung interval ketika menggunakan satu polinomial interpolasi berderajat sangat tinggi disebut...',
                clue: 'Ditemukan oleh matematikawan Jerman Carl Runge.',
                options: ['Fenomena Runge', 'Efek Kupu-Kupu', 'Galat Trapesium', 'Singularitas'],
                correctIndex: 0,
                explanation: 'Fenomena Runge adalah osilasi berlebih pada tepi interval saat derajat polinomial dinaikkan terlalu tinggi.'
            },
            {
                question: 'Cara terbaik menghindari Fenomena Runge sambil tetap menjaga kurva halus melewati banyak titik data adalah menggunakan...',
                clue: 'Menyambung potongan-potongan kurva berderajat 3 di tiap selang.',
                options: ['Cubic Spline (interpolasi sepotong-sepotong berderajat 3)', 'Polinomial derajat 100', 'Metode Bisection', 'Regresi konstan'],
                correctIndex: 0,
                explanation: 'Cubic Spline menggunakan potongan polinomial derajat-3 yang tersambung mulus hingga turunan kedua.'
            }
        ]
    },
    {
        id: 'nm-5-int',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Integrasi Numerik: Aturan Trapesium & Simpson',
        subtitle: 'Menaksir integral tentu saat fungsi terlalu rumit diintegralkan analitik',
        duration: '30 Menit',
        labId: 'lab-nm-simpson',
        labTitle: 'Simulator Perbandingan Aturan Trapesium vs Eksak',
        labDesc: 'Geser jumlah segmen N untuk melihat galat aturan Trapesium menyusut sebanding dengan 1/N².',
        summary: 'Ketika suatu fungsi tidak punya anti-turunan sederhana (seperti e^(-x²) pada kurva Normal!), kita menghitung integralnya secara numerik dengan Trapesium atau Simpson.',
        sections: [
            {
                heading: '1. Aturan Trapesium & Simpson 1/3',
                body: `
                    <ul>
                        <li><strong>Aturan Trapesium:</strong> Menghampiri kurva dengan garis lurus (trapesium), galat $O(h^2)$.</li>
                        <li><strong>Aturan Simpson 1/3:</strong> Menghampiri tiap 2 segmen dengan <strong>parabola</strong> (butuh jumlah segmen $n$ genap!):
                            <div class="formula-box">$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\left[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \\cdots + f(x_n)\\right]$$</div>
                            Galatnya $O(h^4)$—jauh lebih akurat dibanding Trapesium!
                        </li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat wajib jumlah subinterval (n) agar Aturan Simpson 1/3 dapat diterapkan adalah n harus...',
                clue: 'Karena setiap parabola Simpson membutuhkan 2 subinterval sekaligus.',
                options: ['Bilangan ganjil', 'Bilangan genap', 'Bilangan prima', 'Kelipatan 3'],
                correctIndex: 1,
                explanation: 'Aturan Simpson 1/3 memasangkan subinterval dua-dua, sehingga n harus genap.'
            },
            {
                question: 'Manakah yang memiliki orde ketelitian lebih tinggi untuk ukuran langkah h kecil?',
                clue: 'Trapesium memakai garis lurus O(h²), sedangkan Simpson memakai parabola O(h⁴).',
                options: [
                    'Aturan Simpson 1/3 (O(h⁴))',
                    'Aturan Trapesium (O(h²))',
                    'Penjumlahan Riemann kiri (O(h))',
                    'Keduanya sama persis'
                ],
                correctIndex: 0,
                explanation: 'Simpson 1/3 memiliki orde galat O(h⁴), jauh lebih teliti dibanding Trapesium O(h²).'
            },
            {
                question: 'Dalam Aturan Trapesium 1 segmen pada [0, 2] dengan f(0) = 1 dan f(2) = 5, berapakah taksiran integralnya?',
                clue: 'Luas trapesium = $\\frac{b - a}{2} [f(a) + f(b)] = \\frac{2}{2}(1 + 5)$.',
                options: ['4', '5', '6', '10'],
                correctIndex: 2,
                explanation: 'Luas = (2 - 0)/2 × (1 + 5) = 1 × 6 = 6.'
            }
        ]
    },
    {
        id: 'nm-6-rk4',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Solusi Numerik ODE: Runge-Kutta Orde-4 (RK4)',
        subtitle: 'Mengapa RK4 menjadi standar emas simulasi fisika & teknik',
        duration: '30 Menit',
        labId: 'lab-nm-rk4',
        labTitle: 'Simulator Perbandingan Euler vs RK4',
        labDesc: 'Lihat betapa jauh lebih akuratnya Metode RK4 (merah) dibanding Metode Euler (biru) pada langkah lebar h = 0,5.',
        summary: 'Metode Euler hanya mengintip kemiringan di awal langkah, sehingga mudah melenceng. Metode Runge-Kutta Orde-4 (RK4) mengambil 4 sampel kemiringan untuk hasil super akurat.',
        sections: [
            {
                heading: '1. Metode Runge-Kutta Orde-4 (RK4)',
                body: `
                    <p>Untuk $y' = f(x, y)$, RK4 menghitung 4 kemiringan ($k_1$ di awal, $k_2$ &amp; $k_3$ di tengah, $k_4$ di akhir) lalu mengambil rata-rata tertimbang dengan bobot <strong>1 : 2 : 2 : 1</strong>:</p>
                    <div class="formula-box">
                        $$y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$$
                    </div>
                    <p>Galat globalnya hanya $O(h^4)$: jika $h$ diperkecil $10\\times$, galatnya langsung menyusut $10.000\\times$!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam Metode Runge-Kutta Orde-4 (RK4), berapakah rasio pembobotan untuk empat kemiringan (k₁, k₂, k₃, k₄)?',
                clue: 'Total pembobotnya adalah 6 (karena dibagi 6 di luar kurung).',
                options: ['1 : 1 : 1 : 1', '1 : 2 : 2 : 1', '1 : 4 : 1 : 0', '2 : 1 : 1 : 2'],
                correctIndex: 1,
                explanation: 'RK4 menggunakan rata-rata tertimbang (k₁ + 2k₂ + 2k₃ + k₄) / 6.'
            },
            {
                question: 'Jika ukuran langkah h pada metode RK4 (galat O(h⁴)) diperkecil menjadi setengahnya (h/2), maka galatnya akan berkurang sekitar...',
                clue: 'Hitung $(1/2)^4$.',
                options: ['1/2 kali', '1/4 kali', '1/8 kali', '1/16 kali'],
                correctIndex: 3,
                explanation: 'Karena galat O(h⁴), memperkecil h menjadi h/2 menekan galat hingga (1/2)⁴ = 1/16 kali.'
            },
            {
                question: 'Mengapa metode Euler sering menyimpang jauh pada kurva yang melengkung tajam dibanding RK4?',
                clue: 'Euler hanya memakai informasi kemiringan di satu titik (titik awal langkah).',
                options: [
                    'Karena Euler hanya menggunakan 1 kemiringan di awal interval tanpa mengintip titik tengah/akhir',
                    'Karena Euler menggunakan bilangan kompleks',
                    'Karena Euler hanya berlaku untuk persamaan aljabar',
                    'Karena h harus lebih besar dari 10'
                ],
                correctIndex: 0,
                explanation: 'Euler hanya berorde-1 O(h) karena menganggap kemiringan konstan sepanjang langkah h.'
            }
        ]
    }
];
