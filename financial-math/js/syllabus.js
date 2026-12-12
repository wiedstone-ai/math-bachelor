/**
 * syllabus.js — Silabus Lengkap Matematika Keuangan (Dasar → Expert)
 * Setiap tahap dilengkapi materi intuitif, rumus, ilustrasi, lab interaktif, & kuis.
 */

export const SYLLABUS = [
    {
        id: 'stage-1-tvm',
        stage: 1,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Nilai Waktu Uang (Time Value of Money)',
        subtitle: 'Bunga majemuk, Present Value, Future Value, & Anuitas',
        duration: '25 Menit',
        labId: 'lab-tvm',
        labTitle: 'Simulator Bunga Majemuk & Komponding Kontinu',
        labDesc: 'Geser parameter modal awal, suku bunga, dan jangka waktu untuk melihat perbedaan pertumbuhan linear vs eksponensial.',
        summary: 'Memahami mengapa Rp1.000.000 hari ini lebih berharga daripada Rp1.000.000 di masa depan, serta cara menghitung pertumbuhan aset dan nilai sekarang arus kas.',
        sections: [
            {
                heading: '1. Intuisi Dasar: Mengapa Uang Punya Nilai Waktu?',
                body: `
                    <p>Bayangkan Anda ditawari <strong>Rp10 juta hari ini</strong> atau <strong>Rp10 juta tahun depan</strong>. Tentu lebih enak terima hari ini, bukan? Alasannya sederhana: uang yang dipegang hari ini bisa langsung dipakai bekerja (ditabung, didepositokan, atau diputar untuk usaha) sehingga jumlahnya bertambah. Selain itu, harga barang tahun depan biasanya naik karena inflasi.</p>
                    <div class="callout callout-info">
                        <strong>Istilah Sederhana:</strong><br>
                        • <strong>Compounding (Mengembangkan):</strong> Menghitung nilai uang kita di masa depan kalau dibungakan dari sekarang.<br>
                        • <strong>Discounting (Mendiskon / Menarik ke Sekarang):</strong> Menghitung berapa nilai uang masa depan jika dinilai pakai ukuran hari ini.
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk melihat contoh konkret Compounding &amp; Discounting</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Contoh Compounding (Maju ke Masa Depan):</strong><br>
                                Anda punya uang Rp1.000.000 hari ini dan menaruhnya di deposito berbunga 6% per tahun. Setahun lagi, uang itu tumbuh menjadi Rp1.060.000. Proses menghitung dari Rp1.000.000 menjadi Rp1.060.000 itulah <em>Compounding</em>.
                            </div>
                            <div class="example-item">
                                <strong>Contoh Discounting (Mundur ke Hari Ini):</strong><br>
                                Teman Anda berjanji membayar Rp1.060.000 tepat 1 tahun lagi. Jika bunga deposito normal adalah 6% per tahun, berapa nilai janji itu kalau dinilai hari ini? Jawabannya Rp1.000.000 (karena cukup menaruh Rp1.000.000 hari ini untuk mendapat Rp1.060.000 tahun depan). Proses menarik nilai masa depan ke hari ini itulah <em>Discounting</em>.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Bunga Sederhana vs Bunga Majemuk',
                body: `
                    <p><strong>Bunga sederhana</strong> artinya bunga hanya dihitung dari uang pokok awal saja, jadi tambahannya selalu sama tiap tahun. Sedangkan <strong>bunga majemuk (compound interest)</strong> artinya "bunga berbunga": bunga yang sudah Anda dapatkan ikut menghasilkan bunga lagi di tahun berikutnya.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret bedanya Bunga Sederhana vs Majemuk</summary>
                        <div class="spoiler-body">
                            <p>Misal Anda menabung <strong>Rp10.000.000</strong> dengan bunga <strong>10% per tahun</strong> selama 3 tahun:</p>
                            <ul>
                                <li><strong>Bunga Sederhana:</strong> Tiap tahun dapat tepat Rp1.000.000 (10% dari Rp10 juta). Setelah 3 tahun totalnya = Rp10 jt + Rp3 jt = <strong>Rp13.000.000</strong>.</li>
                                <li><strong>Bunga Majemuk:</strong><br>
                                    Tahun 1: Rp10 jt + 10% = Rp11.000.000<br>
                                    Tahun 2: Rp11 jt + 10% (Rp1,1 jt) = Rp12.100.000<br>
                                    Tahun 3: Rp12,1 jt + 10% (Rp1,21 jt) = <strong>Rp13.310.000</strong> (lebih besar Rp310.000!)
                                </li>
                            </ul>
                        </div>
                    </details>

                    <div class="formula-box">
                        $$FV = PV \\times \\left(1 + \\frac{r}{n}\\right)^{n \\cdot t}$$
                    </div>
                    <ul>
                        <li>$PV$: Uang awal saat ini (<em>Present Value</em>)</li>
                        <li>$FV$: Uang akhir di masa depan (<em>Future Value</em>)</li>
                        <li>$r$: Suku bunga per tahun dalam desimal (contoh: $10\\% = 0{,}10$)</li>
                        <li>$n$: Berapa kali bunga dihitung dalam setahun (1 = tahunan, 12 = bulanan)</li>
                        <li>$t$: Lama waktu dalam tahun</li>
                    </ul>

                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Bunga Majemuk (dibolak-balik: cari FV, PV, dan r)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Uang Masa Depan ($FV$):</strong><br>
                                Budi menabung <strong>Rp10.000.000</strong> dengan bunga majemuk <strong>8% per tahun</strong> ($n=1$) selama <strong>5 tahun</strong>. Berapa uangnya nanti?<br>
                                $FV = 10.000.000 \\times (1 + 0{,}08)^5 = 10.000.000 \\times 1{,}4693 = \\mathbf{Rp14.693.280}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Modal Awal ($PV$):</strong><br>
                                Sari ingin punya <strong>Rp50.000.000</strong> dalam <strong>4 tahun</strong> lagi. Jika bunga bank <strong>6% per tahun</strong> ($n=1$), berapa uang yang harus Sari tabung hari ini?<br>
                                $PV = \\frac{FV}{(1 + r)^t} = \\frac{50.000.000}{(1{,}06)^4} = \\frac{50.000.000}{1{,}2625} \\approx \\mathbf{Rp39.604.683}$
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Suku Bunga ($r$):</strong><br>
                                Modal <strong>Rp10.000.000</strong> berkembang menjadi <strong>Rp20.000.000</strong> (naik 2× lipat) dalam <strong>6 tahun</strong> ($n=1$). Berapa persen bunganya per tahun?<br>
                                $20 = 10(1 + r)^6 \\Rightarrow (1 + r)^6 = 2 \\Rightarrow r = 2^{1/6} - 1 \\approx 0{,}1225 = \\mathbf{12{,}25\\% \\text{ per tahun}}$
                            </div>
                        </div>
                    </details>

                    <p>Jika bunga dihitung terus-menerus setiap detik tanpa henti ($n \\to \\infty$), rumusnya menjadi <strong>Komponding Kontinu</strong> menggunakan bilangan $e \\approx 2{,}71828$:</p>
                    <div class="formula-box">
                        $$FV = PV \\cdot e^{r \\cdot t} \\quad \\text{dan kebalikannya} \\quad PV = FV \\cdot e^{-r \\cdot t}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Komponding Kontinu (bolak-balik FV &amp; PV)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari $FV$ Kontinu:</strong><br>
                                Investasi <strong>Rp20.000.000</strong> dengan bunga kontinu <strong>10% per tahun</strong> selama <strong>3 tahun</strong>:<br>
                                $FV = 20.000.000 \\times e^{0{,}10 \\times 3} = 20.000.000 \\times e^{0{,}3} \\approx 20.000.000 \\times 1{,}3499 = \\mathbf{Rp26.997.176}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari $PV$ (Diskonto Kontinu):</strong><br>
                                Anda butuh dana <strong>Rp100.000.000</strong> tepat <strong>5 tahun</strong> lagi dengan tingkat diskonto kontinu <strong>8%</strong>. Berapa nilai sekarangnya?<br>
                                $PV = 100.000.000 \\times e^{-0{,}08 \\times 5} = 100.000.000 \\times e^{-0{,}4} \\approx \\mathbf{Rp67.032.005}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Anuitas & Perpetuitas (Uang Masuk/Keluar Rutin)',
                body: `
                    <p>Dalam kehidupan sehari-hari, uang sering kali tidak masuk/keluar sekaligus, melainkan <strong>rutin dalam jumlah yang sama</strong> setiap bulan atau setiap tahun (seperti cicilan KPR, cicilan motor, uang pensiun bulanan, atau kupon obligasi).</p>
                    <details class="spoiler">
                        <summary>Klik untuk penjelasan sederhana Anuitas vs Perpetuitas</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Anuitas Biasa:</strong> Bayaran rutin dengan nominal sama yang <strong>ada batas waktunya</strong>. Contoh: Anda mencicil KPR Rp4 juta per bulan selama 15 tahun (180 bulan), setelah itu lunas.</li>
                                <li><strong>Perpetuitas:</strong> Bayaran rutin dengan nominal sama yang berlangsung <strong>selamanya tanpa batas waktu</strong>. Contoh nyata: Saham preferen yang membagikan dividen tetap setiap tahun selama perusahaan berdiri, atau dana abadi beasiswa yang bunganya dibagikan terus-menerus.</li>
                            </ul>
                        </div>
                    </details>

                    <ul>
                        <li><strong>Rumus Anuitas Biasa:</strong> Menghubungkan total pinjaman/nilai sekarang ($PV$) dengan cicilan rutin ($C$) selama $N$ periode:
                            <div class="formula-box">$$PV_{\\text{anuitas}} = C \\times \\frac{1 - (1 + r)^{-N}}{r}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Anuitas (dibolak-balik: cari Pinjaman Maksimal &amp; cari Cicilan)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Pinjaman Maksimal ($PV$):</strong><br>
                                Anda sanggup mencicil <strong>Rp3.000.000/bulan</strong> selama <strong>36 bulan</strong> (3 tahun). Jika bunga pinjaman <strong>1% per bulan</strong>, berapa maksimal uang yang bisa Anda pinjam hari ini?<br>
                                $PV = 3.000.000 \\times \\frac{1 - (1{,}01)^{-36}}{0{,}01} = 3.000.000 \\times 30{,}1075 \\approx \\mathbf{Rp90.322.515}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Besaran Cicilan ($C$):</strong><br>
                                Anda meminjam <strong>Rp100.000.000</strong> untuk <strong>24 bulan</strong> dengan bunga <strong>1% per bulan</strong>. Berapa cicilan per bulannya?<br>
                                $C = \\frac{PV \\times r}{1 - (1 + r)^{-N}} = \\frac{100.000.000 \\times 0{,}01}{1 - (1{,}01)^{-24}} = \\frac{1.000.000}{0{,}21243} \\approx \\mathbf{Rp4.707.347/\\text{bulan}}$
                            </div>
                        </div>
                    </details>

                    <ul>
                        <li><strong>Rumus Perpetuitas:</strong> Arus kas $C$ yang dibayar selamanya ($N \\to \\infty$):
                            <div class="formula-box">$$PV_{\\text{perpetuitas}} = \\frac{C}{r}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Perpetuitas (dibolak-balik: cari Harga Wajar, Imbal Hasil r, &amp; Arus Kas C)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Harga Wajar ($PV$):</strong><br>
                                Sebuah aset memberi dividen tetap <strong>Rp2.000.000/tahun selamanya</strong>. Jika tingkat imbal hasil yang Anda harapkan adalah <strong>8% per tahun</strong>, berapa harga wajarnya?<br>
                                $PV = \\frac{2.000.000}{0{,}08} = \\mathbf{Rp25.000.000}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Imbal Hasil ($r$):</strong><br>
                                Anda membeli properti/aset seharga <strong>Rp200.000.000</strong> yang menghasilkan sewa bersih tetap <strong>Rp12.000.000/tahun selamanya</strong>. Berapa persen imbal hasil tahunannya?<br>
                                $r = \\frac{C}{PV} = \\frac{12.000.000}{200.000.000} = 0{,}06 = \\mathbf{6\\% \\text{ per tahun}}$
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Dana Tahunan ($C$):</strong><br>
                                Kampus punya dana abadi <strong>Rp500.000.000</strong> yang diinvestasikan dengan bunga tetap <strong>7% per tahun</strong>. Berapa beasiswa yang bisa dibagikan tiap tahun selamanya tanpa mengurangi pokok?<br>
                                $C = PV \\times r = 500.000.000 \\times 0{,}07 = \\mathbf{Rp35.000.000/\\text{tahun}}$
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Anda menginvestasikan Rp10.000.000 dengan bunga majemuk 10% per tahun selama 2 tahun (komponding tahunan). Berapa nilai akhirnya?',
                clue: 'Gunakan rumus $FV = PV \\times (1 + r)^t$ dengan $PV = 10.000.000$, $r = 0{,}10$, dan $t = 2$. Ingat: bunga tahun ke-2 dihitung dari Rp11.000.000, bukan Rp10.000.000.',
                options: ['Rp12.000.000', 'Rp12.100.000', 'Rp11.000.000', 'Rp12.200.000'],
                correctIndex: 1,
                explanation: 'FV = 10.000.000 × (1 + 0,10)² = 10.000.000 × 1,21 = Rp12.100.000. Ada ekstra Rp100.000 dari "bunga atas bunga" di tahun kedua.'
            },
            {
                question: 'Sebuah aset menjanjikan arus kas tetap Rp5.000.000 per tahun SELAMANYA (perpetuitas). Jika tingkat diskonto adalah 10% per tahun, berapa nilai wajarnya hari ini?',
                clue: 'Untuk pembayaran yang berlangsung selamanya, cukup bagi arus kas tahunan ($C$) dengan tingkat bunganya ($r$).',
                options: ['Rp50.000.000', 'Rp55.000.000', 'Rp500.000.000', 'Rp45.000.000'],
                correctIndex: 0,
                explanation: 'Rumus perpetuitas adalah PV = C / r = 5.000.000 / 0,10 = Rp50.000.000.'
            },
            {
                question: 'Manakah yang menghasilkan Future Value paling besar untuk modal, suku bunga r, dan waktu t yang sama?',
                clue: 'Semakin sering bunga dihitung ulang dalam setahun ($n$ makin besar), semakin cepat uangnya berbunga.',
                options: ['Bunga sederhana', 'Komponding tahunan (n=1)', 'Komponding bulanan (n=12)', 'Komponding kontinu (e^rt)'],
                correctIndex: 3,
                explanation: 'Semakin tinggi frekuensi komponding (n → ∞), semakin besar nilai akhirnya. Batas maksimumnya adalah komponding kontinu PV·e^(rt).'
            }
        ]
    },
    {
        id: 'stage-2-prob',
        stage: 2,
        tier: 'Dasar',
        tierColor: 'emerald',
        title: 'Fondasi Probabilitas & Distribusi',
        subtitle: 'Peluang bersyarat, Teorema Bayes, Ekspektasi, & Distribusi Normal/Log-Normal',
        duration: '30 Menit',
        labId: 'lab-prob',
        labTitle: 'Simulator Distribusi Normal vs Fat Tails',
        labDesc: 'Bandingkan kurva lonceng Normal dengan distribusi berekor tebal (Fat Tail) untuk melihat seberapa sering kejadian ekstrem pasar muncul.',
        summary: 'Keuangan penuh ketidakpastian. Di sini kita belajar mengukur peluang kejadian pasar, memperbarui keyakinan dengan Teorema Bayes, dan memodelkan distribusi harga aset.',
        sections: [
            {
                heading: '1. Variabel Acak, Nilai Harapan, & Volatilitas',
                body: `
                    <p>Harga saham besok tidak bisa dipastikan—nilainya bisa naik atau turun tergantung kondisi pasar. Dalam matematika, angka yang belum pasti seperti ini disebut <strong>variabel acak</strong> ($X$).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh sederhana Nilai Harapan &amp; Risiko (Volatilitas)</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan dua pilihan bisnis:</p>
                            <ul>
                                <li><strong>Bisnis A (Stabil):</strong> Untung pasti Rp5 juta. Rata-ratanya Rp5 juta, penyebarannya (risikonya) 0.</li>
                                <li><strong>Bisnis B (Bergejolak):</strong> Peluang 50% untung Rp15 juta, peluang 50% rugi -Rp5 juta. Rata-rata harapannya sama-sama Rp5 juta, tetapi naik-turunnya sangat lebar (risikonya tinggi)!</li>
                            </ul>
                            <p>Di keuangan, rata-rata hasil itu disebut <strong>Expected Value ($E[X]$)</strong>, sedangkan seberapa liar naik-turunnya diukur dengan <strong>Standar Deviasi / Volatilitas ($\\sigma$)</strong>.</p>
                        </div>
                    </details>
                    <ul>
                        <li><strong>Nilai Harapan (Expected Value):</strong> Rata-rata tertimbang dari semua skenario:
                            <div class="formula-box">$$E[X] = \\sum_{i} p_i x_i$$</div>
                        </li>
                        <li><strong>Varians &amp; Standar Deviasi (Volatilitas):</strong> Mengukur seberapa jauh hasil menyebar dari rata-ratanya:
                            <div class="formula-box">$$\\text{Var}(X) = \\sum_{i} p_i (x_i - \\mu)^2, \\qquad \\sigma = \\sqrt{\\text{Var}(X)}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Nilai Harapan (dibolak-balik: cari E[X] &amp; cari Peluang p)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Expected Return ($E[X]$):</strong><br>
                                Saham XYZ punya peluang <strong>70%</strong> naik <strong>+10%</strong> dan peluang <strong>30%</strong> turun <strong>-5%</strong>.<br>
                                $E[X] = (0{,}70 \\times 10\\%) + (0{,}30 \\times -5\\%) = 7\\% - 1{,}5\\% = \\mathbf{+5{,}5\\%}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Peluang ($p$) dari Target Return:</strong><br>
                                Sebuah investasi bisa untung <strong>+20%</strong> (peluang $p$) atau rugi <strong>-10%</strong> (peluang $1-p$). Agar rata-rata hasilnya impas ($E[X] = 0\\%$), berapa peluang menang minimal yang dibutuhkan?<br>
                                $0 = p(20\\%) + (1-p)(-10\\%) \\Rightarrow 30p = 10 \\Rightarrow p = \\frac{1}{3} \\approx \\mathbf{33{,}3\\%}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Peluang Bersyarat & Teorema Bayes',
                body: `
                    <p><strong>Peluang bersyarat</strong> $P(A|B)$ artinya peluang terjadinya A <em>setelah</em> kita tahu kejadian B sudah terjadi. <strong>Teorema Bayes</strong> adalah cara memperbarui keyakinan awal kita ketika ada bukti baru masuk.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Teorema Bayes di kehidupan nyata</summary>
                        <div class="spoiler-body">
                            <p>Misalnya, di hari biasa peluang seseorang membawa payung kecil saja (10%). Tapi begitu Anda melihat langit mendung gelap (bukti baru $B$), Anda langsung memperbarui perkiraan peluang hujan menjadi jauh lebih besar (misal 80%). Di perbankan, analis kredit memperbarui peluang nasabah gagal bayar begitu tahu laporan keuangannya memburuk.</p>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Teorema Bayes (bolak-balik kasus Kredit Macet)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Peluang Gagal Bayar setelah Ada Peringatan ($P(A|B)$):</strong><br>
                                Di sebuah bank, <strong>2%</strong> peminjam mengalami gagal bayar ($P(G)=0{,}02$). Sistem peringatan dini berbunyi pada <strong>90%</strong> kasus yang memang gagal bayar ($P(W|G)=0{,}90$), namun juga salah berbunyi pada <strong>10%</strong> peminjam sehat ($P(W|\\text{Sehat})=0{,}10$). Jika alarm berbunyi, berapa peluang peminjam benar-benar gagal bayar?<br>
                                $P(W) = (0{,}90 \\times 0{,}02) + (0{,}10 \\times 0{,}98) = 0{,}018 + 0{,}098 = 0{,}116$<br>
                                $P(G|W) = \\frac{0{,}90 \\times 0{,}02}{0{,}116} \\approx \\mathbf{15{,}5\\%}$ (naik dari 2% menjadi 15,5%!)
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Menghitung Total Alarm $P(W)$ dari Data Balik:</strong><br>
                                Jika diketahui probabilitas posterior $P(G|W) = 20\\%$, prior $P(G) = 4\\%$, dan akurasi alarm $P(W|G) = 80\\%$, seberapa sering alarm berbunyi secara keseluruhan ($P(W)$)?<br>
                                $P(W) = \\frac{P(W|G) \\cdot P(G)}{P(G|W)} = \\frac{0{,}80 \\times 0{,}04}{0{,}20} = \\mathbf{16\\%}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Distribusi Binomial, Normal, & Log-Normal',
                body: `
                    <p>Distribusi probabilitas adalah "peta" yang menunjukkan nilai mana yang sering muncul dan mana yang jarang muncul.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana 3 Distribusi Utama Keuangan</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Binomial (Lempar Koin):</strong> Cocok untuk memodelkan langkah diskrit—misalnya setiap hari harga hanya bisa Naik atau Turun.</li>
                                <li><strong>Normal (Kurva Lonceng):</strong> Kebanyakan hasil berkumpul di tengah (rata-rata), makin ekstrem makin jarang. Cocok untuk memodelkan <em>persentase perubahan harian (log-return)</em>.</li>
                                <li><strong>Log-Normal (Tidak Pernah Negatif):</strong> Harga saham paling mentok jatuh ke Rp0, tidak bisa minus. Karena itu harga saham dimodelkan dengan Log-Normal.</li>
                            </ul>
                        </div>
                    </details>
                    <ul>
                        <li><strong>Distribusi Normal $\\mathcal{N}(\\mu, \\sigma^2)$:</strong> Sekitar 68% data berada dalam jarak $\\pm 1\\sigma$ dari rata-rata $\\mu$, dan 95% dalam jarak $\\pm 2\\sigma$.</li>
                        <li><strong>Skor Z (Standardisasi):</strong> Mengukur berapa standar deviasi suatu kejadian dari rata-rata:
                            <div class="formula-box">$$Z = \\frac{X - \\mu}{\\sigma}$$</div>
                        </li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Skor Z (bolak-balik: cari Skor Z &amp; cari Nilai Return X)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Skor $Z$:</strong><br>
                                Rata-rata return tahunan portofolio $\\mu = 10\\%$ dengan volatilitas $\\sigma = 15\\%$. Tahun ini portofolio rugi $X = -20\\%$. Seberapa ekstrem kejadian ini?<br>
                                $Z = \\frac{-20\\% - 10\\%}{15\\%} = \\mathbf{-2{,}0}$ (artinya 2 standar deviasi di bawah rata-rata).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Batas Return ($X$) dari Skor $Z$:</strong><br>
                                Dengan $\\mu = 10\\%$ dan $\\sigma = 15\\%$, berapakah angka return yang berada di posisi $Z = +1{,}65$?<br>
                                $X = \\mu + Z \\cdot \\sigma = 10\\% + (1{,}65 \\times 15\\%) = \\mathbf{+34{,}75\\%}$
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Sebuah aset punya peluang 60% naik +10% dan peluang 40% turun -5%. Berapa Expected Return-nya?',
                clue: 'Kalikan masing-masing hasil dengan peluangnya: $(0{,}60 \\times 10\\%) + (0{,}40 \\times -5\\%)$, lalu jumlahkan.',
                options: ['+2,5%', '+4,0%', '+5,0%', '+6,0%'],
                correctIndex: 1,
                explanation: 'E[X] = (0,60 × 10%) + (0,40 × -5%) = 6% - 2% = +4,0%.'
            },
            {
                question: 'Mengapa harga saham dalam model klasik biasanya dimodelkan dengan distribusi Log-Normal, bukan Normal?',
                clue: 'Pikirkan batas bawah harga saham: bisakah harga saham bernilai negatif seperti -Rp5.000?',
                options: [
                    'Karena harga saham selalu simetris di sekitar nol',
                    'Karena harga saham tidak bisa bernilai negatif dan memiliki kemiringan kanan',
                    'Karena distribusi Normal tidak punya standar deviasi',
                    'Karena Log-Normal tidak memerlukan parameter volatilitas'
                ],
                correctIndex: 1,
                explanation: 'Distribusi Normal mengizinkan nilai negatif (-∞ sampai +∞), padahal harga saham terbatas di ≥ 0. Jika log-return berdistribusi Normal, maka harga sahamnya berdistribusi Log-Normal.'
            },
            {
                question: 'Kegunaan utama Teorema Bayes dalam manajemen risiko kredit adalah...',
                clue: 'Teorema Bayes menggabungkan keyakinan awal (prior) dengan bukti/berita terbaru yang baru saja muncul.',
                options: [
                    'Menghitung bunga majemuk tahunan',
                    'Memperbarui probabilitas gagal bayar setelah ada informasi/data baru',
                    'Menghapus risiko sistematis pasar',
                    'Mengubah distribusi diskrit menjadi kontinu'
                ],
                correctIndex: 1,
                explanation: 'Teorema Bayes menghitung probabilitas posterior P(A|B) dengan menggabungkan keyakinan awal (prior) dan bukti baru (likelihood).'
            }
        ]
    },
    {
        id: 'stage-3-stats',
        stage: 3,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Statistik Keuangan, Fat Tails, & CAPM',
        subtitle: 'Log-return, Skewness, Kurtosis, Korelasi, & Regresi Linear Beta',
        duration: '30 Menit',
        labId: 'lab-capm',
        labTitle: 'Simulator Regresi CAPM (Alpha & Beta)',
        labDesc: 'Ubah nilai Beta (sensitivitas pasar) dan tingkat noise untuk melihat bagaimana return saham bergerak terhadap return IHSG/pasar.',
        summary: 'Data keuangan memiliki sifat unik yang membedakannya dari data eksperimen biasa. Pelajari cara mengukur return yang tepat serta hubungan saham dengan pasar.',
        sections: [
            {
                heading: '1. Simple Return vs Log Return',
                body: `
                    <p>Untuk mengukur untung atau rugi dari perubahan harga $P_{t-1}$ ke $P_t$, ada dua cara:</p>
                    <div class="formula-box">
                        $$R_t = \\frac{P_t - P_{t-1}}{P_{t-1}}, \\qquad r_t = \\ln\\left(\\frac{P_t}{P_{t-1}}\\right) = \\ln(1 + R_t)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh sederhana kenapa Log Return disukai analis (plus hitung bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menghitung Return dari Harga ($P_{t-1} \\to P_t$):</strong><br>
                                Harga saham hari Senin Rp1.000, Selasa naik jadi Rp1.100 (+10%), lalu Rabu turun kembali ke Rp1.000 (-9,09%).<br>
                                • Simple Return: $+10\\%$ dan $-9{,}09\\%$ (tidak bisa langsung dijumlahkan: $+10\\% - 9{,}09\\% \\neq 0\\%$).<br>
                                • Log Return: $\\ln(1{,}1) = +9{,}53\\%$ dan $\\ln(1/1{,}1) = -9{,}53\\%$. Jika dijumlahkan: $+9{,}53\\% - 9{,}53\\% = \\mathbf{0\\%}$! Langsung cocok dengan harga akhir Rp1.000!
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Harga Akhir ($P_t$) dari Log Return:</strong><br>
                                Harga awal $P_0 = \\text{Rp2.000}$ dengan total log-return $r = 0{,}15$. Berapa harga akhirnya?<br>
                                $P_t = P_0 \\cdot e^{r} = 2.000 \\times e^{0{,}15} \\approx 2.000 \\times 1{,}1618 = \\mathbf{Rp2.324}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Skewness & Kurtosis (Realita Fat Tails)',
                body: `
                    <p>Kurva pasar keuangan nyata berbeda dari kurva lonceng Normal yang mulus:</p>
                    <details class="spoiler">
                        <summary>Klik untuk penjelasan mudah Skewness &amp; Fat Tails</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Skewness (Kemiringan Kurva):</strong> Bayangkan tangga naik perlahan, lalu lift jatuh cepat. Harga saham sering naik pelan-pelan tiap hari, tapi saat panik bisa anjlok drastis dalam sehari. Ini disebut <em>negative skewness</em>.</li>
                                <li><strong>Kurtosis &amp; Fat Tails (Ekor Tebal):</strong> Di kurva Normal, kejadian ekstrem (krisis pasar -10% sehari) harusnya cuma terjadi 100 tahun sekali. Di dunia nyata, krisis terjadi tiap beberapa tahun sekali. Artinya bagian "ekor" kurva pasar lebih tebal (<em>fat tails</em>, Kurtosis &gt; 3).</li>
                            </ul>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Kovarians, Korelasi, & Regresi CAPM',
                body: `
                    <p><strong>Korelasi</strong> ($\\rho$ antara $-1$ sampai $+1$) mengukur apakah dua saham kompak bergerak searah atau berlawanan. Sementara model <strong>CAPM</strong> membandingkan gerak satu saham terhadap pasar (misal IHSG):</p>
                    <div class="formula-box">
                        $$R_i - R_f = \\alpha + \\beta (R_m - R_f) + \\varepsilon$$
                    </div>
                    <p><strong>Beta ($\\beta$)</strong> mengukur kepekaan saham terhadap pasar, sedangkan <strong>Alpha ($\\alpha$)</strong> mengukur kelebihan performa manajer investasi di luar faktor pasar.</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal CAPM (dibolak-balik: cari Return Saham, Beta β, &amp; Alpha α)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Perkiraan Return Saham ($R_i$):</strong><br>
                                Suku bunga bebas risiko $R_f = 4\\%$, return pasar $R_m = 12\\%$, dan saham punya $\\beta = 1{,}5$ ($\\alpha = 0\\%$). Berapa return harapannya?<br>
                                $R_i = 4\\% + 1{,}5(12\\% - 4\\%) = 4\\% + 12\\% = \\mathbf{16\\%}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Beta ($\\beta$):</strong><br>
                                Jika excess return pasar $(R_m - R_f) = 10\\%$ dan excess return saham $(R_i - R_f) = 13\\%$ (dengan $\\alpha = 0\\%$), berapa $\\beta$-nya?<br>
                                $\\beta = \\frac{13\\%}{10\\%} = \\mathbf{1{,}3}$ (saham 30% lebih agresif dari pasar).
                            </div>
                            <div class="example-item">
                                <strong>3. Dibalik — Mencari Alpha ($\\alpha$):</strong><br>
                                Dengan $\\beta = 1{,}2$, pasar memberi excess return $10\\%$, sehingga menurut risiko pasar saham seharusnya memberi excess return $12\\%$. Ternyata reksa dana Anda menghasilkan excess return $15\\%$. Berapa Alpha-nya?<br>
                                $\\alpha = 15\\% - 12\\% = \\mathbf{+3\\%}$ (ada keahlian ekstra di atas pasar!).
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Mengapa analis kuantitatif lebih menyukai Log Return dibanding Simple Return untuk pemodelan multi-periode?',
                clue: 'Coba ingat kembali contoh saham Rp1.000 naik 10% lalu turun kembali ke Rp1.000: jenis return mana yang tinggal dijumlahkan langsung?',
                options: [
                    'Karena Log Return selalu bernilai positif',
                    'Karena Log Return bersifat aditif terhadap waktu (tinggal dijumlahkan)',
                    'Karena Log Return tidak dipengaruhi oleh harga awal',
                    'Karena Simple Return tidak bisa dihitung harian'
                ],
                correctIndex: 1,
                explanation: 'Log return dari t=0 ke t=2 adalah r1 + r2, sedangkan simple return harus dikalikan secara majemuk (1+R1)(1+R2)-1.'
            },
            {
                question: 'Apa arti dari fenomena "Fat Tails" (ekor tebal / Kurtosis > 3) pada distribusi return saham?',
                clue: 'Bagian "ekor" pada grafik distribusi mewakili kejadian-kejadian ekstrem (untung besar atau rugi/crash besar).',
                options: [
                    'Harga saham tidak pernah mengalami kerugian',
                    'Kejadian ekstrem (lonjakan atau kejatuhan tajam) lebih sering terjadi dibanding prediksi distribusi Normal',
                    'Volatilitas pasar selalu konstan setiap tahun',
                    'Rata-rata return selalu lebih besar dari nol'
                ],
                correctIndex: 1,
                explanation: 'Kurtosis > 3 menunjukkan ekor distribusi yang lebih gemuk, sehingga probabilitas crash atau lonjakan ekstrem lebih tinggi daripada kurva Normal.'
            },
            {
                question: 'Sebuah saham memiliki Beta (β) = 1,4 dan Alpha = 0%. Jika pasar naik 5% di atas suku bunga bebas risiko, berapa perkiraan excess return saham tersebut?',
                clue: 'Gunakan rumus $R_i - R_f = \\alpha + \\beta (R_m - R_f)$ dengan $\\alpha = 0$, $\\beta = 1{,}4$, dan $(R_m - R_f) = 5\\%$.',
                options: ['3,5%', '5,0%', '7,0%', '1,4%'],
                correctIndex: 2,
                explanation: 'Excess return = β × Excess return pasar = 1,4 × 5% = 7,0%.'
            }
        ]
    },
    {
        id: 'stage-4-portfolio',
        stage: 4,
        tier: 'Menengah',
        tierColor: 'sky',
        title: 'Teori Portofolio & Manajemen Risiko',
        subtitle: 'Diversifikasi Markowitz, Sharpe Ratio, VaR, & Expected Shortfall',
        duration: '35 Menit',
        labId: 'lab-portfolio',
        labTitle: 'Simulator Efficient Frontier (2 Aset)',
        labDesc: 'Atur bobot dua aset dan tingkat korelasinya (ρ) untuk melihat bagaimana diversifikasi menekan risiko portofolio.',
        summary: 'Jangan menaruh semua telur dalam satu keranjang. Pelajari matematika di balik diversifikasi optimal dan cara bank mengukur potensi kerugian maksimal (VaR).',
        sections: [
            {
                heading: '1. Matematika Diversifikasi (Markowitz)',
                body: `
                    <p>Pepatah "jangan menaruh semua telur dalam satu keranjang" punya bukti matematisnya. Jika dua aset digabung dalam portofolio dengan bobot $w_1$ dan $w_2$ ($w_1 + w_2 = 1$), varians risikonya adalah:</p>
                    <div class="formula-box">
                        $$\\sigma_p^2 = w_1^2 \\sigma_1^2 + w_2^2 \\sigma_2^2 + 2 w_1 w_2 \\rho_{12} \\sigma_1 \\sigma_2$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret cara Diversifikasi menekan risiko (bolak-balik korelasi $\\rho$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Risiko Portofolio ($\\sigma_p$) saat Korelasi $\\rho = 0$:</strong><br>
                                Anda membagi modal 50%-50% ($w_1=0{,}5, w_2=0{,}5$) ke Saham A ($\\sigma_1 = 20\\%$) dan Obligasi B ($\\sigma_2 = 10\\%$) yang tidak saling berkaitan ($\\rho = 0$).<br>
                                $\\sigma_p^2 = (0{,}5)^2(20)^2 + (0{,}5)^2(10)^2 + 0 = 100 + 25 = 125 \\Rightarrow \\sigma_p = \\sqrt{125} \\approx \\mathbf{11{,}18\\%}$ (lebih kecil dari rata-rata biasa $15\\%$!).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Apa jadinya jika Korelasi Negatif ($\\rho = -1$)?</strong><br>
                                Misalnya saat saham turun, emas justru naik ($\\rho = -1$). Jika kita pilih bobot $w_1 = \\frac{\\sigma_2}{\\sigma_1 + \\sigma_2} = \\frac{10}{30} = 33{,}3\\%$ dan $w_2 = 66{,}7\\%$, maka risiko portofolionya menjadi $\\sigma_p = \\mathbf{0\\%}$ (risiko saling meniadakan)!
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Mengukur Kualitas Return: Sharpe Ratio',
                body: `
                    <p>Untung besar saja belum tentu hebat kalau harus menanggung risiko jantung copot. <strong>Sharpe Ratio</strong> mengukur berapa banyak keuntungan ekstra yang Anda dapat untuk setiap 1% risiko yang ditanggung:</p>
                    <div class="formula-box">
                        $$\\text{Sharpe Ratio} = \\frac{E[R_p] - R_f}{\\sigma_p}$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Sharpe Ratio (bolak-balik: cari Sharpe Ratio &amp; cari Target Return)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Sharpe Ratio:</strong><br>
                                Portofolio menghasilkan $E[R_p] = 14\\%$, risiko $\\sigma_p = 10\\%$, dan bunga deposito bebas risiko $R_f = 4\\%$.<br>
                                $\\text{Sharpe} = \\frac{14\\% - 4\\%}{10\\%} = \\mathbf{1{,}0}$ (makin tinggi makin bagus).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Target Return ($E[R_p]$) untuk Sharpe Tertentu:</strong><br>
                                Seorang manajer investasi menargetkan Sharpe Ratio minimal $1{,}5$ dengan batas risiko $\\sigma_p = 8\\%$ dan $R_f = 4\\%$. Berapa return minimal yang harus ia capai?<br>
                                $E[R_p] = R_f + (\\text{Sharpe} \\times \\sigma_p) = 4\\% + (1{,}5 \\times 8\\%) = \\mathbf{16\\%}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Value at Risk (VaR) & Expected Shortfall (CVaR)',
                body: `
                    <p>Bank dan manajer risiko butuh angka konkret untuk menjawab: <em>"Seberapa besar potensi rugi kita kalau pasar lagi jelek?"</em></p>
                    <details class="spoiler">
                        <summary>Klik untuk penjelasan sederhana &amp; contoh konkret VaR vs CVaR</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>VaR (95%, 1 hari) = Rp100 juta:</strong> Artinya, dalam 95 dari 100 hari perdagangan normal, kerugian maksimal Anda tidak akan lewat Rp100 juta. Tapi ada 5 hari sial (5%) di mana kerugian bisa lebih dari Rp100 juta.</li>
                                <li><strong>Expected Shortfall (CVaR):</strong> Menjawab pertanyaan lanjutan: <em>"Kalau 5 hari sial itu benar-benar terjadi, rata-rata ruginya berapa?"</em> Misal Rp160 juta. Jadi CVaR selalu lebih besar atau sama dengan VaR karena melihat rata-rata di skenario terburuk.</li>
                            </ul>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Kapan efek diversifikasi risiko dalam portofolio dua aset bekerja paling kuat?',
                clue: 'Lihat suku terakhir rumus varians: $2 w_1 w_2 \\rho_{12} \\sigma_1 \\sigma_2$. Nilai $\\rho_{12}$ seperti apa yang membuat suku ini bertanda minus sehingga mengurangi total risiko?',
                options: [
                    'Saat korelasi antar aset ρ = +1',
                    'Saat korelasi antar aset ρ = 0',
                    'Saat korelasi antar aset negatif (misal ρ = -0,8 atau -1)',
                    'Saat bobot salah satu aset 100%'
                ],
                correctIndex: 2,
                explanation: 'Semakin kecil atau negatif korelasi ρ₁₂, suku 2w₁w₂ρ₁₂σ₁σ₂ akan mengurangi varians total portofolio secara signifikan.'
            },
            {
                question: 'Portofolio A memiliki return 12% dengan volatilitas 10%. Portofolio B memiliki return 16% dengan volatilitas 20%. Jika suku bunga bebas risiko Rf = 2%, mana yang punya Sharpe Ratio lebih tinggi?',
                clue: 'Hitung $(R_p - R_f) / \\sigma_p$ untuk masing-masing portofolio, lalu bandingkan hasilnya.',
                options: ['Portofolio A (1,0)', 'Portofolio B (0,7)', 'Keduanya sama', 'Tidak bisa dihitung'],
                correctIndex: 0,
                explanation: 'Sharpe A = (12% - 2%) / 10% = 1,0. Sharpe B = (16% - 2%) / 20% = 0,7. Portofolio A lebih efisien per unit risiko.'
            },
            {
                question: 'Kelemahan utama Value at Risk (VaR) yang diatasi oleh Expected Shortfall (CVaR) adalah...',
                clue: 'VaR hanya memberi tahu "batas aman 95%", tapi tidak memberi tahu seberapa parah kerugian jika batas 5% terburuk itu tembus.',
                options: [
                    'VaR terlalu sulit dihitung untuk portofolio saham',
                    'VaR tidak memberi tahu seberapa besar rata-rata kerugian jika batas VaR terlampaui (tail risk)',
                    'VaR hanya berlaku untuk obligasi pemerintah',
                    'CVaR selalu bernilai nol'
                ],
                correctIndex: 1,
                explanation: 'VaR hanya memberikan ambang batas (kuantil), bukan rata-rata kerugian di wilayah ekor (tail). CVaR menghitung rata-rata kerugian di luar batas VaR.'
            }
        ]
    },
    {
        id: 'stage-5-timeseries',
        stage: 5,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Deret Waktu Keuangan (Time Series)',
        subtitle: 'Random Walk, Stasioneritas, ARIMA, & Volatilitas GARCH',
        duration: '35 Menit',
        labId: 'lab-timeseries',
        labTitle: 'Simulator Random Walk vs Mean Reversion',
        labDesc: 'Bandingkan jalur harga acak murni (Random Walk) dengan proses yang selalu ditarik kembali ke rata-ratanya (Mean-Reverting).',
        summary: 'Data harga berurutan dari waktu ke waktu. Pelajari cara menguji apakah pasar dapat diprediksi, memodelkan tren, dan memprediksi klasterisasi volatilitas.',
        sections: [
            {
                heading: '1. Stasioneritas & Random Walk',
                body: `
                    <p>Data yang <strong>stasioner</strong> artinya rata-rata dan naik-turunnya stabil dari tahun ke tahun, tidak melambung terus tanpa batas. Harga saham mentah itu <em>tidak stasioner</em> (cenderung naik dalam jangka panjang), tapi <strong>persentase return hariannya</strong> bersifat stasioner.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Random Walk &amp; Stasioneritas</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan orang berjalan acak (<em>Random Walk</em>): tiap detik ia melangkah maju atau mundur secara acak. Posisinya makin lama makin jauh (tidak stasioner), tetapi <strong>ukuran langkahnya</strong> tiap detik tetap sama (stasioner).</p>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$P_t = P_{t-1} + \\varepsilon_t, \\quad \\varepsilon_t \\sim \\mathcal{N}(0, \\sigma^2)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Random Walk (bolak-balik: tebak Harga Besok &amp; cari Kejutan/Error $\\varepsilon_t$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menebak Harga Besok ($E[P_{t+1}|P_t]$):</strong><br>
                                Harga saham penutupan hari ini $P_t = \\text{Rp5.000}$. Karena kejutan acak besok $\\varepsilon_{t+1}$ rata-ratanya $0$, tebakan terbaik untuk harga besok adalah tetap $\\mathbf{Rp5.000}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mengukur Kejutan Pasar ($\\varepsilon_t$):</strong><br>
                                Harga kemarin $P_{t-1} = \\text{Rp5.000}$ dan hari ini tutup di $P_t = \\text{Rp5.150}$. Berapa besar kejutan acak hari ini?<br>
                                $\\varepsilon_t = P_t - P_{t-1} = 5.150 - 5.000 = \\mathbf{+Rp150}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Model AR, MA, & ARIMA',
                body: `
                    <p>Jika pasar tidak sepenuhnya acak, kita bisa memakai data masa lalu untuk memprediksi pergerakan pendek:</p>
                    <details class="spoiler">
                        <summary>Klik untuk penjelasan sederhana AR, MA, &amp; ARIMA</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>AR(1) — Autoregressive:</strong> "Cuaca hari ini mirip cuaca kemarin." Return hari ini dipengaruhi sebagian oleh return kemarin: $y_t = c + \\phi_1 y_{t-1} + \\varepsilon_t$.</li>
                                <li><strong>MA(1) — Moving Average:</strong> Harga hari ini masih terpengaruh sisa "kaget" dari berita kemarin.</li>
                                <li><strong>ARIMA(p,d,q):</strong> Paket lengkap yang menggabungkan AR, <em>differencing</em> ($d$, menstabilkan tren harga), dan MA.</li>
                            </ul>
                        </div>
                    </details>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal AR(1) (bolak-balik: prediksi $y_t$ &amp; cari Koefisien $\\phi_1$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Prediksi Return Hari Ini ($y_t$):</strong><br>
                                Diketahui model AR(1): $y_t = 0{,}2\\% + 0{,}5 y_{t-1}$ (dengan $\\varepsilon_t = 0$). Jika kemarin return $y_{t-1} = +4\\%$, berapa prediksi return hari ini?<br>
                                $y_t = 0{,}2\\% + 0{,}5(4\\%) = \\mathbf{+2{,}2\\%}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Koefisien $\\phi_1$:</strong><br>
                                Jika konstanta $c = 0$, kemarin $y_{t-1} = +5\\%$, dan ekspektasi hari ini $y_t = +1{,}5\\%$, berapa $\\phi_1$-nya?<br>
                                $\\phi_1 = \\frac{y_t}{y_{t-1}} = \\frac{1{,}5\\%}{5\\%} = \\mathbf{0{,}3}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Klasterisasi Volatilitas & GARCH(1,1)',
                body: `
                    <p>Di pasar nyata, hari yang panik biasanya diikuti hari panik lainnya, dan hari tenang diikuti hari tenang (<em>volatility clustering</em>). Model <strong>GARCH(1,1)</strong> memprediksi varians risiko besok:</p>
                    <div class="formula-box">
                        $$\\sigma_t^2 = \\omega + \\alpha \\varepsilon_{t-1}^2 + \\beta \\sigma_{t-1}^2$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal GARCH(1,1) (bolak-balik: prediksi Volatilitas &amp; rata-rata jangka panjang)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Prediksi Varians Besok ($\\sigma_t^2$):</strong><br>
                                Misal $\\omega = 0{,}00001$, $\\alpha = 0{,}10$, $\\beta = 0{,}85$. Kemarin volatilitas $\\sigma_{t-1} = 2\\%$ ($\\sigma_{t-1}^2 = 0{,}0004$) dan terjadi guncangan return $\\varepsilon_{t-1} = 5\\%$ ($\\varepsilon_{t-1}^2 = 0{,}0025$).<br>
                                $\\sigma_t^2 = 0{,}00001 + 0{,}10(0{,}0025) + 0{,}85(0{,}0004) = 0{,}0006 \\Rightarrow \\sigma_t = \\sqrt{0{,}0006} \\approx \\mathbf{2{,}45\\%}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Varians Jangka Panjang ($V_L$):</strong><br>
                                Di GARCH(1,1), varians normal jangka panjang adalah $V_L = \\frac{\\omega}{1 - \\alpha - \\beta}$. Dengan angka di atas: $V_L = \\frac{0{,}00001}{1 - 0{,}10 - 0{,}85} = 0{,}0002 \\Rightarrow \\sigma_{\\text{jangka panjang}} = \\mathbf{1{,}41\\%}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Mengapa analis deret waktu mengubah data harga saham menjadi return (atau differencing) sebelum memodelkan ARIMA?',
                clue: 'Model statistik membutuhkan data yang rata-ratanya tidak melambung terus-menerus tanpa batas (stasioner).',
                options: [
                    'Agar data menjadi stasioner (rata-rata dan varians lebih stabil)',
                    'Agar semua nilainya menjadi bilangan bulat',
                    'Agar korelasi menjadi +1',
                    'Untuk menghapus seluruh volatilitas'
                ],
                correctIndex: 0,
                explanation: 'Harga saham memiliki tren (tidak stasioner), yang bisa menyebabkan regresi palsu (spurious regression). Return atau differencing membuat deret menjadi stasioner.'
            },
            {
                question: 'Fenomena pasar di mana periode volatilitas tinggi cenderung berkelompok dengan periode volatilitas tinggi lainnya dimodelkan dengan...',
                clue: 'Model ini punya suku $\\alpha \\varepsilon_{t-1}^2$ dan $\\beta \\sigma_{t-1}^2$ untuk melacak gejolak varians.',
                options: ['Bunga Majemuk', 'GARCH', 'CAPM', 'Anuitas'],
                correctIndex: 1,
                explanation: 'Model ARCH/GARCH dirancang khusus untuk menangkap heteroskedastisitas bersyarat atau klasterisasi volatilitas.'
            },
            {
                question: 'Dalam model Random Walk P_t = P_{t-1} + ε_t, apa prediksi terbaik untuk harga besok (E[P_{t+1} | P_t])?',
                clue: 'Kejutan acak $\\varepsilon_{t+1}$ punya nilai harapan rata-rata $0$. Jadi $P_t + 0 = ?$',
                options: ['Selalu naik 10%', 'Sama dengan harga hari ini (P_t)', 'Nol', 'Rata-rata harga 10 tahun lalu'],
                correctIndex: 1,
                explanation: 'Karena E[ε_{t+1}] = 0, ekspektasi terbaik untuk harga besok adalah harga hari ini P_t.'
            }
        ]
    },
    {
        id: 'stage-6-derivatives',
        stage: 6,
        tier: 'Lanjutan',
        tierColor: 'amber',
        title: 'Matematika Derivatif & Opsi Diskrit',
        subtitle: 'Arbitrage-Free Pricing, Payoff Call/Put, & Binomial Tree',
        duration: '35 Menit',
        labId: 'lab-options',
        labTitle: 'Simulator Payoff Opsi (Call & Put)',
        labDesc: 'Pilih strategi opsi (Long Call, Long Put, Short Call, Straddle), atur Strike Price & Premi, lalu lihat kurva untung/rugi saat jatuh tempo.',
        summary: 'Memahami kontrak derivatif dan prinsip paling fundamental dalam penetapan harga aset: No-Arbitrage dan Risk-Neutral Probability.',
        sections: [
            {
                heading: '1. Call Option vs Put Option',
                body: `
                    <p><strong>Opsi</strong> itu seperti <em>voucher booking</em>: Anda membayar biaya kecil (<strong>premi</strong>) untuk mendapatkan <strong>hak (bukan kewajiban)</strong> membeli atau menjual aset di harga patokan $K$ (<em>Strike Price</em>) pada tanggal jatuh tempo $T$.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Call vs Put Option</summary>
                        <div class="spoiler-body">
                            <ul>
                                <li><strong>Call Option (Hak Beli):</strong> Anda booking rumah seharga $K = \\text{Rp500 juta}$ dengan uang muka (premi) Rp10 juta. Jika harga pasar naik jadi Rp650 juta, Anda pakai hak beli Rp500 juta dan untung! Kalau harga malah turun jadi Rp400 juta, Anda tinggal batalkan haknya (rugi maksimal hanya uang muka Rp10 juta).</li>
                                <li><strong>Put Option (Hak Jual):</strong> Seperti asuransi mobil. Anda punya hak menjual aset di harga $K$ meski harga pasarnya anjlok.</li>
                            </ul>
                        </div>
                    </details>
                    <ul>
                        <li><strong>Payoff Call:</strong> $\\max(S_T - K, 0)$ &nbsp;|&nbsp; <strong>Payoff Put:</strong> $\\max(K - S_T, 0)$</li>
                        <li><strong>Profit Bersih:</strong> $\\text{Payoff} - \\text{Premi Opsi}$</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Payoff &amp; Profit Opsi (bolak-balik: cari Profit &amp; cari Harga Saham $S_T$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Profit Bersih Call Option:</strong><br>
                                Strike $K = 100$, Premi $= 6$. Saat jatuh tempo harga saham $S_T = 115$.<br>
                                Payoff $= \\max(115 - 100, 0) = 15$. Profit bersih $= 15 - 6 = \\mathbf{+9}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Harga Saham ($S_T$) dari Target Profit Put Option:</strong><br>
                                Anda beli Put Option dengan $K = 100$ dan Premi $= 5$. Pada harga saham $S_T$ berapakah Anda mencetak Profit bersih $+15$?<br>
                                $\\text{Payoff} = \\text{Profit} + \\text{Premi} = 15 + 5 = 20$. Karena $K - S_T = 20$, maka $S_T = 100 - 20 = \\mathbf{80}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Prinsip No-Arbitrage & Put-Call Parity',
                body: `
                    <p><strong>No-Arbitrage</strong> artinya "tidak ada makan siang gratis": dua kombinasi investasi yang selalu menghasilkan uang sama persis di masa depan harus memiliki harga yang sama hari ini. Dari sini lahir rumus <strong>Put-Call Parity</strong>:</p>
                    <div class="formula-box">
                        $$C + K e^{-rT} = P + S_0$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Put-Call Parity (bolak-balik: cari Harga Put $P$ &amp; cari Harga Call $C$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Harga Put ($P$) dari Call ($C$):</strong><br>
                                Diketahui $S_0 = 100$, $K e^{-rT} = 95$, dan harga Call $C = 12$. Berapa harga wajar Put ($P$)?<br>
                                $P = C + K e^{-rT} - S_0 = 12 + 95 - 100 = \\mathbf{7}$
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Mencari Harga Call ($C$) dari Put ($P$):</strong><br>
                                Jika $S_0 = 50$, $K e^{-rT} = 48$, dan harga Put $P = 3$, berapa harga Call ($C$)?<br>
                                $C = P + S_0 - K e^{-rT} = 3 + 50 - 48 = \\mathbf{5}$
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Binomial Option Pricing Model',
                body: `
                    <p>Jika dalam 1 langkah waktu harga saham $S_0$ hanya bisa naik menjadi $S_0 u$ atau turun menjadi $S_0 d$, kita hitung <strong>Probabilitas Netral-Risiko ($q$)</strong>:</p>
                    <div class="formula-box">
                        $$q = \\frac{e^{r \\Delta t} - d}{u - d}, \\qquad V_0 = e^{-r \\Delta t} \\left[ q V_u + (1 - q) V_d \\right]$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Binomial Tree (hitung $q$ &amp; harga opsi $V_0$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Contoh 1-Langkah:</strong><br>
                                Saham $S_0 = 100$ bisa naik $20\\%$ ($u=1{,}2 \\to 120$) atau turun $10\\%$ ($d=0{,}9 \\to 90$). Anggap $e^{r\\Delta t} = 1{,}05$. Untuk Call dengan Strike $K = 100$, maka $V_u = 20$ dan $V_d = 0$.<br>
                                $q = \\frac{1{,}05 - 0{,}9}{1{,}2 - 0{,}9} = \\frac{0{,}15}{0{,}30} = \\mathbf{0{,}5}$<br>
                                $V_0 = \\frac{1}{1{,}05} [0{,}5(20) + 0{,}5(0)] = \\frac{10}{1{,}05} \\approx \\mathbf{9{,}52}$
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Anda membeli Call Option dengan Strike Price K = 100 dan membayar premi 5. Saat jatuh tempo, harga saham S_T = 112. Berapa Profit bersih Anda?',
                clue: 'Hitung Payoff dulu dengan $\\max(S_T - K, 0)$, lalu kurangi dengan premi yang sudah dibayar.',
                options: ['+12', '+7', '+5', '-5'],
                correctIndex: 1,
                explanation: 'Payoff Call = max(112 - 100, 0) = 12. Profit bersih = Payoff - Premi = 12 - 5 = +7.'
            },
            {
                question: 'Mengapa probabilitas asli (real-world probability) kenaikan saham tidak digunakan dalam rumus harga opsi Binomial?',
                clue: 'Harga opsi bisa ditiru persis dengan menggabungkan saham dan obligasi, sehingga peluang subjektif pasar tidak memengaruhi harganya.',
                options: [
                    'Karena harga opsi ditentukan melalui argumen replikasi & bebas arbitrase (risk-neutral pricing)',
                    'Karena probabilitas asli selalu 50%',
                    'Karena opsi tidak bergantung pada harga saham',
                    'Karena suku bunga bebas risiko selalu nol'
                ],
                correctIndex: 0,
                explanation: 'Opsi dapat direplikasi secara persis oleh kombinasi saham dan obligasi, sehingga harganya dikunci oleh prinsip No-Arbitrage menggunakan probabilitas netral-risiko q.'
            },
            {
                question: 'Jika S_T = 80 untuk sebuah Put Option dengan Strike Price K = 100, berapakah nilai Payoff-nya (sebelum dikurangi premi)?',
                clue: 'Put Option adalah hak JUAL di harga $K = 100$ saat harga pasar $S_T = 80$. Gunakan $\\max(K - S_T, 0)$.',
                options: ['0', '20', '80', '-20'],
                correctIndex: 1,
                explanation: 'Payoff Put = max(K - S_T, 0) = max(100 - 80, 0) = 20.'
            }
        ]
    },
    {
        id: 'stage-7-stochastic',
        stage: 7,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Kalkulus Stokastik & Black-Scholes',
        subtitle: 'Gerak Brown, Lemma Itô, Persamaan Black-Scholes, & The Greeks',
        duration: '40 Menit',
        labId: 'lab-blackscholes',
        labTitle: 'Kalkulator Black-Scholes & Simulator GBM',
        labDesc: 'Hitung harga wajar opsi Call/Put beserta Delta & Gamma, serta simulasikan jalur Gerak Brown Geometris (GBM).',
        summary: 'Puncak matematika keuangan klasik: bagaimana kalkulus untuk fungsi acak (Itô Calculus) melahirkan rumus peraih Nobel Black-Scholes-Merton.',
        sections: [
            {
                heading: '1. Gerak Brown (Wiener Process) & GBM',
                body: `
                    <p>Di dunia nyata, harga saham bergerak detik demi detik tanpa henti. Untuk memodelkannya secara kontinu, kita memakai <strong>Gerak Brown</strong> ($W_t$) yang digabungkan menjadi model <strong>Geometric Brownian Motion (GBM)</strong>:</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Gerak Brown (Drift vs Diffusion)</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan perahu kertas di sungai yang mengalir ke timur. Arus sungai mendorong perahu maju perlahan (itu <strong>Drift / $\\mu$</strong>), sementara riak ombak acak menggoyang perahu ke kiri-kanan setiap detik (itu <strong>Diffusion / $\\sigma dW_t$</strong>).</p>
                        </div>
                    </details>
                    <div class="formula-box">
                        $$dS_t = \\mu S_t \\, dt + \\sigma S_t \\, dW_t$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh hitung cepat perubahan harga GBM</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>Contoh 1 — Menghitung Perubahan Harga ($dS_t$):</strong><br>
                                Harga saham $S = 1.000$, tren $\\mu = 10\\%/\\text{tahun}$, volatilitas $\\sigma = 20\\%/\\text{tahun}$. Dalam rentang $dt = 0{,}01$ tahun, misal terjadi guncangan acak $dW_t = +0{,}1$.<br>
                                $dS_t = (0{,}10)(1.000)(0{,}01) + (0{,}20)(1.000)(0{,}1) = 1 + 20 = \\mathbf{+21}$ (harga naik jadi $1.021$).
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Lemma Itô (Aturan Rantai Dunia Acak)',
                body: `
                    <p>Di kalkulus biasa, perubahan kuadrat $(dt)^2$ dianggap nol karena sangat kecil. Namun gerak acak $W_t$ sangat kasar dan bergerigi, sehingga berlaku aturan khusus: <strong>$(dW_t)^2 = dt$</strong>. Inilah yang membuat munculnya suku turunan kedua di <strong>Lemma Itô</strong>:</p>
                    <div class="formula-box">
                        $$df = \\left(\\frac{\\partial f}{\\partial t} + \\mu S \\frac{\\partial f}{\\partial S} + \\frac{1}{2}\\sigma^2 S^2 \\frac{\\partial^2 f}{\\partial S^2}\\right)dt + \\sigma S \\frac{\\partial f}{\\partial S}dW_t$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh konkret Lemma Itô pada fungsi $f(S) = \\ln(S)$</summary>
                        <div class="spoiler-body">
                            <p>Mengapa return jangka panjang $\\ln(S_T/S_0)$ sedikit lebih kecil daripada $\\mu T$? Karena turunan kedua $\\ln(S)$ adalah $-1/S^2$. Saat dimasukkan ke Lemma Itô, muncul pengurang $-\\frac{1}{2}\\sigma^2$: semakin liar volatilitas ($\\sigma$), semakin tergerus pertumbuhan majemuknya (<em>volatility drag</em>)!</p>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Rumus Black-Scholes-Merton & The Greeks',
                body: `
                    <p>Dengan melakukan <em>delta-hedging</em> terus-menerus untuk menghapus risiko acak, lahirlah rumus peraih Nobel untuk harga opsi Call Eropa:</p>
                    <div class="formula-box">
                        $$C = S_0 N(d_1) - K e^{-rT} N(d_2)$$
                    </div>
                    <p>Sensitivitas harga opsi terhadap perubahan pasar disebut <strong>The Greeks</strong>:</p>
                    <ul>
                        <li><strong>Delta ($\\Delta$):</strong> Kenaikan harga opsi jika saham naik Rp1.</li>
                        <li><strong>Gamma ($\\Gamma$):</strong> Kecepatan berubahnya Delta.</li>
                        <li><strong>Vega ($\\mathcal{V}$):</strong> Kepekaan opsi terhadap perubahan volatilitas.</li>
                        <li><strong>Theta ($\\Theta$):</strong> Berkurangnya nilai opsi seiring berjalannya waktu (<em>time decay</em>).</li>
                    </ul>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Delta-Hedging (bolak-balik: hitung Perubahan Opsi &amp; jumlah Saham Hedge)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menaksir Perubahan Harga Opsi dari Delta:</strong><br>
                                Jika $\\Delta = 0{,}60$ dan harga saham naik $\\Delta S = +Rp500$, maka harga opsi Call naik sekitar $0{,}60 \\times 500 = \\mathbf{+Rp300}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Menghitung Jumlah Saham untuk Hedging:</strong><br>
                                Anda menjual <strong>1.000 kontrak Call</strong> yang memiliki $\\Delta = 0{,}60$. Berapa lembar saham yang harus Anda beli untuk menetralkan risiko (<em>Delta-Neutral</em>)?<br>
                                $\\text{Saham} = 1.000 \\times 0{,}60 = \\mathbf{600 \\text{ lembar saham}}$.
                            </div>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam Kalkulus Stokastik (Itô), mengapa suku turunan kedua (1/2 σ² S² ∂²f/∂S²) muncul pada Lemma Itô?',
                clue: 'Ingat sifat unik Gerak Brown: variasi kuadratik $(dW_t)^2$ tidak menjadi nol, melainkan setara dengan $dt$.',
                options: [
                    'Karena (dW_t)² bernilai dt, tidak menghilang seperti (dt)²',
                    'Karena suku bunga selalu kuadratik',
                    'Karena harga saham selalu linear',
                    'Karena volatilitas bernilai nol'
                ],
                correctIndex: 0,
                explanation: 'Gerak Brown sangat "bergerigi" sehingga variasi kuadratik (dW_t)² = dt (orde 1 terhadap waktu), memaksa kita mempertahankan suku orde kedua dalam deret Taylor.'
            },
            {
                question: 'Jika sebuah opsi Call memiliki Delta = 0,60, apa artinya secara praktis?',
                clue: 'Delta adalah rasio perubahan harga opsi dibanding perubahan harga saham induknya ($\\partial C / \\partial S$).',
                options: [
                    'Jika harga saham naik Rp100, harga opsi diperkirakan naik sekitar Rp60',
                    'Opsi akan kedaluwarsa dalam 60 hari',
                    'Volatilitas tersirat adalah 60%',
                    'Peluang rugi adalah 60%'
                ],
                correctIndex: 0,
                explanation: 'Delta mengukur laju perubahan harga opsi terhadap perubahan kecil harga aset induknya (∂C / ∂S).'
            },
            {
                question: 'Greek manakah yang mengukur peluruhan nilai opsi akibat berlalunya waktu menuju jatuh tempo?',
                clue: 'Huruf Yunani yang berawalan "T" (seperti Time / Waktu).',
                options: ['Delta', 'Gamma', 'Theta', 'Vega'],
                correctIndex: 2,
                explanation: 'Theta (Θ) mengukur sensitivitas harga opsi terhadap waktu (time decay).'
            }
        ]
    },
    {
        id: 'stage-8-montecarlo',
        stage: 8,
        tier: 'Expert',
        tierColor: 'rose',
        title: 'Monte Carlo, Numerik, & Quant Modern',
        subtitle: 'Simulasi Monte Carlo, Kelly Criterion, & Risiko Overfitting',
        duration: '35 Menit',
        labId: 'lab-montecarlo',
        labTitle: 'Simulator Monte Carlo Harga Saham & Kelly Criterion',
        labDesc: 'Jalankan ratusan simulasi jalur harga acak sekaligus untuk menaksir harga opsi & distribusi akhir, plus kalkulator ukuran posisi Kelly.',
        summary: 'Ketika rumus analitik tertutup tidak tersedia (seperti opsi eksotik), quant beralih ke simulasi komputer, manajemen modal optimal (Kelly), dan validasi statistik ketat.',
        sections: [
            {
                heading: '1. Simulasi Monte Carlo di Keuangan',
                body: `
                    <p>Ketika kontrak keuangan terlalu rumit untuk dihitung pakai satu rumus pasti, komputer menyimulasikan ribuan hingga jutaan kemungkinan masa depan secara acak, menghitung hasilnya di tiap skenario, lalu merata-ratakannya:</p>
                    <div class="formula-box">
                        $$\\hat{V}_0 = e^{-rT} \\left( \\frac{1}{M} \\sum_{i=1}^{M} \\text{Payoff}^{(i)} \\right)$$
                    </div>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Monte Carlo &amp; Hukum Galat $1/\\sqrt{M}$ (bolak-balik)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Menaksir Harga Opsi dari 4 Jalur Simulasi:</strong><br>
                                Misal dari 4 jalur acak didapat payoff: $0, 5, 15, 20$. Rata-ratanya $= \\frac{0+5+15+20}{4} = 10$. Jika faktor diskonto $e^{-rT} = 0{,}95$, maka taksiran harga opsi $\\hat{V}_0 = 0{,}95 \\times 10 = \\mathbf{9{,}5}$.
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Berapa Simulasi ($M$) untuk Memperkecil Galat?</strong><br>
                                Galat simulasi menyusut sebanding dengan $1/\\sqrt{M}$. Jika ingin galat menjadi <strong>10× lebih kecil</strong>, maka $\\sqrt{M}$ harus naik $10\\times$, artinya jumlah simulasi $M$ harus dinaikkan $10^2 = \\mathbf{100\\times \\text{ lebih banyak}}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '2. Kelly Criterion (Ukuran Posisi Optimal)',
                body: `
                    <p>Jika Anda punya strategi yang peluang menangnya lebih besar dari kalah, berapa persen modal yang sebaiknya dipasang di setiap transaksi agar kekayaan tumbuh paling cepat tanpa bangkrut? Jawabannya adalah <strong>Kelly Criterion</strong>:</p>
                    <div class="formula-box">
                        $$f^* = \\frac{p \\cdot b - (1 - p)}{b}$$
                    </div>
                    <p>Di mana $p$ = peluang menang, dan $b$ = rasio untung terhadap rugi (misal untung Rp2 juta vs rugi Rp1 juta $\\Rightarrow b = 2$).</p>
                    <details class="spoiler">
                        <summary>Klik untuk contoh soal Kelly Criterion (bolak-balik: cari Porsi Modal $f^*$ &amp; cari Peluang Menang $p$)</summary>
                        <div class="spoiler-body">
                            <div class="example-item">
                                <strong>1. Mencari Ukuran Posisi Optimal ($f^*$):</strong><br>
                                Peluang menang $p = 60\\% = 0{,}6$, rasio untung/rugi $b = 1$ (untung 1:1).<br>
                                $f^* = \\frac{0{,}6(1) - 0{,}4}{1} = 0{,}20 = \\mathbf{20\\%}$ dari total modal. (Praktisi sering memakai <em>Half-Kelly</em> = <strong>10%</strong> agar lebih aman).
                            </div>
                            <div class="example-item">
                                <strong>2. Dibalik — Peluang Menang Minimal ($p$) agar Boleh Masuk ($f^* > 0$):</strong><br>
                                Jika rasio untung/rugi $b = 2$ (untung 2× lebih besar dari rugi), berapa peluang menang minimal agar $f^* > 0$?<br>
                                $p \\cdot b - (1-p) > 0 \\Rightarrow 2p - 1 + p > 0 \\Rightarrow 3p > 1 \\Rightarrow p > \\mathbf{33{,}3\\%}$.
                            </div>
                        </div>
                    </details>
                `
            },
            {
                heading: '3. Bahaya Backtest Overfitting',
                body: `
                    <p><strong>Overfitting</strong> adalah jebakan klasik: strategi terlihat sangat menguntungkan di data masa lalu karena terlalu dicocok-cocokkan dengan kebetulan historis (<em>noise</em>), lalu rugi saat dijalankan dengan uang asli.</p>
                    <details class="spoiler">
                        <summary>Klik untuk analogi sederhana Overfitting &amp; cara menghindarinya</summary>
                        <div class="spoiler-body">
                            <p>Bayangkan siswa yang menghafal kunci jawaban soal tahun lalu tanpa memahami konsepnya. Saat ujian asli dengan soal baru (<em>Out-of-Sample</em>), nilainya jeblok. Karena itu, selalu uji strategi di data baru yang belum pernah disentuh saat penyetelan parameter.</p>
                        </div>
                    </details>
                `
            }
        ],
        quiz: [
            {
                question: 'Dalam simulasi Monte Carlo, jika Anda ingin mengurangi galat (standard error) estimasi menjadi setengahnya (1/2), berapa kali lipat jumlah simulasi (M) yang dibutuhkan?',
                clue: 'Galat berbanding terbalik dengan $\\sqrt{M}$. Agar $\\sqrt{M}$ menjadi 2 kali lipat, $M$ harus dikuadratkan ($2^2$).',
                options: ['2 kali lipat', '4 kali lipat', '8 kali lipat', '10 kali lipat'],
                correctIndex: 1,
                explanation: 'Galat Monte Carlo sebanding dengan 1/√M. Untuk membuat galat menjadi 1/2, √M harus menjadi 2×, sehingga M harus dinaikkan 2² = 4 kali lipat.'
            },
            {
                question: 'Mengapa banyak trader profesional menggunakan "Half-Kelly" dibanding "Full-Kelly"?',
                clue: 'Full-Kelly memang paling cepat menumbuhkan modal secara teori, tapi naik-turunnya (drawdown) sangat ekstrem.',
                options: [
                    'Untuk mengurangi volatilitas dan risiko drawdown secara drastis dengan pengorbanan return ekspektasian yang relatif kecil',
                    'Karena Full-Kelly selalu menghasilkan kerugian',
                    'Karena Half-Kelly tidak membutuhkan probabilitas menang',
                    'Agar biaya transaksi menjadi nol'
                ],
                correctIndex: 0,
                explanation: 'Half-Kelly memangkas varians/risiko drawdown hingga sekitar 75% sementara masih mempertahankan 75% dari laju pertumbuhan logaritmik optimal.'
            },
            {
                question: 'Cara terbaik mendeteksi apakah strategi trading kuantitatif mengalami overfitting adalah...',
                clue: 'Seperti menguji siswa: berikan soal ujian baru yang belum pernah dilihat saat belajar.',
                options: [
                    'Menambah lebih banyak indikator teknikal ke data historis',
                    'Mengujinya pada data Out-of-Sample yang belum pernah dilihat saat optimasi parameter',
                    'Mengulang simulasi pada data yang sama persis',
                    'Menghapus biaya transaksi dari backtest'
                ],
                correctIndex: 1,
                explanation: 'Pengujian Out-of-Sample (atau Walk-Forward) memverifikasi apakah pola yang ditemukan benar-benar persisten atau hanya kebetulan (noise) di data historis.'
            }
        ]
    }
];
