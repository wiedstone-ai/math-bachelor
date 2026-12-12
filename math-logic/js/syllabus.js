/**
 * syllabus.js — Logika, Dasar Matematika, & Matematika Diskrit (6 Tahap)
 */

export const SYLLABUS = [
    {
        id: 'logic-1-prop',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Logika Proposisional & Tabel Kebenaran',
        subtitle: 'Negasi, Konjungsi, Disjungsi, Implikasi, & Hukum De Morgan',
        duration: '25 Menit',
        labId: 'lab-logic-truth',
        labTitle: 'Simulator Tabel Kebenaran Interaktif',
        labDesc: 'Pilih operator logika dan ubah nilai kebenaran P dan Q (Benar/Salah) untuk melihat hasil logika beserta tabel kebenaran lengkapnya.',
        summary: 'Logika adalah tata bahasa matematika. Pelajari cara menilai kebenaran pernyataan majemuk dan mengenali pernyataan yang ekuivalen.',
        sections: [
            {
                heading: '1. Operator Logika & Implikasi (p → q)',
                body: `
                    <p><strong>Proposisi</strong> adalah kalimat berita yang jelas bernilai Benar ($B$) atau Salah ($S$). Dua proposisi digabung dengan operator: <strong>DAN ($p \\land q$)</strong>, <strong>ATAU ($p \\lor q$)</strong>, dan <strong>Implikasi ($p \\to q$, "Jika $p$, maka $q$")</strong>.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh sederhana Implikasi ($p \\to q$) agar tidak bingung!</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan janji: <em>"Jika hujan ($p$), maka saya bawa payung ($q$)."</em> Kapan janji ini dianggap <strong>BOHONG (Salah)</strong>? Hanya saat <strong>hujan turun ($p=B$), tapi Anda TIDAK bawa payung ($q=S$)</strong>! Jika tidak hujan, mau bawa payung atau tidak, janji Anda tidak dilanggar (tetap Benar).</p>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q, \\qquad (p \\to q) \\equiv (\\neg q \\to \\neg p) \\text{ (Kontraposisi)}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Hukum De Morgan &amp; Kontraposisi (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Negasi dengan De Morgan:</strong><br>
                                Negasi dari <em>"Budi rajin belajar ($p$) DAN lulus ujian ($q$)"</em> adalah $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$: <em>"Budi tidak rajin belajar ATAU tidak lulus ujian."</em>
                            </div>
                            <div class="example-item">
                                <strong>2. Mencari Kontraposisi ($p \\to q \\equiv \\neg q \\to \\neg p$):</strong><br>
                                Kalimat <em>"Jika $x = 2$, maka $x^2 = 4$"</em> memiliki kontraposisi yang sama-sama benar: <em>"Jika $x^2 \\neq 4$, maka $x \\neq 2$."</em>
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Kapan pernyataan implikasi "Jika p, maka q" (p → q) bernilai SALAH?',
                clue: 'Ingat analogi janji "Jika hujan, maka bawa payung". Janji hanya dilanggar jika syaratnya terjadi tapi janjinya tidak ditepati.',
                options: [
                    'Saat p Benar dan q Salah',
                    'Saat p Salah dan q Benar',
                    'Saat p Salah dan q Salah',
                    'Saat p Benar dan q Benar'
                ],
                correctIndex: 0,
                explanation: 'Implikasi p → q hanya bernilai Salah ketika hipotesis p Benar tetapi kesimpulan q Salah.'
            },
            {
                question: 'Menurut Hukum De Morgan, negasi dari ¬(p ∨ q) ekuivalen dengan...',
                clue: 'Negasi masuk ke dalam kurung membalikkan tanda $\\lor$ (ATAU) menjadi $\\land$ (DAN).',
                options: ['¬p ∨ ¬q', '¬p ∧ ¬q', 'p ∧ q', 'p → q'],
                correctIndex: 1,
                explanation: '¬(p ∨ q) ≡ ¬p ∧ ¬q.'
            },
            {
                question: 'Manakah pernyataan yang selalu memiliki nilai kebenaran sama (ekuivalen) dengan p → q?',
                clue: 'Tukar posisi $p$ dan $q$ lalu negasikan keduanya (Kontraposisi).',
                options: ['q → p', '¬p → ¬q', '¬q → ¬p', 'p ∧ q'],
                correctIndex: 2,
                explanation: 'Kontraposisi (¬q → ¬p) selalu ekuivalen secara logika dengan p → q.'
            }
        ]
    },
    {
        id: 'logic-2-sets',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Teori Himpunan, Relasi, & Fungsi',
        subtitle: 'Operasi himpunan, relasi ekuivalensi, & fungsi Injektif/Surjektif/Bijektif',
        duration: '25 Menit',
        labId: 'lab-logic-venn',
        labTitle: 'Visualizer Diagram Venn Interaktif',
        labDesc: 'Pilih operasi himpunan (Irisan, Gabungan, Selisih, Beda Setangkup) untuk melihat wilayah himpunan yang aktif.',
        summary: 'Himpunan adalah wadah dasar seluruh objek matematika. Di sini kita mempelajari operasi himpunan serta sifat-sifat pemetaan fungsi.',
        sections: [
            {
                heading: '1. Operasi Himpunan & Prinsip Inklusi-Eksklusi',
                body: `
                    <p>Untuk dua himpunan berhingga $A$ dan $B$, jumlah anggota gabungannya dihitung dengan <strong>Prinsip Inklusi-Eksklusi</strong>: $|A \\cup B| = |A| + |B| - |A \\cap B|$. Himpunan kuasa $\\mathcal{P}(A)$ berisi semua himpunan bagian dari $A$ dan berjumlah $2^{|A|}$.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Himpunan &amp; Fungsi Bijektif (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Jumlah Himpunan Bagian:</strong><br>
                                Jika $A = \\{1, 2, 3\\}$ ($|A|=3$), maka jumlah himpunan bagiannya $= 2^3 = \\mathbf{8}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Fungsi Injektif, Surjektif, &amp; Bijektif:</strong><br>
                                • <strong>Injektif (1-1):</strong> Setiap input berbeda punya output berbeda.<br>
                                • <strong>Surjektif (Pada):</strong> Seluruh target kodomain terpakai.<br>
                                • <strong>Bijektif:</strong> Injektif + Surjektif sekaligus (punya invers!). Contoh: $f(x) = 2x + 1$ pada bilangan real $\\mathbb{R}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika himpunan A memiliki 4 anggota, berapakah banyak himpunan bagian (elemen himpunan kuasa P(A)) yang dapat dibentuk?',
                clue: 'Gunakan rumus $2^{|A|}$.',
                options: ['8', '12', '16', '24'],
                correctIndex: 2,
                explanation: '|P(A)| = 2⁴ = 16 himpunan bagian (termasuk himpunan kosong ∅).'
            },
            {
                question: 'Syarat agar suatu fungsi f: A → B memiliki fungsi invers f⁻¹ adalah fungsi tersebut harus bersifat...',
                clue: 'Harus satu-ke-satu (injektif) sekaligus memetakan seluruh B (surjektif).',
                options: ['Injektif saja', 'Surjektif saja', 'Bijektif', 'Konstan'],
                correctIndex: 2,
                explanation: 'Hanya fungsi bijektif (injektif dan surjektif) yang memiliki korespondensi satu-ke-satu sempurna sehingga mempunyai invers.'
            },
            {
                question: 'Di kelas berisi 30 siswa, 18 suka Aljabar, 15 suka Kalkulus, dan 5 tidak suka keduanya. Berapa siswa yang suka KEDUANYA?',
                clue: 'Siswa yang suka minimal satu = $30 - 5 = 25$. Gunakan $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
                options: ['3', '5', '8', '10'],
                correctIndex: 2,
                explanation: '25 = 18 + 15 - |A ∩ B| ⇒ |A ∩ B| = 33 - 25 = 8 siswa.'
            }
        ]
    },
    {
        id: 'logic-3-proof',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Teknik Pembuktian & Induksi Matematika',
        subtitle: 'Kuantor, Bukti Langsung, Kontradiksi, & Domino Induksi',
        duration: '30 Menit',
        labId: 'lab-logic-ind',
        labTitle: 'Visualizer Domino Induksi Matematika',
        labDesc: 'Geser nilai n untuk melihat bagaimana jumlah 1 + 2 + ... + n selalu membentuk tepat setengah persegi panjang berukuran n × (n+1).',
        summary: 'Matematika tidak hanya berhitung, melainkan membuktikan kebenaran untuk tak terhingga kasus menggunakan logika deduktif dan induksi.',
        sections: [
            {
                heading: '1. Metode Pembuktian & Induksi Matematika',
                body: `
                    <ul>
                        <li><strong>Bukti Kontradiksi:</strong> Anggap pernyataan salah, lalu tunjukkan hal itu menimbulkan kemustahilan (misalnya membuktikan $\\sqrt{2}$ irrasional).</li>
                        <li><strong>Induksi Matematika:</strong> Untuk membuktikan rumus berlaku bagi semua bilangan asli $n \\ge 1$, cukup buktikan 2 hal: (1) <em>Basis</em> benar untuk $n=1$, dan (2) <em>Langkah Induksi</em>: jika benar untuk $n=k$, maka pasti benar untuk $n=k+1$.</li>
                    </ul>
                    <div class="formula-box">
                        $$1 + 2 + 3 + \\cdots + n = \\frac{n(n + 1)}{2}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh pembuktian Induksi &amp; Negasi Kuantor ($\\forall, \\exists$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Negasi Kuantor:</strong><br>
                                Negasi dari <em>"Semua mahasiswa ($\\forall x$) lulus"</em> bukanlah <em>"Semua tidak lulus"</em>, melainkan <em>"Ada minimal satu mahasiswa ($\\exists x$) yang tidak lulus."</em>
                            </div>
                            <div class="example-item">
                                <strong>2. Uji Induksi:</strong><br>
                                Basis $n=1$: $1 = \\frac{1(2)}{2} = 1$ (Benar).<br>
                                Asumsi benar di $k$: tambah $(k+1)$ ke kedua sisi $\\Rightarrow \\frac{k(k+1)}{2} + (k+1) = \\frac{(k+1)(k+2)}{2}$ (Terbukti!).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Apakah negasi yang tepat dari pernyataan: "Semua bilangan prima adalah bilangan ganjil" (∀x, P(x))?',
                clue: 'Untuk membantah pernyataan "Semua...", cukup temukan SATU contoh penyangkal ("Ada...").',
                options: [
                    'Semua bilangan prima adalah genap',
                    'Ada bilangan prima yang bukan bilangan ganjil',
                    'Tidak ada bilangan prima yang ganjil',
                    'Semua bilangan ganjil adalah prima'
                ],
                correctIndex: 1,
                explanation: 'Negasi dari ∀x P(x) adalah ∃x ¬P(x): "Ada bilangan prima yang bukan ganjil" (yaitu angka 2).'
            },
            {
                question: 'Dalam Induksi Matematika, dua langkah wajib yang harus dibuktikan adalah...',
                clue: 'Seperti menjatuhkan barisan domino: jatuhkan domino pertama, dan pastikan setiap domino menjatuhkan domino berikutnya.',
                options: [
                    'Langkah Basis (n=1) dan Langkah Induksi (jika benar di k, maka benar di k+1)',
                    'Mencoba untuk n=1, n=2, dan n=3 saja',
                    'Bukti kontradiksi dan tabel kebenaran',
                    'Mencari turunan pertama'
                ],
                correctIndex: 0,
                explanation: 'Induksi matematika memerlukan Basis Induksi (n=1) dan Langkah Induksi (P(k) → P(k+1)).'
            },
            {
                question: 'Berapakah hasil penjumlahan 1 + 2 + 3 + ... + 100?',
                clue: 'Gunakan rumus $\\frac{n(n+1)}{2}$ dengan $n = 100$.',
                options: ['5.000', '5.050', '10.000', '10.100'],
                correctIndex: 1,
                explanation: '100 × 101 / 2 = 5.050.'
            }
        ]
    },
    {
        id: 'logic-4-numtheory',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Teori Bilangan Dasar & Aritmetika Modulo',
        subtitle: 'FPB Euclidean, Kongruensi Modulo, Teorema Fermat, & Kriptografi RSA',
        duration: '30 Menit',
        labId: 'lab-logic-mod',
        labTitle: 'Simulator Jam Modulo & Algoritma Euclidean',
        labDesc: 'Masukkan dua bilangan untuk melihat sisa pembagian modulo (jam melingkar) dan FPB-nya menggunakan Algoritma Euclidean.',
        summary: 'Teori bilangan mempelajari sifat bilangan bulat yang menjadi tulang punggung keamanan internet modern (enkripsi RSA).',
        sections: [
            {
                heading: '1. Aritmetika Modulo & Teorema Kecil Fermat',
                body: `
                    <p><strong>$a \\equiv b \\pmod m$</strong> artinya $a$ dan $b$ memberikan <em>sisa yang sama</em> jika dibagi $m$ (seperti jam 12-an: jam 14:00 sama dengan jam 02:00 karena $14 \\equiv 2 \\pmod{12}$). Jika $p$ bilangan prima dan $\\text{FPB}(a, p) = 1$, berlaku <strong>Teorema Kecil Fermat</strong>:</p>
                    <div class="formula-box">
                        $$a^{p-1} \\equiv 1 \\pmod p$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Modulo &amp; Algoritma Euclidean</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari FPB(48, 18) dengan Euclidean:</strong><br>
                                $48 = 2(18) + 12 \\to 18 = 1(12) + 6 \\to 12 = 2(6) + 0$. Sisa terakhir sebelum nol adalah $\\mathbf{6}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Menghitung Pangkat Besar dengan Fermat:</strong><br>
                                Berapakah sisa $3^{10}$ dibagi $11$? Karena $11$ prima, $3^{10} = 3^{11-1} \\equiv \\mathbf{1 \\pmod{11}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Jika hari ini hari Senin, hari apakah 100 hari lagi? (Petunjuk: 100 mod 7)',
                clue: 'Bagi 100 dengan 7: $100 = 7 \\times 14 + 2$, sehingga sisanya 2 hari setelah Senin.',
                options: ['Selasa', 'Rabu', 'Kamis', 'Jumat'],
                correctIndex: 1,
                explanation: '100 ≡ 2 (mod 7). Dua hari setelah hari Senin adalah hari Rabu.'
            },
            {
                question: 'Berapakah FPB (Faktor Persekutuan Terbesar) dari 36 dan 24?',
                clue: 'Gunakan Algoritma Euclidean: $36 = 1(24) + 12$, lalu $24 = 2(12) + 0$.',
                options: ['6', '8', '12', '24'],
                correctIndex: 2,
                explanation: 'FPB(36, 24) = 12.'
            },
            {
                question: 'Menurut Teorema Kecil Fermat, jika p = 7 (prima), berapakah nilai dari 2⁶ mod 7?',
                clue: 'Karena $6 = p - 1$ dan $\\text{FPB}(2, 7) = 1$, hasilnya selalu...',
                options: ['0', '1', '2', '6'],
                correctIndex: 1,
                explanation: '2^(7-1) ≡ 1 (mod 7).'
            }
        ]
    },
    {
        id: 'logic-5-recurrence',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Relasi Rekurensi & Prinsip Sarang Merpati',
        subtitle: 'Prinsip Pigeonhole, Fibonacci, & solusi tertutup relasi rekurensi',
        duration: '30 Menit',
        labId: 'lab-logic-rec',
        labTitle: 'Simulator Barisan Rekurensi (Fibonacci & Variasinya)',
        labDesc: 'Ubah bobot c₁ dan c₂ pada persamaan a_n = c₁ a_{n-1} + c₂ a_{n-2} untuk melihat pertumbuhan barisan rekurensi.',
        summary: 'Banyak masalah komputer dan keuangan didefinisikan secara berulang dari suku sebelumnya (rekurensi).',
        sections: [
            {
                heading: '1. Prinsip Sarang Merpati (Pigeonhole) & Relasi Rekurensi',
                body: `
                    <ul>
                        <li><strong>Prinsip Sarang Merpati:</strong> Jika ada $n+1$ burung masuk ke $n$ sangkar, pasti ada minimal 1 sangkar yang berisi $\\ge 2$ burung!</li>
                        <li><strong>Relasi Rekurensi:</strong> Mendefinisikan suku ke-$n$ dari suku sebelumnya, contohnya Fibonacci $F_n = F_{n-1} + F_{n-2}$. Untuk mencari rumus langsungnya, ubah menjadi persamaan karakteristik $r^2 - c_1 r - c_2 = 0$.</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Pigeonhole &amp; Rekurensi</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Contoh Pigeonhole:</strong><br>
                                Di sebuah ruangan ada <strong>13 orang</strong>. Pasti ada minimal 2 orang yang lahir di bulan yang sama (karena hanya ada 12 bulan!).
                            </div>
                            <div class="example-item">
                                <strong>2. Mencari Rumus Tertutup $a_n = 3a_{n-1}$ dengan $a_0 = 2$:</strong><br>
                                Karena tiap langkah dikali 3, rumus langsungnya $a_n = \\mathbf{2 \\cdot 3^n}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam sebuah laci terdapat kaus kaki berwarna Merah, Biru, dan Hitam yang tercampur acak. Minimal berapa kaus kaki harus diambil dalam gelap agar DIJAMIN mendapat sepasang warna yang sama?',
                clue: 'Ada 3 jenis warna (3 "sangkar"). Agar pasti ada 1 warna yang terambil 2 kali, ambil $3 + 1$ buah!',
                options: ['2', '3', '4', '6'],
                correctIndex: 2,
                explanation: 'Dengan 3 warna, mengambil 4 kaus kaki menjamin minimal 2 memiliki warna sama (Prinsip Sarang Merpati).'
            },
            {
                question: 'Diketahui relasi rekurensi a_n = 2a_{n-1} + 1 dengan a_0 = 1. Berapakah nilai a_3?',
                clue: 'Hitung bertahap: $a_1 = 2(1)+1 = 3$, lalu $a_2$, lalu $a_3$.',
                options: ['7', '15', '17', '31'],
                correctIndex: 1,
                explanation: 'a₁ = 3, a₂ = 2(3)+1 = 7, a₃ = 2(7)+1 = 15.'
            },
            {
                question: 'Pada barisan Fibonacci (1, 1, 2, 3, 5, 8, ...), suku berikutnya setelah 8 adalah...',
                clue: 'Jumlahkan dua suku sebelumnya: $5 + 8$.',
                options: ['11', '12', '13', '16'],
                correctIndex: 2,
                explanation: '5 + 8 = 13.'
            }
        ]
    },
    {
        id: 'logic-6-graph',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Pengantar Teori Graf & Pohon (Trees)',
        subtitle: 'Simpul, sisi, Jabat Tangan, Lintasan Euler, & Graf Planar',
        duration: '30 Menit',
        labId: 'lab-logic-graph',
        labTitle: 'Visualizer Graf, Derajat Simpul, & Rumus Euler',
        labDesc: 'Tambahkan jumlah simpul (V) dan sisi (E) untuk melihat jaringan graf dan memverifikasi Teorema Jabat Tangan (Σ deg = 2E).',
        summary: 'Teori graf memodelkan jaringan: peta jalan GPS, jaringan internet, pertemanan media sosial, hingga pohon keputusan.',
        sections: [
            {
                heading: '1. Derajat Simpul, Lintasan Euler, & Pohon',
                body: `
                    <p>Graf $G = (V, E)$ terdiri dari simpul ($V$) dan sisi ($E$). Berlaku <strong>Teorema Jabat Tangan</strong>: $\\sum \\deg(v) = 2|E|$. Sebuah graf terhubung memiliki <strong>Sirkuit Euler</strong> (melewati setiap sisi tepat sekali dan kembali ke awal) jika dan hanya jika <strong>semua simpul berderajat genap</strong>.</p>
                    <div class="formula-box">
                        $$\\sum_{v \\in V} \\deg(v) = 2|E|, \\qquad \\text{Pada Pohon (Tree): } |E| = |V| - 1$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Teorema Jabat Tangan &amp; Pohon</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Jumlah Sisi dari Derajat:</strong><br>
                                Sebuah graf punya 5 simpul dengan derajat masing-masing 2, 2, 3, 3, dan 4. Berapa jumlah sisinya ($|E|$)?<br>
                                Total derajat $= 2+2+3+3+4 = 14 \\Rightarrow 2|E| = 14 \\Rightarrow |E| = \\mathbf{7 \\text{ sisi}}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Jumlah Sisi Pohon (Tree):</strong><br>
                                Sebuah struktur organisasi berbentuk pohon memiliki 20 karyawan (simpul). Ada berapa garis hubungan atasan-bawahan (sisi)? $|E| = 20 - 1 = \\mathbf{19}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah graf memiliki 6 simpul dan masing-masing simpul berderajat 3. Berapakah jumlah sisi (|E|) dalam graf tersebut?',
                clue: 'Total derajat $= 6 \\times 3 = 18$. Bagi 2 untuk mendapat jumlah sisi.',
                options: ['6', '9', '12', '18'],
                correctIndex: 1,
                explanation: '2|E| = 6 × 3 = 18 ⇒ |E| = 9 sisi.'
            },
            {
                question: 'Sebuah struktur Tree (Pohon) memiliki 15 simpul. Berapa banyak sisi yang dimilikinya?',
                clue: 'Pada setiap Tree, $|E| = |V| - 1$.',
                options: ['13', '14', '15', '16'],
                correctIndex: 1,
                explanation: 'Tree dengan V simpul selalu memiliki V - 1 sisi = 15 - 1 = 14.'
            },
            {
                question: 'Syarat agar graf terhubung memiliki Sirkuit Euler (melewati semua sisi tepat satu kali dan kembali ke titik awal) adalah...',
                clue: 'Setiap kali masuk ke simpul lewat 1 sisi, harus keluar lewat 1 sisi lain, sehingga jumlah sisi di tiap simpul harus berpasangan.',
                options: [
                    'Semua simpul memiliki derajat genap',
                    'Semua simpul memiliki derajat ganjil',
                    'Graf harus berbentuk lingkaran',
                    'Jumlah sisi harus ganjil'
                ],
                correctIndex: 0,
                explanation: 'Sirkuit Euler ada jika dan hanya jika graf terhubung dan setiap simpul berderajat genap.'
            }
        ]
    }
];
