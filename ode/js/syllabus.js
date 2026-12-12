/**
 * syllabus.js — Silabus Lengkap Persamaan Diferensial Biasa (ODE)
 * Dari Dasar hingga Lanjut dengan contoh Geometri, Ekonomi/Finansial, & Fisika/Teknik.
 */

export const SYLLABUS = [
    {
        id: 'ode-1-intro',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Konsep Dasar ODE, Orde, & Medan Arah',
        subtitle: 'Memahami persamaan yang memuat turunan & membaca Slope Field',
        duration: '25 Menit',
        labId: 'lab-ode-slope',
        labTitle: 'Simulator Medan Arah (Slope Field) dy/dx = -y + x',
        labDesc: 'Geser nilai awal y(0) untuk melihat bagaimana kurva solusi mengikuti panah-panah kemiringan (Medan Arah) di setiap titik.',
        summary: 'Persamaan Diferensial Biasa (ODE) menghubungkan suatu fungsi dengan laju perubahannya. Hampir semua hukum fisika, dinamika keuangan, dan kurva geometri ditulis sebagai ODE.',
        sections: [
            {
                heading: '1. Apa itu ODE, Orde, & Masalah Nilai Awal (IVP)?',
                body: `
                    <p>Jika aljabar biasa mencari sebuah angka ($x$), <strong>ODE</strong> mencari sebuah <strong>fungsi</strong> $y(t)$ dari persamaan yang mengandung turunannya ($y', y'', \\dots$). <strong>Orde</strong> adalah tingkat turunan tertinggi yang muncul. Memberikan nilai awal seperti $y(0) = 5$ disebut <strong>Initial Value Problem (IVP)</strong> untuk mengunci satu kurva solusi spesifik.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh ODE di Geometri, Ekonomi/Finansial, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Geometri:</strong> Mencari kurva yang kemiringan garis singgungnya di setiap titik selalu dua kali absisnya: $\\frac{dy}{dx} = 2x \\Rightarrow y = x^2 + C$.</li>
                                <li><strong>Ekonomi/Finansial:</strong> Saldo tabungan berbunga kontinu $r$ tumbuh sebanding dengan saldonya saat ini: $\\frac{dV}{dt} = rV$.</li>
                                <li><strong>Fisika &amp; Teknik (Pendinginan Newton):</strong> Laju mendinginnya kopi panas sebanding dengan selisih suhunya terhadap suhu ruangan $T_{\\text{ruang}}$: $\\frac{dT}{dt} = -k(T - T_{\\text{ruang}})$.</li>
                            </ul>
                        </div>
                    </details>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Verifikasi Solusi &amp; Mencari Konstanta Awal $C$</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Solusi Khusus (IVP):</strong><br>
                                Solusi umum dari $y' = 3x^2$ adalah $y(x) = x^3 + C$. Jika diketahui $y(2) = 10$, berapakah $C$?<br>
                                $10 = 2^3 + C \\Rightarrow C = 10 - 8 = \\mathbf{2}$, jadi $y(x) = x^3 + 2$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah orde dari persamaan diferensial: y\'\' + 5(y\')³ - 2y = sin(x)?',
                clue: 'Orde ditentukan oleh turunan tingkat tertinggi yang muncul (bukan pangkat dari turunannya!).',
                options: ['Orde 1', 'Orde 2', 'Orde 3', 'Orde 5'],
                correctIndex: 1,
                explanation: 'Turunan tertinggi yang muncul adalah y\'\' (turunan kedua), sehingga ini adalah ODE Orde 2.'
            },
            {
                question: 'Jika solusi umum ODE adalah y(t) = C·e^(2t) dan diberikan syarat awal y(0) = 7, berapakah nilai C?',
                clue: 'Masukkan $t = 0$ dan $y = 7$ ke dalam $y(t) = C e^{2t}$. Ingat $e^0 = 1$.',
                options: ['0', '2', '7', '14'],
                correctIndex: 2,
                explanation: '7 = C · e⁰ = C · 1 ⇒ C = 7.'
            },
            {
                question: 'Menurut Hukum Pendinginan Newton dT/dt = -k(T - T_ruang), apa yang terjadi saat suhu benda T mendekati suhu ruangan T_ruang?',
                clue: 'Perhatikan selisih $(T - T_{\\text{ruang}})$ mendekati nol.',
                options: [
                    'Laju pendinginan dT/dt mendekati nol (suhu stabil)',
                    'Benda langsung membeku',
                    'Suhu naik tak terbatas',
                    'Konstanta k menjadi negatif'
                ],
                correctIndex: 0,
                explanation: 'Saat T → T_ruang, selisihnya → 0 sehingga laju perubahan suhu dT/dt → 0.'
            }
        ]
    },
    {
        id: 'ode-2-separable',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'ODE Terpisah (Separable) & Model Logistik',
        subtitle: 'Memisahkan variabel x dan y, peluruhan radioaktif, & kurva-S logistik',
        duration: '30 Menit',
        labId: 'lab-ode-logistic',
        labTitle: 'Simulator Pertumbuhan Eksponensial vs Logistik',
        labDesc: 'Geser laju pertumbuhan (r) dan kapasitas maksimum (K) untuk melihat bagaimana kurva Logistik melandai membentuk huruf S saat mendekati batas K.',
        summary: 'Metode paling dasar menyelesaikan ODE Orde-1: pisahkan y ke kiri dan x ke kanan, lalu integralkan kedua sisi.',
        sections: [
            {
                heading: '1. Pemisahan Variabel & Model Pertumbuhan Logistik',
                body: `
                    <p>Jika ODE berbentuk $\\frac{dy}{dx} = h(x) g(y)$, pindahkan semua $y$ ke kiri dan $x$ ke kanan: $\\int \\frac{1}{g(y)}\\,dy = \\int h(x)\\,dx$. Untuk pertumbuhan yang dibatasi daya dukung maksimum $K$ (seperti batas pasar atau populasi), kita memakai <strong>ODE Logistik</strong>:</p>
                    <div class="formula-box">
                        $$\\frac{dP}{dt} = r P \\left(1 - \\frac{P}{K}\\right) \\quad \\Longrightarrow \\quad P(t) = \\frac{K}{1 + A e^{-rt}}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh di Geometri, Ekonomi/Finansial, &amp; Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Geometri (Trajektori Ortogonal):</strong><br>
                                Kurva yang memotong tegak lurus keluarga parabola $y = cx^2$ memenuhi $\\frac{dy}{dx} = -\\frac{x}{2y}$. Pisahkan: $\\int 2y\\,dy = \\int -x\\,dx \\Rightarrow y^2 + \\frac{x^2}{2} = C$ (elips!).
                            </div>
                            <div class="example-item">
                                <strong>2. Ekonomi (Adopsi Produk Logistik):</strong><br>
                                Jika potensi pasar $K = 1.000.000$ pengguna, pertumbuhan awal cepat saat $P$ kecil, lalu melambat dan berhenti di $1.000.000$.
                            </div>
                            <div class="example-item">
                                <strong>3. Fisika (Waktu Paruh Peluruhan Radioaktif):</strong><br>
                                $\\frac{dN}{dt} = -\\lambda N \\Rightarrow N(t) = N_0 e^{-\\lambda t}$. Waktu paruh $T_{1/2} = \\frac{\\ln 2}{\\lambda}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Solusi dari persamaan diferensial terpisah dy/dx = y / x (untuk x, y > 0) adalah...',
                clue: 'Pisahkan menjadi $\\int \\frac{1}{y}\\,dy = \\int \\frac{1}{x}\\,dx \\Rightarrow \\ln y = \\ln x + C$.',
                options: ['y = C · x', 'y = x² + C', 'y = C · eˣ', 'y = x / C'],
                correctIndex: 0,
                explanation: 'ln(y) = ln(x) + ln(C) ⇒ y = C·x.'
            },
            {
                question: 'Dalam model logistik dP/dt = rP(1 - P/K), pada nilai P berapakah laju pertumbuhan dP/dt mencapai titik tercepatnya?',
                clue: 'Fungsi kuadrat $P(1 - P/K)$ mencapai puncak tepat di tengah antara $0$ dan $K$.',
                options: ['P = 0', 'P = K / 2', 'P = K', 'P = 2K'],
                correctIndex: 1,
                explanation: 'Turunan d/dP [rP - rP²/K] = 0 menghasilkan P = K/2 (titik belok kurva S).'
            },
            {
                question: 'Jika laju peluruhan isotop radioaktif adalah λ = 0,0693 per tahun (ln 2 ≈ 0,693), berapakah waktu paruhnya?',
                clue: 'Gunakan $T_{1/2} = \\ln(2) / \\lambda$.',
                options: ['5 tahun', '10 tahun', '20 tahun', '69,3 tahun'],
                correctIndex: 1,
                explanation: 'T_{1/2} = 0,693 / 0,0693 = 10 tahun.'
            }
        ]
    },
    {
        id: 'ode-3-linear1',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'ODE Linear Orde-1 & Faktor Integrasi',
        subtitle: 'Menyelesaikan y\' + P(x)y = Q(x) untuk tangki campuran, RC, & cicilan',
        duration: '30 Menit',
        labId: 'lab-ode-rc',
        labTitle: 'Simulator Respon Transien Rangkaian RC / Tangki',
        labDesc: 'Ubah konstanta waktu τ = RC untuk melihat seberapa cepat tegangan kapasitor (atau konsentrasi garam tangki) naik menuju kondisi tunak (steady-state).',
        summary: 'Ketika variabel tidak bisa dipisahkan langsung karena ada suku tambahan Q(x), Faktor Integrasi mengubah sisi kiri menjadi turunan perkalian yang rapi.',
        sections: [
            {
                heading: '1. Metode Faktor Integrasi',
                body: `
                    <p>Untuk bentuk standar <strong>$y' + P(x)y = Q(x)$</strong>, kalikan kedua sisi dengan <strong>Faktor Integrasi</strong> $\\mu(x) = e^{\\int P(x)\\,dx}$:</p>
                    <div class="formula-box">
                        $$\\mu(x) = e^{\\int P(x)\\,dx} \\quad \\Longrightarrow \\quad y(x) = \\frac{1}{\\mu(x)} \\int \\mu(x) Q(x)\\,dx$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh di Ekonomi/Finansial &amp; Fisika/Teknik (Rangkaian RC)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Ekonomi/Finansial (Tabungan dengan Setoran Rutin):</strong><br>
                                Saldo $S(t)$ berbunga $r$ ditambah setoran kontinu $D$ per tahun: $\\frac{dS}{dt} - rS = D$.<br>
                                Faktor integrasi $\\mu(t) = e^{-rt} \\Rightarrow S(t) = S_0 e^{rt} + \\frac{D}{r}(e^{rt} - 1)$.
                            </div>
                            <div class="example-item">
                                <strong>2. Fisika &amp; Teknik (Rangkaian Listrik RC):</strong><br>
                                Tegangan kapasitor $V_C(t)$ saat diisi baterai $V_0$: $R C \\frac{dV_C}{dt} + V_C = V_0$. Solusinya: $V_C(t) = V_0 (1 - e^{-t/(RC)})$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Berapakah Faktor Integrasi μ(x) untuk ODE linear: y\' + 3y = eˣ?',
                clue: 'Di sini $P(x) = 3$. Hitung $\\mu(x) = e^{\\int 3\\,dx}$.',
                options: ['3x', 'e^(3x)', 'e^(-3x)', 'x³'],
                correctIndex: 1,
                explanation: 'μ(x) = e^(∫ 3 dx) = e^(3x).'
            },
            {
                question: 'Pada rangkaian listrik RC dengan persamaan RC(dV/dt) + V = 12 Volt, berapakah nilai tegangan stabil (steady-state) saat t → ∞?',
                clue: 'Saat $t \\to \\infty$, laju perubahan $dV/dt \\to 0$, sehingga $0 + V = ?$',
                options: ['0 Volt', '6 Volt', '12 Volt', 'Tak hingga'],
                correctIndex: 2,
                explanation: 'Saat kondisi tunak (dV/dt = 0), V = 12 Volt.'
            },
            {
                question: 'Faktor integrasi untuk ODE: y\' + (2/x)y = x² adalah...',
                clue: 'Hitung $\\int (2/x)\\,dx = 2\\ln x = \\ln(x^2)$, lalu eksponensialkan: $e^{\\ln(x^2)}$.',
                options: ['2x', 'x²', 'e^(2x)', 'ln(x)'],
                correctIndex: 1,
                explanation: 'μ(x) = e^(∫ 2/x dx) = e^(ln x²) = x².'
            }
        ]
    },
    {
        id: 'ode-4-order2',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'ODE Linear Orde-2 Homogen (Osilasi & Redaman)',
        subtitle: 'Persamaan karakteristik, pegas-peredam, & rangkaian RLC',
        duration: '35 Menit',
        labId: 'lab-ode-osc',
        labTitle: 'Simulator Osilasi Pegas & Redaman (Under/Critical/Overdamped)',
        labDesc: 'Geser koefisien redaman (c) untuk melihat perpindahan sistem dari bergetar terus-menerus menjadi berhenti mulus secepat mungkin (Critically Damped).',
        summary: 'Sistem mekanik dan listrik Orde-2 memiliki 3 perilaku alami yang ditentukan oleh akar-akar persamaan kuadrat karakteristiknya.',
        sections: [
            {
                heading: '1. Persamaan Karakteristik a r² + b r + c = 0',
                body: `
                    <p>Untuk $a y'' + b y' + c y = 0$, tebak $y = e^{rt}$ sehingga didapat persamaan kuadrat $ar^2 + br + c = 0$:</p>
                    <ul>
                        <li><strong>Akar Real Berbeda ($b^2 - 4ac > 0$ — Overdamped):</strong> $y = C_1 e^{r_1 t} + C_2 e^{r_2 t}$ (kembali pelan tanpa osilasi).</li>
                        <li><strong>Akar Kembar ($b^2 - 4ac = 0$ — Critically Damped):</strong> $y = (C_1 + C_2 t)e^{rt}$ (kembali ke nol paling cepat, ideal untuk shockbreaker mobil!).</li>
                        <li><strong>Akar Kompleks ($b^2 - 4ac < 0$ — Underdamped):</strong> $r = \\alpha \\pm i\\beta \\Rightarrow y = e^{\\alpha t}(C_1 \\cos\\beta t + C_2 \\sin\\beta t)$ (berosilasi!).</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Orde-2 (Pegas Fisika &amp; Siklus Ekonomi)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Pegas Tanpa Redaman ($y'' + 9y = 0$):</strong><br>
                                $r^2 + 9 = 0 \\Rightarrow r = \\pm 3i$. Solusi: $y(t) = C_1 \\cos(3t) + C_2 \\sin(3t)$ (berayun harmonik terus-menerus!).
                            </div>
                            <div class="example-item">
                                <strong>2. Pegas Teredam ($y'' + 5y' + 6y = 0$):</strong><br>
                                $(r + 2)(r + 3) = 0 \\Rightarrow r_1 = -2, r_2 = -3$. Solusi: $y(t) = C_1 e^{-2t} + C_2 e^{-3t}$ (<em>overdamped</em>, meluruh ke nol).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Apa jenis akar persamaan karakteristik dari y\'\' + 4y\' + 4y = 0?',
                clue: 'Faktorkan $r^2 + 4r + 4 = (r + 2)^2 = 0$.',
                options: [
                    'Dua akar real berbeda (Overdamped)',
                    'Akar real kembar r = -2 (Critically Damped)',
                    'Akar kompleks (Underdamped)',
                    'Tidak punya akar'
                ],
                correctIndex: 1,
                explanation: '(r + 2)² = 0 memiliki akar kembar r = -2, menghasilkan kondisi critically damped.'
            },
            {
                question: 'Dalam desain suspensi (shockbreaker) mobil, kondisi redaman manakah yang paling diinginkan agar mobil cepat tenang setelah melewati polisi tidur tanpa memantul berkali-kali?',
                clue: 'Kondisi perbatasan tepat sebelum terjadi osilasi, dengan waktu kembali ke kesetimbangan tercepat.',
                options: ['Undamped (tanpa redaman)', 'Underdamped', 'Critically Damped', 'Resonansi'],
                correctIndex: 2,
                explanation: 'Critically damped mengembalikan sistem ke posisi setimbang dalam waktu tercepat tanpa osilasi berlebih.'
            },
            {
                question: 'Solusi umum dari y\'\' + 16y = 0 adalah...',
                clue: 'Persamaan karakteristiknya $r^2 + 16 = 0 \\Rightarrow r = \\pm 4i$.',
                options: [
                    'C₁e^(4t) + C₂e^(-4t)',
                    'C₁cos(4t) + C₂sin(4t)',
                    '(C₁ + C₂t)e^(-4t)',
                    'C₁cos(16t) + C₂sin(16t)'
                ],
                correctIndex: 1,
                explanation: 'Akar kompleks murni ±4i menghasilkan osilasi C₁cos(4t) + C₂sin(4t).'
            }
        ]
    },
    {
        id: 'ode-5-nonhomog',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'ODE Tak Homogen & Fenomena Resonansi',
        subtitle: 'Solusi partikular, Koefisien Tak Tentu, & getaran paksa',
        duration: '30 Menit',
        labId: 'lab-ode-resonance',
        labTitle: 'Simulator Resonansi Mekanik (ω vs ω₀)',
        labDesc: 'Geser frekuensi dorongan luar (ω) mendekati frekuensi alami sistem (ω₀ = 2.0) untuk melihat amplitudo getaran melonjak tajam!',
        summary: 'Ketika sistem menerima gaya dorong atau stimulus dari luar, solusinya terdiri dari respon alami (y_h) ditambah respon paksa (y_p)—dan bisa memicu resonansi.',
        sections: [
            {
                heading: '1. Solusi Total & Resonansi',
                body: `
                    <p>Untuk $a y'' + b y' + c y = g(t)$, solusi totalnya adalah <strong>$y(t) = y_h(t) + y_p(t)$</strong>. Jika sistem tanpa redaman $y'' + \\omega_0^2 y = F_0 \\cos(\\omega t)$ didorong dengan frekuensi $\\omega = \\omega_0$, muncullah <strong>Resonansi</strong>: amplitudo tumbuh membesar secara linear ($t \\sin(\\omega_0 t)$) hingga struktur bisa runtuh!</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Koefisien Tak Tentu &amp; Resonansi Fisika/Teknik</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Solusi Partikular $y_p$:</strong><br>
                                Untuk $y'' + 4y = 12$, karena ruas kanan konstanta, tebak $y_p = A$. Masukkan: $0 + 4A = 12 \\Rightarrow A = \\mathbf{3}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Fisika &amp; Teknik (Jembatan Tacoma Narrows):</strong><br>
                                Jika frekuensi hembusan angin ($\omega$) menyamai frekuensi alami jembatan ($\\omega_0$), terjadi resonansi yang membuat jembatan berayun makin hebat hingga patah.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Kapan fenomena Resonansi murni terjadi pada sistem pegas tanpa redaman y\'\' + ω₀²y = F₀ cos(ωt)?',
                clue: 'Resonansi terjadi saat frekuensi gaya luar ($\\omega$) tepat sama dengan frekuensi alami sistem ($\\omega_0$).',
                options: ['Saat ω = 0', 'Saat ω = ω₀', 'Saat F₀ = 0', 'Saat redaman sangat besar'],
                correctIndex: 1,
                explanation: 'Resonansi terjadi ketika frekuensi gaya luar ω menyamai frekuensi alami ω₀.'
            },
            {
                question: 'Untuk ODE tak homogen y\'\' + 2y\' + 5y = 10, berapakah solusi partikular konstan y_p-nya?',
                clue: 'Tebak $y_p = A$ (konstanta, sehingga $y\'_p = 0$ dan $y\'\'_p = 0$), lalu selesaikan $5A = 10$.',
                options: ['1', '2', '5', '10'],
                correctIndex: 1,
                explanation: '0 + 0 + 5A = 10 ⇒ A = 2.'
            },
            {
                question: 'Struktur umum solusi lengkap ODE linear tak homogen adalah...',
                clue: 'Gabungan dari solusi homogen ($y_h$) dan solusi partikular ($y_p$).',
                options: ['y = y_h · y_p', 'y = y_h + y_p', 'y = y_h - y_p', 'y = y_p saja'],
                correctIndex: 1,
                explanation: 'Berdasarkan prinsip superposisi linear, solusi umum adalah y = y_h + y_p.'
            }
        ]
    },
    {
        id: 'ode-6-laplace',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Transformasi Laplace untuk Menyelesaikan ODE',
        subtitle: 'Mengubah kalkulus turunan menjadi aljabar biasa di domain-s',
        duration: '35 Menit',
        labId: 'lab-ode-step',
        labTitle: 'Simulator Respon Sistem terhadap Input Tangga (Step Input)',
        labDesc: 'Ubah redaman dan kecepatan sistem untuk melihat respon terhadap input saklar mendadak (fungsi Heaviside) yang dimodelkan dengan Laplace.',
        summary: 'Alat favorit insinyur teknik elektro dan kontrol: Transformasi Laplace mengubah persamaan diferensial yang rumit menjadi pecahan aljabar sederhana.',
        sections: [
            {
                heading: '1. Tabel & Sifat Turunan Transformasi Laplace',
                body: `
                    <p><strong>Transformasi Laplace</strong> $\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt$ mengubah turunan di domain waktu $t$ menjadi perkalian $s$ di domain frekuensi:</p>
                    <div class="formula-box">
                        $$\\mathcal{L}\\{y'(t)\\} = s Y(s) - y(0), \\qquad \\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a}, \\qquad \\mathcal{L}\\{1\\} = \\frac{1}{s}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal menyelesaikan ODE dengan Laplace</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                Selesaikan $y' + 2y = 0$ dengan $y(0) = 3$:<br>
                                Transformasikan: $[sY(s) - 3] + 2Y(s) = 0 \\Rightarrow (s + 2)Y(s) = 3 \\Rightarrow Y(s) = \\frac{3}{s + 2}$.<br>
                                Invers Laplace dari $\\frac{1}{s+2}$ adalah $e^{-2t}$, jadi $y(t) = \\mathbf{3 e^{-2t}}$!
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Keunggulan utama Transformasi Laplace dalam menyelesaikan ODE di bidang teknik kontrol adalah...',
                clue: 'Laplace menggantikan operasi turunan ($d/dt$) dan integral dengan perkalian/pembagian variabel $s$.',
                options: [
                    'Mengubah persamaan diferensial menjadi persamaan aljabar biasa yang mudah diselesaikan',
                    'Menghilangkan semua konstanta dari persamaan',
                    'Mengubah fungsi linear menjadi tak linear',
                    'Hanya berlaku untuk fungsi konstan'
                ],
                correctIndex: 0,
                explanation: 'Transformasi Laplace mengubah turunan dan integral menjadi operasi aljabar polinomial di domain s.'
            },
            {
                question: 'Diketahui L{e^(at)} = 1 / (s - a). Apakah invers Laplace dari Y(s) = 5 / (s + 4)?',
                clue: 'Tulis $s + 4$ sebagai $s - (-4)$, sehingga $a = -4$.',
                options: ['5e^(4t)', '5e^(-4t)', '4e^(-5t)', 'e^(-4t)'],
                correctIndex: 1,
                explanation: '5 · L⁻¹{1/(s - (-4))} = 5e^(-4t).'
            },
            {
                question: 'Apa hasil Transformasi Laplace dari turunan pertama y\'(t)?',
                clue: 'Rumusnya melibatkan $s Y(s)$ dikurangi kondisi awal $y(0)$.',
                options: ['s Y(s)', 's Y(s) - y(0)', 'Y(s) / s', 's² Y(s) - y(0)'],
                correctIndex: 1,
                explanation: 'L{y\'(t)} = s Y(s) - y(0).'
            }
        ]
    },
    {
        id: 'ode-7-systems',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Sistem ODE, Potret Fase, & Metode Numerik (Euler)',
        subtitle: 'Model Predator-Prey Lotka-Volterra, Nilai Eigen, & Simulasi Komputer',
        duration: '35 Menit',
        labId: 'lab-ode-euler',
        labTitle: 'Simulator Metode Numerik Euler vs Solusi Eksak',
        labDesc: 'Geser ukuran langkah h (step size) dari besar ke kecil untuk melihat bagaimana aproksimasi langkah-demi-langkah Euler mendekati kurva eksak e^t.',
        summary: 'Ketika beberapa variabel saling berinteraksi (seperti pemangsa-mangsa atau dua perusahaan bersaing) atau ODE tidak punya rumus eksak, kita memakai Sistem ODE dan Metode Numerik.',
        sections: [
            {
                heading: '1. Sistem ODE (Predator-Prey) & Metode Euler',
                body: `
                    <p>Dalam <strong>Model Lotka-Volterra</strong>, jumlah mangsa ($x$) dan pemangsa ($y$) saling memengaruhi melalui sistem dua ODE terkopel. Untuk ODE rumit yang tak bisa diselesaikan dengan tangan, komputer memakai <strong>Metode Euler</strong> (atau Runge-Kutta RK4):</p>
                    <div class="formula-box">
                        $$y_{n+1} = y_n + h \\cdot f(x_n, y_n)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung langkah Metode Euler &amp; Aplikasi Ekonomi/Ekologi</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Hitung 1 Langkah Metode Euler:</strong><br>
                                Diketahui $y' = x + y$, $y(0) = 1$, dan ukuran langkah $h = 0{,}1$.<br>
                                Kemiringan awal $f(0, 1) = 0 + 1 = 1$. Maka $y(0{,}1) \\approx 1 + 0{,}1(1) = \\mathbf{1{,}1}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Aplikasi Persaingan Ekonomi (Duopoli):</strong><br>
                                Sistem ODE $\\mathbf{x}' = A\\mathbf{x}$ menganalisis apakah pangsa pasar dua perusahaan akan menuju titik temu stabil (<em>Stable Node</em>) atau saling mengalahkan (<em>Saddle Point</em>) berdasarkan <em>Nilai Eigen</em> matriks $A$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Diberikan y\' = 2y dengan y(0) = 1. Menggunakan Metode Euler dengan ukuran langkah h = 0,5, berapakah taksiran y(0,5)?',
                clue: 'Gunakan $y_1 = y_0 + h \\cdot f(x_0, y_0)$ dengan $y_0 = 1$, $h = 0{,}5$, dan $f(0, 1) = 2(1) = 2$.',
                options: ['1,5', '2,0', '2,5', '3,0'],
                correctIndex: 1,
                explanation: 'y₁ = 1 + 0,5 × (2 × 1) = 1 + 1 = 2,0.'
            },
            {
                question: 'Dalam sistem ODE linear x\' = Ax, jika semua nilai eigen (eigenvalues) matriks A bernilai real negatif, maka titik kesetimbangan (0,0) bersifat...',
                clue: 'Pangkat eksponensial $e^{\\lambda t}$ dengan $\\lambda < 0$ akan menyusut menuju nol.',
                options: [
                    'Stabil (semua lintasan tertarik masuk menuju titik kesetimbangan)',
                    'Tidak stabil (meledak menjauh)',
                    'Selalu berputar tak berhenti',
                    'Tidak terdefinisi'
                ],
                correctIndex: 0,
                explanation: 'Nilai eigen real negatif membuat e^(λt) → 0 saat t → ∞, sehingga titik kesetimbangan bersifat stabil (stable node).'
            },
            {
                question: 'Bagaimana cara memperkecil galat (error) pada simulasi numerik Metode Euler?',
                clue: 'Semakin rapat langkah pengukurannya, semakin akurat jejak kurvanya.',
                options: [
                    'Memperbesar ukuran langkah h',
                    'Memperkecil ukuran langkah h (atau menggunakan metode orde tinggi seperti RK4)',
                    'Menghapus syarat awal y(0)',
                    'Mengganti variabel t dengan 0'
                ],
                correctIndex: 1,
                explanation: 'Memperkecil ukuran langkah h (atau memakai Runge-Kutta orde-4) menurunkan galat aproksimasi secara signifikan.'
            }
        ]
    }
];
