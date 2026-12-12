/**
 * syllabus.js — Analisis Real I & II (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'ra-1-completeness',
        stage: 1,
        tier: 'Analisis Real I',
        tierColor: 'emerald',
        title: 'Aksioma Kelengkapan ℝ, Supremum, & Infimum',
        subtitle: 'Batas atas terkecil (supremum), Sifat Archimedes, & kepadatan ℚ',
        duration: '25 Menit',
        labId: 'lab-ra-sup',
        labTitle: 'Visualizer Supremum vs Nilai Maksimum',
        labDesc: 'Bandingkan interval terbuka (0, b) dengan interval tertutup [0, b] untuk memahami mengapa Supremum selalu ada meski Nilai Maksimum tidak ada.',
        summary: 'Mengapa Analisis Real dimulai dari himpunan bilangan real ℝ dan bukan rasional ℚ? Karena ℝ "penuh tanpa lubang" (lengkap), dijamin oleh Aksioma Supremum.',
        sections: [
            {
                heading: '1. Supremum (sup S) & Infimum (inf S)',
                body: `
                    <p><strong>Supremum ($\\sup S$)</strong> adalah batas atas terkecil dari himpunan $S$. Bedanya dengan nilai maksimum: nilai maksimum <em>harus</em> menjadi anggota $S$, sedangkan supremum <em>tidak harus</em> berada di dalam $S$!</p>
                    <div class="formula-box">
                        $$\\text{Aksioma Kelengkapan } \\mathbb{R}: \\text{ Setiap himpunan tak kosong yang terbatas di atas pasti punya } \\sup S \\in \\mathbb{R}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Supremum vs Maksimum &amp; Sifat Archimedes</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Interval Terbuka $S = (0, 2)$:</strong> Angka $2$ bukan anggota $S$, jadi $S$ <em>tidak punya nilai maksimum</em> (selalu ada $1{,}999\\dots$). Namun batas atas terkecilnya ada, yaitu $\\sup S = \\mathbf{2}$!
                            </div>
                            <div class="example-item">
                                <strong>2. Sifat Archimedes:</strong> Untuk setiap bilangan real $x$ sebesar apa pun, selalu ada bilangan asli $n$ sehingga $n > x$ (tidak ada bilangan real yang "tak terhingga besar").
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diberikan himpunan S = { 1 - 1/n | n ∈ ℕ }. Berapakah nilai Supremum (sup S) dan apakah S memiliki nilai maksimum?',
                clue: 'Saat $n$ makin besar ($1, 2, 3, \\dots$), nilai $1 - 1/n$ mendekati $1$ dari bawah namun tidak pernah menyentuh $1$.',
                options: [
                    'sup S = 1, dan nilai maksimumnya adalah 1',
                    'sup S = 1, dan S tidak memiliki nilai maksimum',
                    'sup S = 0, dan nilai maksimumnya 0',
                    'S tidak terbatas di atas'
                ],
                correctIndex: 1,
                explanation: 'Nilai 1 - 1/n selalu < 1 dan mendekati 1, sehingga sup S = 1 namun 1 ∉ S (tidak ada nilai maksimum).'
            },
            {
                question: 'Aksioma Kelengkapan membedakan bilangan real ℝ dari bilangan rasional ℚ. Contoh himpunan rasional yang terbatas di atas namun tidak punya supremum di ℚ adalah...',
                clue: 'Bilangan irasional terkenal $\\sqrt{2} \\approx 1{,}4142\\dots$ bukan anggota $\\mathbb{Q}$.',
                options: [
                    '{x ∈ ℚ | x < 5}',
                    '{x ∈ ℚ | x² < 2}',
                    '{1, 2, 3}',
                    '{x ∈ ℚ | x ≤ 0}'
                ],
                correctIndex: 1,
                explanation: 'Supremum dari {x ∈ ℚ | x² < 2} adalah √2, yang tidak berada di dalam ℚ.'
            },
            {
                question: 'Infimum dari himpunan S = [3, 7) adalah...',
                clue: 'Batas bawah terbesar dari interval $[3, 7)$.',
                options: ['0', '3', '7', 'Tidak ada'],
                correctIndex: 1,
                explanation: 'inf S = 3 (dan karena 3 ∈ S, 3 juga merupakan nilai minimum S).'
            }
        ]
    },
    {
        id: 'ra-2-sequences',
        stage: 2,
        tier: 'Analisis Real I',
        tierColor: 'emerald',
        title: 'Barisan Bilangan Real & Konvergensi (ε-N)',
        subtitle: 'Definisi formal limit barisan, Bolzano-Weierstrass, & Barisan Cauchy',
        duration: '30 Menit',
        labId: 'lab-ra-seq',
        labTitle: 'Simulator Barisan ε-N (aₙ = (-1)ⁿ / n)',
        labDesc: 'Ubah lebar pita toleransi ε untuk melihat titik ambang batas N di mana seluruh suku barisan setelah N masuk sempurna ke dalam pita hijau (-ε, +ε).',
        summary: 'Di kalkulus kita menebak limit secara intuitif; di Analisis Real kita membuktikannya secara ketat menggunakan permainan tantangan ε dan N.',
        sections: [
            {
                heading: '1. Definisi Limit Barisan (ε-N) & Barisan Cauchy',
                body: `
                    <p>Barisan $(x_n)$ konvergen ke $L$ jika <strong>untuk setiap tantangan jarak $\\varepsilon > 0$</strong> sekecil apa pun, kita bisa menemukan indeks ambang $N$ sehingga untuk semua $n \\ge N$, jarak $|x_n - L| < \\varepsilon$.</p>
                    <ul>
                        <li><strong>Teorema Konvergensi Monoton:</strong> Barisan yang terus naik (atau turun) dan terbatas pasti konvergen.</li>
                        <li><strong>Teorema Bolzano-Weierstrass:</strong> Setiap barisan terbatas pasti punya minimal satu subbarisan yang konvergen.</li>
                        <li><strong>Barisan Cauchy:</strong> Jarak antar suku $|x_m - x_n| < \\varepsilon$ untuk $m, n \\ge N$. Di $\\mathbb{R}$, barisan konvergen $\\iff$ Barisan Cauchy!</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Untuk membuktikan lim (1/n) = 0 dengan definisi ε-N, jika diberikan tantangan ε = 0,01, berapakah nilai N minimal yang menjamin |1/n - 0| < 0,01 untuk semua n ≥ N?',
                clue: 'Selesaikan pertidaksamaan $1/n < 0{,}01 \\Rightarrow n > 100$.',
                options: ['10', '50', '101', '1000'],
                correctIndex: 2,
                explanation: '1/n < 0,01 ⇔ n > 100, jadi N = 101 menjamin 1/n < 0,01 untuk semua n ≥ 101.'
            },
            {
                question: 'Menurut Teorema Bolzano-Weierstrass, setiap barisan bilangan real yang TERBATAS pasti memiliki...',
                clue: 'Meskipun barisannya sendiri berosilasi seperti $(-1)^n$, kita bisa memilih sebagian sukunya yang konvergen.',
                options: [
                    'Limit yang sama dengan nol',
                    'Minimal satu subbarisan yang konvergen',
                    'Suku-suku yang selalu naik',
                    'Nilai tak hingga'
                ],
                correctIndex: 1,
                explanation: 'Bolzano-Weierstrass menjamin setiap barisan terbatas di ℝ memiliki subbarisan yang konvergen.'
            },
            {
                question: 'Di ruang bilangan real ℝ, sebuah barisan disebut Barisan Cauchy jika dan hanya jika barisan tersebut...',
                clue: 'Karena ℝ lengkap, suku-suku yang saling berdekatan pasti berkumpul menuju suatu limit.',
                options: ['Divergen', 'Konvergen di ℝ', 'Selalu bernilai positif', 'Monoton turun saja'],
                correctIndex: 1,
                explanation: 'Kriteria Cauchy: di ℝ, suatu barisan konvergen jika dan hanya jika ia merupakan barisan Cauchy.'
            }
        ]
    },
    {
        id: 'ra-3-continuity',
        stage: 3,
        tier: 'Analisis Real I',
        tierColor: 'sky',
        title: 'Limit Fungsi (ε-δ) & Kekontinuan',
        subtitle: 'Definisi formal ε-δ, Teorema Nilai Antara (IVT), & fungsi kontinu di [a,b]',
        duration: '30 Menit',
        labId: 'lab-ra-eps',
        labTitle: 'Simulator Pita ε-δ pada Fungsi f(x) = 2x',
        labDesc: 'Geser tinggi kotak target ε di sumbu-y untuk melihat seberapa sempit lebar δ di sumbu-x yang diperlukan agar grafik tidak keluar dari kotak target.',
        summary: 'Mengubah gagasan "grafik tidak putus" menjadi definisi matematis yang presisi dan melahirkan Teorema Nilai Antara untuk mencari akar persamaan.',
        sections: [
            {
                heading: '1. Definisi ε-δ & Teorema Nilai Antara (IVT)',
                body: `
                    <p>Fungsi $f$ kontinu di $c$ jika $\\forall \\varepsilon > 0, \\exists \\delta > 0$ sehingga $|x - c| < \\delta \\implies |f(x) - f(c)| < \\varepsilon$.</p>
                    <ul>
                        <li><strong>Teorema Nilai Antara (IVT):</strong> Jika $f$ kontinu pada $[a, b]$ dan $f(a)$ bertanda negatif sedangkan $f(b)$ positif, maka pasti ada titik $c \\in (a, b)$ di mana $f(c) = 0$!</li>
                        <li><strong>Teorema Nilai Ekstrem:</strong> Fungsi kontinu pada interval tertutup dan terbatas $[a, b]$ pasti mencapai nilai maksimum dan minimum globalnya.</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Untuk fungsi linear f(x) = 3x, jika diberikan ε = 0,6, berapakah nilai δ terbesar yang memenuhi |x - c| < δ ⇒ |3x - 3c| < ε?',
                clue: 'Perhatikan $|3x - 3c| = 3|x - c| < 0{,}6 \\Rightarrow |x - c| < 0{,}6 / 3$.',
                options: ['0,1', '0,2', '0,6', '1,8'],
                correctIndex: 1,
                explanation: '3|x - c| < 0,6 ⇔ |x - c| < 0,2, sehingga δ = 0,2.'
            },
            {
                question: 'Fungsi f kontinu pada [1, 4] dengan f(1) = -3 dan f(4) = 5. Teorema Nilai Antara menjamin bahwa...',
                clue: 'Karena melompat dari negatif (-3) ke positif (+5) tanpa putus, kurva wajib memotong sumbu-x.',
                options: [
                    'Ada minimal satu c ∈ (1, 4) sehingga f(c) = 0',
                    'f(x) selalu naik',
                    'f(2) = 0',
                    'Turunan f\'(x) = 0 di semua titik'
                ],
                correctIndex: 0,
                explanation: 'IVT menjamin setiap nilai antara -3 dan 5 (termasuk 0) pasti dicapai di dalam (1, 4).'
            },
            {
                question: 'Mengapa fungsi f(x) = 1/x pada interval terbuka (0, 1) TIDAK mencapai nilai maksimum?',
                clue: 'Cek apakah interval $(0, 1)$ memenuhi syarat "tertutup dan terbatas" dari Teorema Nilai Ekstrem.',
                options: [
                    'Karena f(x) tidak kontinu di x = 0,5',
                    'Karena interval (0, 1) tidak tertutup dan f(x) tak terbatas saat x → 0⁺',
                    'Karena 1/x selalu negatif',
                    'Karena 1/x konstan'
                ],
                correctIndex: 1,
                explanation: 'Teorema Nilai Ekstrem mensyaratkan interval tertutup dan terbatas [a, b]. Pada (0, 1), 1/x → ∞ saat x → 0⁺.'
            }
        ]
    },
    {
        id: 'ra-4-uniform',
        stage: 4,
        tier: 'Analisis Real II',
        tierColor: 'sky',
        title: 'Kekontinuan Seragam & Diferensiasi Formal',
        subtitle: 'Kontinu vs Kontinu Seragam, Fungsi Lipschitz, & Teorema Nilai Rata-Rata',
        duration: '30 Menit',
        labId: 'lab-ra-unif',
        labTitle: 'Visualizer Kontinu Seragam vs Tidak Seragam',
        labDesc: 'Bandingkan kemiringan kurva f(x) = x² (makin curam tak terbatas) vs f(x) = sin(x) (kemiringan terbatas / Lipschitz sehingga Kontinu Seragam!).',
        summary: 'Memasuki Analisis Real II: memahami mengapa beberapa fungsi kontinu tetap "liar" di ujung domain dan peran Teorema Nilai Rata-Rata.',
        sections: [
            {
                heading: '1. Kontinu Seragam & Fungsi Lipschitz',
                body: `
                    <p>Pada kekontinuan biasa, lebar $\\delta$ boleh berubah-ubah tergantung posisi $x$. Pada <strong>Kekontinuan Seragam</strong>, satu nilai $\\delta$ yang sama harus bekerja di <em>seluruh</em> domain sekaligus! Setiap fungsi kontinu pada interval tertutup $[a, b]$ otomatis kontinu seragam. Fungsi yang turunannya terbatas ($|f(x)-f(y)| \\le K|x-y|$, disebut <strong>Lipschitz</strong>) juga pasti kontinu seragam.</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Manakah fungsi berikut yang kontinu pada (0, 1) namun TIDAK kontinu seragam pada (0, 1)?',
                clue: 'Cari fungsi yang menjadi sangat curam tak terbatas saat mendekati $x = 0$.',
                options: ['f(x) = 2x', 'f(x) = 1/x', 'f(x) = sin(x)', 'f(x) = x²'],
                correctIndex: 1,
                explanation: 'f(x) = 1/x meledak menuju ∞ di dekat 0 sehingga tidak ada satu δ tunggal yang bekerja seragam di seluruh (0, 1).'
            },
            {
                question: 'Jika fungsi f kontinu pada interval tertutup dan terbatas [a, b], maka menurut Teorema Heine-Cantor fungsi f pasti...',
                clue: 'Interval tertutup $[a, b]$ bersifat kompak.',
                options: ['Konstan', 'Kontinu seragam pada [a, b]', 'Tidak punya turunan', 'Bernilai nol'],
                correctIndex: 1,
                explanation: 'Teorema Heine-Cantor: fungsi kontinu pada himpunan kompak [a, b] pasti kontinu seragam.'
            },
            {
                question: 'Teorema Nilai Rata-Rata (MVT) menyatakan bahwa untuk f kontinu di [a,b] dan terdiferensialkan di (a,b), ada c ∈ (a,b) sehingga...',
                clue: 'Ada titik di mana kemiringan garis singgung sama dengan kemiringan garis potong ujung-ke-ujung.',
                options: [
                    'f\'(c) = (f(b) - f(a)) / (b - a)',
                    'f\'(c) = 0 selalu',
                    'f(c) = a + b',
                    'f\'\'(c) = 1'
                ],
                correctIndex: 0,
                explanation: 'MVT menjamin adanya c di mana f\'(c) = (f(b) - f(a))/(b - a).'
            }
        ]
    },
    {
        id: 'ra-5-darboux',
        stage: 5,
        tier: 'Analisis Real II',
        tierColor: 'amber',
        title: 'Integral Riemann Formal & Barisan Fungsi',
        subtitle: 'Jumlah Atas/Bawah Darboux & Konvergensi Titik demi Titik vs Seragam',
        duration: '35 Menit',
        labId: 'lab-ra-darboux',
        labTitle: 'Simulator Jumlah Atas & Bawah Darboux',
        labDesc: 'Geser jumlah partisi n untuk melihat selisih antara Jumlah Atas U(P,f) dan Jumlah Bawah L(P,f) menyusut menuju nol.',
        summary: 'Kapan sebuah fungsi boleh diintegralkan secara Riemann, dan kapan kita boleh menukar urutan limit dengan integral pada barisan fungsi?',
        sections: [
            {
                heading: '1. Kriteria Darboux & Konvergensi Seragam (fₙ → f)',
                body: `
                    <p>Fungsi terbatas $f$ terintegralkan Riemann pada $[a, b]$ jika dan hanya jika untuk setiap $\\varepsilon > 0$, ada partisi $P$ sehingga selisih <strong>Jumlah Atas dan Bawah Darboux</strong> memenuhi $U(P, f) - L(P, f) < \\varepsilon$.</p>
                    <p>Untuk barisan fungsi $f_n \\to f$: <strong>Konvergensi Seragam</strong> ($\\sup_x |f_n(x) - f(x)| \\to 0$) menjamin bahwa limit fungsi kontinu tetap kontinu, dan $\\lim \\int f_n = \\int \\lim f_n$!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Syarat agar fungsi terbatas f terintegralkan Riemann menurut kriteria Darboux adalah...',
                clue: 'Jumlah Atas $U(P, f)$ dan Jumlah Bawah $L(P, f)$ harus bisa dibuat sedekat mungkin.',
                options: [
                    'U(P, f) - L(P, f) dapat dibuat < ε untuk suatu partisi P',
                    'f(x) harus selalu bernilai positif',
                    'f(x) harus berupa polinomial',
                    'U(P, f) = 0'
                ],
                correctIndex: 0,
                explanation: 'Kriteria Integrabilitas Darboux: inf U(P, f) = sup L(P, f), atau U(P, f) - L(P, f) < ε.'
            },
            {
                question: 'Mengapa Konvergensi Seragam (fₙ ⇒ f) jauh lebih kuat daripada Konvergensi Titik demi Titik?',
                clue: 'Pada konvergensi seragam, selisih maksimum di seluruh domain mengecil serempak sehingga kekontinuan dan integral terjaga.',
                options: [
                    'Menjamin limit dari barisan fungsi kontinu tetap kontinu dan boleh bertukar dengan integral',
                    'Membuat semua fungsi menjadi konstan',
                    'Menghilangkan batas domain',
                    'Hanya berlaku untuk n = 1'
                ],
                correctIndex: 0,
                explanation: 'Konvergensi seragam mempertahankan kekontinuan dan memperbolehkan pertukaran limit dengan integral.'
            },
            {
                question: 'Fungsi Dirichlet D(x) = {1 jika x rasional; 0 jika x irasional} pada [0, 1] TIDAK terintegralkan Riemann karena...',
                clue: 'Di setiap subinterval sekecil apa pun selalu ada bilangan rasional (tinggi=1) dan irasional (tinggi=0).',
                options: [
                    'U(P, D) selalu 1 dan L(P, D) selalu 0, sehingga selisihnya tetap 1 ≠ 0',
                    'Fungsinya tak terbatas',
                    'Nilainya negatif',
                    'Domainnya tak hingga'
                ],
                correctIndex: 0,
                explanation: 'Karena kepadatan ℚ dan ℝ\\ℚ, U(P, D) = 1 dan L(P, D) = 0 untuk setiap partisi P.'
            }
        ]
    },
    {
        id: 'ra-6-metric',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Pengantar Ruang Metrik & Topologi ℝⁿ',
        subtitle: 'Definisi jarak (metrik), himpunan buka/tutup, Heine-Borel, & Banach',
        duration: '35 Menit',
        labId: 'lab-ra-metric',
        labTitle: 'Visualizer Bola Satuan pada Berbagai Metrik (L₁, L₂, L∞)',
        labDesc: 'Pilih metrik Euclidean (L₂), Manhattan (L₁), atau Chebyshev (L∞) untuk melihat bagaimana bentuk "lingkaran" berjari-jari 1 berubah drastis!',
        summary: 'Generalisasi Analisis Real ke ruang berdimensi tinggi dan abstrak melalui konsep jarak (Metrik) serta kekompakan Heine-Borel.',
        sections: [
            {
                heading: '1. Ruang Metrik, Kekompakan, & Kontraksi Banach',
                body: `
                    <p><strong>Metrik $d(x, y)$</strong> adalah fungsi jarak yang memenuhi: (1) $d(x,y) \\ge 0$ ($=0 \\iff x=y$), (2) Simetri $d(x,y) = d(y,x)$, dan (3) <strong>Ketaksamaan Segitiga</strong> $d(x,z) \\le d(x,y) + d(y,z)$.</p>
                    <ul>
                        <li><strong>Teorema Heine-Borel di $\\mathbb{R}^n$:</strong> Suatu himpunan bersifat <strong>Kompak</strong> jika dan hanya jika ia <strong>Tertutup dan Terbatas</strong>.</li>
                        <li><strong>Teorema Titik Tetap Banach:</strong> Pemetaan kontraksi ($d(T(x), T(y)) \\le c \\, d(x,y)$ dengan $0 \\le c < 1$) pada ruang metrik lengkap pasti memiliki tepat satu titik tetap $T(x^*) = x^*$!</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Menurut Teorema Heine-Borel, syarat agar himpunan bagian K ⊂ ℝⁿ bersifat KOMPAK adalah...',
                clue: 'Harus memuat semua titik batasnya sekaligus tidak meluas tak hingga.',
                options: [
                    'Tertutup dan Terbatas',
                    'Terbuka dan Tak Terbatas',
                    'Hanya Terbatas saja',
                    'Memiliki tak hingga banyak elemen'
                ],
                correctIndex: 0,
                explanation: 'Teorema Heine-Borel: di ℝⁿ, K kompak ⇔ K tertutup dan terbatas.'
            },
            {
                question: 'Manakah yang merupakan jarak Manhattan (metrik L₁) antara titik (1, 2) dan (4, 6)?',
                clue: 'Jumlahkan selisih mutlak masing-masing koordinat: $|1-4| + |2-6|$.',
                options: ['5', '7', '12', '25'],
                correctIndex: 1,
                explanation: 'd₁((1,2), (4,6)) = |1-4| + |2-6| = 3 + 4 = 7.'
            },
            {
                question: 'Apa syarat utama agar Teorema Titik Tetap Banach menjamin adanya titik tetap tunggal T(x*) = x* pada ruang metrik lengkap?',
                clue: 'Pemetaan $T$ harus memperkecil jarak antar titik dengan faktor $0 \\le c < 1$.',
                options: [
                    'T merupakan pemetaan kontraksi (0 ≤ c < 1)',
                    'T memetakan semua titik ke tak hingga',
                    'c harus lebih besar dari 2',
                    'Ruangnya harus terbuka'
                ],
                correctIndex: 0,
                explanation: 'Pemetaan kontraksi dengan konstanta 0 ≤ c < 1 pada ruang metrik lengkap menjamin eksistensi dan ketunggalan titik tetap.'
            }
        ]
    }
];
