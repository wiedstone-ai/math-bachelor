/**
 * syllabus.js — Struktur Aljabar: Teori Grup & Teori Ring (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'aa-1-group',
        stage: 1,
        tier: 'Teori Grup',
        tierColor: 'emerald',
        title: 'Operasi Biner, Definisi Grup, & Grup Abelian',
        subtitle: '4 aksioma grup: tertutup, asosiatif, identitas, & invers',
        duration: '25 Menit',
        labId: 'lab-aa-cayley',
        labTitle: 'Simulator Tabel Cayley Grup (ℤₙ, +)',
        labDesc: 'Pilih ukuran grup modulo n (2 s/d 7) untuk melihat tabel operasi penjumlahan dan menemukan invers setiap elemen.',
        summary: 'Grup adalah struktur aljabar paling fundamental yang hanya memakai SATU operasi untuk memodelkan simetri dan transformasi.',
        sections: [
            {
                heading: '1. Empat Aksioma Grup & Grup Abelian',
                body: `
                    <p>Himpunan tak kosong $G$ bersama operasi biner $*$ disebut <strong>Grup</strong> $(G, *)$ jika memenuhi 4 syarat:</p>
                    <ol>
                        <li><strong>Tertutup:</strong> Jika $a, b \\in G$, maka $a * b \\in G$.</li>
                        <li><strong>Asosiatif:</strong> $(a * b) * c = a * (b * c)$.</li>
                        <li><strong>Identitas ($e$):</strong> Ada elemen $e$ sehingga $a * e = e * a = a$.</li>
                        <li><strong>Invers ($a^{-1}$):</strong> Setiap $a \\in G$ punya pasangan $a^{-1}$ sehingga $a * a^{-1} = e$.</li>
                    </ol>
                    <p>Jika berlaku sifat komutatif ($a * b = b * a$), ia disebut <strong>Grup Abelian</strong>.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Grup vs Bukan Grup (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. $(\\mathbb{Z}, +)$ adalah Grup Abelian:</strong> Tertutup, asosiatif, identitasnya $0$, invers dari $a$ adalah $-a$, dan $a+b = b+a$.
                            </div>
                            <div class="example-item">
                                <strong>2. $(\\mathbb{Z}, \\times)$ BUKAN Grup:</strong> Identitasnya $1$, tetapi angka $2$ tidak punya invers bilangan bulat ($1/2 \\notin \\mathbb{Z}$) dan $0$ tidak punya invers.
                            </div>
                            <div class="example-item">
                                <strong>3. Mencari Invers di $(\\mathbb{Z}_7, +)$:</strong> Identitas $= 0$. Invers dari $5$ adalah $2$ karena $5 + 2 = 7 \\equiv \\mathbf{0 \\pmod 7}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Mengapa himpunan bilangan bulat dengan operasi perkalian (ℤ, ×) BUKAN merupakan Grup?',
                clue: 'Cek aksioma ke-4 (eksistensi invers): apakah $2$ atau $0$ punya invers perkalian di dalam $\\mathbb{Z}$?',
                options: [
                    'Karena tidak tertutup terhadap perkalian',
                    'Karena tidak memiliki elemen identitas',
                    'Karena elemen selain 1 dan -1 tidak memiliki invers perkalian di ℤ',
                    'Karena perkalian tidak asosiatif'
                ],
                correctIndex: 2,
                explanation: 'Elemen seperti 2 memiliki invers 1/2 yang bukan anggota ℤ, dan 0 tidak punya invers perkalian.'
            },
            {
                question: 'Dalam Grup (ℤ₈, +), berapakah invers dari elemen 3?',
                clue: 'Cari angka $x \\in \\{0,1,\\dots,7\\}$ sehingga $3 + x \\equiv 0 \\pmod 8$.',
                options: ['3', '5', '6', '1'],
                correctIndex: 1,
                explanation: '3 + 5 = 8 ≡ 0 (mod 8), jadi invers dari 3 adalah 5.'
            },
            {
                question: 'Syarat tambahan agar sebuah Grup disebut Grup Abelian adalah...',
                clue: 'Urutan operasi boleh ditukar ($a * b = b * a$).',
                options: ['Asosiatif', 'Komutatif', 'Memiliki tepat 2 elemen', 'Distributif'],
                correctIndex: 1,
                explanation: 'Grup Abelian adalah grup yang operasinya bersifat komutatif (a * b = b * a).'
            }
        ]
    },
    {
        id: 'aa-2-subgroup',
        stage: 2,
        tier: 'Teori Grup',
        tierColor: 'emerald',
        title: 'Subgrup, Grup Siklik, & Grup Simetri (Sₙ)',
        subtitle: 'Generator grup, orde elemen, & permutasi simetri geometri',
        duration: '25 Menit',
        labId: 'lab-aa-sym',
        labTitle: 'Visualizer Simetri Segitiga Sama Sisi (D₃)',
        labDesc: 'Klik tombol Rotasi 120° atau Refleksi untuk melihat bagaimana simetri segitiga membentuk grup non-Abelian terkecil (D₃ / S₃).',
        summary: 'Mengenal grup di dalam grup (Subgrup), grup yang dibangun oleh satu elemen saja (Siklik), dan grup permutasi geometri.',
        sections: [
            {
                heading: '1. Subgrup, Grup Siklik, & Grup Simetri',
                body: `
                    <ul>
                        <li><strong>Subgrup ($H \\le G$):</strong> Himpunan bagian $H \\subseteq G$ yang juga merupakan grup di bawah operasi yang sama (syarat cepat: $H \\neq \\emptyset$ dan $a * b^{-1} \\in H$ untuk semua $a,b \\in H$).</li>
                        <li><strong>Grup Siklik ($G = \\langle a \\rangle$):</strong> Seluruh elemennya dapat dihasilkan dari satu generator $a$. Setiap grup siklik pasti Abelian!</li>
                        <li><strong>Grup Simetri ($S_n$):</strong> Grup semua permutasi $n$ objek berorde $n!$. Untuk $n \\ge 3$, $S_n$ bersifat <strong>non-Abelian</strong>.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh Orde Elemen &amp; Grup Siklik $\\mathbb{Z}_6$</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Di $(\\mathbb{Z}_6, +)$, elemen $1$ adalah generator karena $1, 2, 3, 4, 5, 0$ semuanya dihasilkan oleh penjumlahan $1$. Orde dari $2$ adalah $3$ karena $2+2+2 = 6 \\equiv 0 \\pmod 6$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah banyak elemen (orde) dari Grup Simetri S₃ (semua permutasi 3 objek)?',
                clue: 'Orde grup simetri $S_n$ adalah $n!$. Hitung $3!$.',
                options: ['3', '6', '9', '12'],
                correctIndex: 1,
                explanation: '|S₃| = 3! = 3 × 2 × 1 = 6.'
            },
            {
                question: 'Dalam grup (ℤ₁₀, +), berapakah orde dari elemen 2 (berapa kali 2 dijumlahkan hingga menjadi 0 mod 10)?',
                clue: 'Hitung kelipatan terkecil dari 2 yang habis dibagi 10.',
                options: ['2', '4', '5', '10'],
                correctIndex: 2,
                explanation: '2 × 5 = 10 ≡ 0 (mod 10), sehingga orde elemen 2 adalah 5.'
            },
            {
                question: 'Pernyataan manakah yang SELALU benar mengenai Grup Siklik?',
                clue: 'Karena setiap elemen adalah $a^k$ dan $a^m \\cdot a^n = a^{m+n} = a^n \\cdot a^m$, urutannya bisa ditukar.',
                options: [
                    'Setiap Grup Siklik pasti Abelian (komutatif)',
                    'Setiap Grup Siklik pasti tak hingga',
                    'Grup Siklik tidak punya subgrup',
                    'Grup Siklik tidak punya elemen identitas'
                ],
                correctIndex: 0,
                explanation: 'Setiap grup siklik bersifat komutatif (Abelian).'
            }
        ]
    },
    {
        id: 'aa-3-lagrange',
        stage: 3,
        tier: 'Teori Grup',
        tierColor: 'sky',
        title: 'Koset, Teorema Lagrange, & Subgrup Normal',
        subtitle: 'Membagi grup menjadi potongan sama besar & Grup Faktor G/N',
        duration: '30 Menit',
        labId: 'lab-aa-lagrange',
        labTitle: 'Simulator Teorema Lagrange (Pembagi Orde Grup)',
        labDesc: 'Pilih orde grup |G| untuk melihat semua kemungkinan orde subgrup |H| yang diizinkan oleh Teorema Lagrange.',
        summary: 'Teorema Lagrange adalah salah satu hasil paling elegan di Teori Grup: ukuran subgrup selalu membagi habis ukuran grup induknya.',
        sections: [
            {
                heading: '1. Teorema Lagrange & Subgrup Normal',
                body: `
                    <p>Untuk subgrup $H \\le G$, <strong>koset kiri</strong> adalah $aH = \\{ah \\mid h \\in H\\}$. Semua koset berukuran sama dan mempartisi $G$ secara rapi, sehingga lahirlah <strong>Teorema Lagrange</strong>:</p>
                    <div class="formula-box">
                        $$|H| \\text{ membagi habis } |G|, \\qquad [G : H] = \\frac{|G|}{|H|}$$
                    </div>
                    <p>Jika koset kiri sama dengan koset kanan ($aN = Na$ untuk semua $a \\in G$), maka $N$ disebut <strong>Subgrup Normal ($N \\trianglelefteq G$)</strong>, sehingga himpunan koset-kosetnya membentuk <strong>Grup Faktor $G/N$</strong>.</p>
                    <details class="spoiler">
                        <summary>Klik untuk akibat langsung Teorema Lagrange (Grup Berorde Prima)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Jika $|G| = 7$ (bilangan prima), pembagi 7 hanyalah $1$ dan $7$. Artinya grup berorde prima <strong>tidak punya subgrup sejati</strong> dan pasti berupa <strong>Grup Siklik</strong>!
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika suatu grup G memiliki orde |G| = 15, manakah yang TIDAK MUNGKIN menjadi orde dari subgrup H?',
                clue: 'Menurut Teorema Lagrange, $|H|$ harus membagi habis $15$.',
                options: ['1', '3', '4', '5'],
                correctIndex: 2,
                explanation: 'Pembagi dari 15 adalah 1, 3, 5, dan 15. Angka 4 tidak membagi habis 15.'
            },
            {
                question: 'Sebuah grup berorde bilangan prima (misal |G| = 11) pasti merupakan...',
                clue: 'Ambil elemen apa pun selain identitas: ordenya harus membagi 11, jadi ordenya pasti 11.',
                options: ['Grup non-Abelian', 'Grup Siklik', 'Bukan Grup', 'Memiliki subgrup berorde 2'],
                correctIndex: 1,
                explanation: 'Setiap grup berorde prima pasti siklik (dan otomatis Abelian).'
            },
            {
                question: 'Syarat agar koset-koset dari subgrup N membentuk Grup Faktor G/N yang sah adalah N harus merupakan...',
                clue: 'Koset kiri dan koset kanan harus sama ($aN = Na$).',
                options: ['Subgrup Normal', 'Himpunan kosong', 'Bilangan prima', 'Elemen identitas saja'],
                correctIndex: 0,
                explanation: 'Hanya subgrup normal (N ◁ G) yang koset-kosetnya membentuk grup faktor G/N.'
            }
        ]
    },
    {
        id: 'aa-4-homo',
        stage: 4,
        tier: 'Teori Grup',
        tierColor: 'sky',
        title: 'Homomorfisma & Isomorfisma Grup',
        subtitle: 'Pemetaan penjaga struktur, Kernel, & Teorema Isomorfisma Pertama',
        duration: '30 Menit',
        labId: 'lab-aa-homo',
        labTitle: 'Visualizer Homomorfisma φ: ℤ → ℤₙ',
        labDesc: 'Masukkan bilangan bulat x dan modulo n untuk melihat bagaimana pemetaan φ(x) = x mod n menjaga struktur penjumlahan dan membentuk Kernel.',
        summary: 'Dua grup yang terlihat berbeda di permukaan (misal rotasi segitiga dan penjumlahan mod 3) bisa jadi memiliki struktur identik (isomorfik).',
        sections: [
            {
                heading: '1. Homomorfisma, Kernel, & Teorema Isomorfisma Pertama',
                body: `
                    <p>Fungsi $\\phi: G \\to H$ disebut <strong>Homomorfisma</strong> jika menjaga operasi: $\\phi(a * b) = \\phi(a) \\circ \\phi(b)$. Kumpulan elemen $G$ yang dipetakan ke identitas $e_H$ disebut <strong>Kernel ($\\ker\\phi$)</strong>.</p>
                    <div class="formula-box">
                        $$G / \\ker(\\phi) \\cong \\text{Im}(\\phi) \\quad \\text{(Teorema Isomorfisma Pertama)}$$
                    </div>
                    <p>Jika $\\phi$ bijektif (1-1 dan pada), ia disebut <strong>Isomorfisma ($G \\cong H$)</strong>, artinya $G$ dan $H$ secara struktur sama persis!</p>
                `
            }
        ],
        quiz: [
            {
                question: 'Diketahui homomorfisma φ: (ℤ, +) → (ℤ₄, +) dengan φ(x) = x mod 4. Apakah isi dari Kernel φ (ker(φ))?',
                clue: 'Kernel berisi semua bilangan bulat $x$ yang dipetakan ke identitas $\\mathbb{Z}_4$, yaitu $0$.',
                options: [
                    'Hanya {0}',
                    'Semua bilangan kelipatan 4 (4ℤ)',
                    'Semua bilangan ganjil',
                    '{1, 2, 3}'
                ],
                correctIndex: 1,
                explanation: 'φ(x) = 0 mod 4 terjadi tepat ketika x adalah kelipatan 4 (4ℤ).'
            },
            {
                question: 'Dua grup G dan H dikatakan "isomorfik" (G ≅ H) apabila terdapat homomorfisma di antara keduanya yang bersifat...',
                clue: 'Pemetaan harus menjaga struktur sekaligus memiliki korespondensi satu-ke-satu sempurna.',
                options: ['Konstan', 'Bijektif (Injektif dan Surjektif)', 'Memetakan semua ke nol', 'Tidak terdefinisi'],
                correctIndex: 1,
                explanation: 'Isomorfisma adalah homomorfisma yang bijektif.'
            },
            {
                question: 'Sifat penting Kernel dari suatu homomorfisma φ: G → H adalah ker(φ) selalu merupakan...',
                clue: 'Kernel tidak pernah sekadar subgrup biasa, ia selalu memenuhi $gKg^{-1} = K$.',
                options: ['Subgrup Normal dari G', 'Elemen luar G', 'Himpunan kosong', 'Bilangan prima'],
                correctIndex: 0,
                explanation: 'Kernel dari homomorfisma grup selalu merupakan subgrup normal dari G.'
            }
        ]
    },
    {
        id: 'aa-5-ring',
        stage: 5,
        tier: 'Teori Ring',
        tierColor: 'amber',
        title: 'Teori Ring: Definisi, Pembagi Nol, & Daerah Integral',
        subtitle: 'Struktur dua operasi (+ dan ×) serta sifat pembagi nol',
        duration: '30 Menit',
        labId: 'lab-aa-ring',
        labTitle: 'Simulator Pembagi Nol & Unit di Ring ℤₙ',
        labDesc: 'Pilih n untuk melihat elemen mana di Ring ℤₙ yang merupakan Unit (punya invers perkalian) dan mana yang merupakan Pembagi Nol.',
        summary: 'Memasuki Teori Ring: struktur aljabar dengan DUA operasi sekaligus (penjumlahan dan perkalian), seperti himpunan bilangan bulat dan polinomial.',
        sections: [
            {
                heading: '1. Definisi Ring, Pembagi Nol, & Daerah Integral',
                body: `
                    <p><strong>Ring $(R, +, \\cdot)$</strong> adalah himpunan dengan dua operasi di mana $(R, +)$ merupakan Grup Abelian, operasi perkalian $\\cdot$ bersifat asosiatif, serta berlaku hukum distributif $a(b+c) = ab + ac$.</p>
                    <ul>
                        <li><strong>Pembagi Nol (Zero Divisor):</strong> Elemen tak nol $a \\neq 0$ yang jika dikalikan $b \\neq 0$ hasilnya nol ($ab = 0$). Contoh di $\\mathbb{Z}_6$: $2 \\cdot 3 = 6 \\equiv 0 \\pmod 6$!</li>
                        <li><strong>Daerah Integral (Integral Domain):</strong> Ring komutatif dengan elemen satuan $1 \\neq 0$ yang <strong>tidak memiliki pembagi nol</strong> (contoh: $\\mathbb{Z}$).</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Di dalam Ring ℤ₆, elemen 2 dan 3 disebut "pembagi nol" karena...',
                clue: 'Kalikan $2 \\times 3$ lalu ambil modulo 6.',
                options: [
                    '2 + 3 = 5',
                    'Keduanya bukan nol, namun 2 × 3 ≡ 0 (mod 6)',
                    'Keduanya tidak bisa dijumlahkan',
                    '6 adalah bilangan prima'
                ],
                correctIndex: 1,
                explanation: '2 ≠ 0 dan 3 ≠ 0 di ℤ₆, tetapi 2 × 3 = 6 ≡ 0 (mod 6).'
            },
            {
                question: 'Manakah di antara Ring berikut yang merupakan Daerah Integral (tidak memiliki pembagi nol)?',
                clue: 'Daerah Integral ℤₙ terjadi hanya jika $n$ adalah bilangan prima.',
                options: ['ℤ₄', 'ℤ₆', 'ℤ₅', 'ℤ₈'],
                correctIndex: 2,
                explanation: 'Karena 5 bilangan prima, ℤ₅ tidak memiliki pembagi nol sehingga merupakan Daerah Integral (bahkan Field).'
            },
            {
                question: 'Dalam sebuah Ring (R, +, ·), struktur (R, +) terhadap operasi penjumlahan wajib membentuk...',
                clue: 'Penjumlahan di Ring harus memiliki identitas 0, invers -a, dan bersifat komutatif.',
                options: ['Grup Abelian', 'Grup non-Abelian', 'Himpunan kosong', 'Lapangan'],
                correctIndex: 0,
                explanation: 'Salah satu syarat Ring adalah (R, +) merupakan Grup Abelian.'
            }
        ]
    },
    {
        id: 'aa-6-field',
        stage: 6,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Ideal, Ring Faktor, & Lapangan (Field)',
        subtitle: 'Ideal Maksimal, Polinomial F[x], & Lapangan Hingga 𝔽_p',
        duration: '30 Menit',
        labId: 'lab-aa-field',
        labTitle: 'Simulator Tabel Perkalian Lapangan Hingga 𝔽_p',
        labDesc: 'Pilih bilangan prima p untuk melihat bahwa setiap elemen tak nol di 𝔽_p memiliki invers perkalian yang unik.',
        summary: 'Puncak Teori Ring: Ideal memainkan peran yang sama seperti Subgrup Normal di Teori Grup, dan Lapangan (Field) adalah struktur aljabar paling lengkap tempat aljabar linear bekerja.',
        sections: [
            {
                heading: '1. Ideal, Ring Faktor R/I, & Lapangan (Field)',
                body: `
                    <ul>
                        <li><strong>Ideal ($I \\subseteq R$):</strong> Subring yang "menyerap" perkalian dari seluruh $R$ ($r \\cdot a \\in I$ untuk semua $r \\in R, a \\in I$). Ideal memungkinkan kita membangun <strong>Ring Faktor $R/I$</strong>.</li>
                        <li><strong>Lapangan (Field):</strong> Ring komutatif dengan satuan $1 \\neq 0$ di mana <strong>setiap elemen tak nol memiliki invers perkalian</strong> (contoh: $\\mathbb{Q}, \\mathbb{R}, \\mathbb{C}$, dan $\\mathbb{Z}_p$ untuk $p$ prima).</li>
                        <li><strong>Teorema Penting:</strong> $R/M$ adalah Lapangan $\\iff M$ adalah <strong>Ideal Maksimal</strong>!</li>
                    </ul>
                `
            }
        ],
        quiz: [
            {
                question: 'Perbedaan utama antara Ring biasa dan Lapangan (Field) adalah pada Lapangan...',
                clue: 'Di dalam Field, operasi pembagian oleh elemen tak nol selalu bisa dilakukan.',
                options: [
                    'Setiap elemen tak nol memiliki invers perkalian',
                    'Tidak ada operasi penjumlahan',
                    'Memiliki banyak pembagi nol',
                    'Perkalian tidak komutatif'
                ],
                correctIndex: 0,
                explanation: 'Field adalah ring komutatif dengan elemen satuan 1≠0 di mana setiap elemen tak nol punya invers perkalian.'
            },
            {
                question: 'Jika R adalah Ring komutatif dengan elemen satuan, maka Ring Faktor R/M menjadi suatu Lapangan (Field) jika dan hanya jika M adalah...',
                clue: 'Tidak ada ideal sejati lain yang lebih besar di antara $M$ dan $R$.',
                options: ['Subgrup biasa', 'Ideal Maksimal', 'Pembagi nol', 'Himpunan kosong'],
                correctIndex: 1,
                explanation: 'R/M adalah Field jika dan hanya jika M adalah Ideal Maksimal.'
            },
            {
                question: 'Di dalam Lapangan Hingga 𝔽₅ (ℤ₅), berapakah invers perkalian dari 2?',
                clue: 'Cari $x \\in \\{1,2,3,4\\}$ sehingga $2 \\cdot x \\equiv 1 \\pmod 5$.',
                options: ['1', '2', '3', '4'],
                correctIndex: 2,
                explanation: '2 × 3 = 6 ≡ 1 (mod 5), sehingga invers perkalian dari 2 adalah 3.'
            }
        ]
    }
];
