export const SYLLABUS = [
    {
        id: 'mm-1-dim',
        tier: 'Tahap 1 • Fondasi Model',
        title: '1. Analisis Dimensi & Teorema Pi Buckingham',
        subtitle: 'Menyederhanakan model fisika, teknik, & ekonomi melalui satuan tak berdimensi',
        xpReward: 100,
        labId: 'lab-mm-dim',
        contentHtml: `
            <p>Langkah paling awal dalam pemodelan matematika adalah memastikan setiap suku dalam persamaan memiliki dimensi yang konsisten (<em>dimensional homogeneity</em>) dan mereduksi jumlah variabel menggunakan grup tak berdimensi.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Apa itu Analisis Dimensi?</summary>
                <div class="spoiler-body">
                    <p>Bayangkan Anda menjumlahkan 3 apel + 2 meter. Tidak masuk akal, bukan? <strong>Analisis dimensi</strong> adalah aturan "kebersihan satuan": sisi kiri dan kanan tanda sama dengan ($=$) harus punya satuan dasar yang sama (Massa $[M]$, Panjang $[L]$, Waktu $[T]$).</p>
                    <p>Dengan <strong>Teorema $\Pi$ Buckingham</strong>, jika suatu sistem bergantung pada $n$ variabel fisik yang melibatkan $k$ dimensi dasar, sistem tersebut dapat diringkas menjadi hanya $p = n - k$ angka tak berdimensi ($\Pi_1, \Pi_2, \dots$).</p>
                </div>
            </details>

            <h4>1.1 Matriks Dimensi & Teorema $\Pi$ Buckingham</h4>
            <p>Untuk bandul sederhana dengan periode $\tau$, panjang tali $L$, massa $m$, dan percepatan gravitasi $g$: terdapat $n = 4$ variabel dan $k = 3$ dimensi dasar ($M, L, T$), sehingga ada $p = 4 - 3 = 1$ grup tak berdimensi, yakni:</p>
            $$\Pi_1 = \tau \sqrt{\frac{g}{L}} = \text{konstan} \implies \tau = C \sqrt{\frac{L}{g}}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Periode Bandul & Penskalaan</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Periode):</strong> Diketahui konstanta tak berdimensi bandul $C = 2\pi \approx 6{,}283$, panjang tali $L = 1{,}6\text{ m}$, dan $g = 10\text{ m/s}^2$. Hitung periode $\tau$.</p>
                    <p><strong>Penyelesaian:</strong> $\tau = 2\pi \sqrt{1{,}6 / 10} = 2\pi \sqrt{0{,}16} = 2\pi(0{,}4) \approx 2{,}513\text{ detik}$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Panjang Tali $L$):</strong> Jika diinginkan periode ayunan tepat $\tau = \pi\text{ detik}$ pada $g = 9{,}8\text{ m/s}^2$, berapa panjang tali $L$ yang diperlukan?</p>
                    <p><strong>Penyelesaian:</strong> Balikkan rumus: $\sqrt{L/g} = \tau / (2\pi) = 0{,}5 \implies L = g \cdot (0{,}5)^2 = 9{,}8 \times 0{,}25 = 2{,}45\text{ m}$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Sebuah model aliran fluida melibatkan $n = 5$ variabel fisik yang dibangun dari $k = 3$ dimensi dasar ($M, L, T$). Menurut Teorema Pi Buckingham, berapa banyak bilangan tak berdimensi independen yang terbentuk?',
                options: ['2 bilangan tak berdimensi', '3 bilangan tak berdimensi', '5 bilangan tak berdimensi', '8 bilangan tak berdimensi'],
                answer: 0,
                clue: 'Gunakan rumus $p = n - k$, dengan $n = 5$ dan $k = 3$.',
                explanation: 'Jumlah grup tak berdimensi adalah $p = n - k = 5 - 3 = 2$.'
            },
            {
                question: 'Jika panjang tali bandul diperbesar menjadi 4 kali lipat ($L_{\\text{baru}} = 4L$), maka periode ayunan $\\tau = 2\\pi\\sqrt{L/g}$ menjadi...',
                options: ['2 kali lipat', '4 kali lipat', '1/2 kali lipat', 'Tetap sama'],
                answer: 0,
                clue: 'Periode sebanding dengan akar kuadrat panjang tali: $\\tau \\propto \\sqrt{L}$.',
                explanation: 'Karena $\\sqrt{4L} = 2\\sqrt{L}$, maka periode menjadi 2 kali lebih lama.'
            },
            {
                question: 'Dimensi dari gaya ($F = m \\cdot a$) dalam basis $[M], [L], [T]$ adalah...',
                options: ['$[M][L][T]^{-2}$', '$[M][L]^2[T]^{-2}$', '$[M][L]^{-1}[T]^{-2}$', '$[M][L][T]^{-1}$'],
                answer: 0,
                clue: 'Massa berdimensi $[M]$ dan percepatan adalah panjang per waktu kuadrat $[L][T]^{-2}$.',
                explanation: 'Gaya $= \\text{massa} \\times \\text{percepatan} = [M] \\cdot [L][T]^{-2}$.'
            }
        ]
    },
    {
        id: 'mm-2-pop',
        tier: 'Tahap 2 • Dinamika Sistem',
        title: '2. Model Pertumbuhan Populasi & Ekologi',
        subtitle: 'Model Malthus, Logistik Verhulst, titik kesetimbangan, & Lotka-Volterra',
        xpReward: 120,
        labId: 'lab-mm-pop',
        contentHtml: `
            <p>Bagaimana memodelkan jumlah bakteri di cawan petri, ikan di kolam, atau pengguna aplikasi baru? Kita mulai dari pertumbuhan bebas (Malthus) hingga pertumbuhan terbatas kapasitas lingkungan (Logistik).</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Daya Dukung (Carrying Capacity $K$)</summary>
                <div class="spoiler-body">
                    <p>Jika sebuah danau hanya cukup memberi makan maksimal $K = 1000$ ikan, populasi ikan tidak bisa tumbuh tanpa batas selamanya. Saat jumlah ikan masih sedikit, pertumbuhannya cepat; saat mendekati $1000$, persaingan makanan membuat laju pertumbuhan melambat hingga nol.</p>
                </div>
            </details>

            <h4>2.1 Persamaan Logistik & Interaksi Mangsa-Pemangsa</h4>
            <p>Model Logistik menyatakan laju pertumbuhan populasi $P(t)$ sebagai:</p>
            $$\frac{dP}{dt} = r P \left(1 - \frac{P}{K}\right), \quad P(t) = \frac{K}{1 + \left(\frac{K - P_0}{P_0}\right)e^{-rt}}$$
            <p>Untuk dua spesies berinteraksi (mangsa $x$ dan pemangsa $y$), digunakan sistem <strong>Lotka-Volterra</strong>:</p>
            $$\frac{dx}{dt} = \alpha x - \beta x y, \qquad \frac{dy}{dt} = \delta x y - \gamma y$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Titik Puncak Laju Pertumbuhan & Kapasitas $K$</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Laju Pertumbuhan Maksimum):</strong> Populasi ikan memiliki $r = 0{,}4\text{/bulan}$ dan $K = 1000\text{ ekor}$. Pada populasi berapa laju pertambahan ikan paling cepat, dan berapa nilainya?</p>
                    <p><strong>Penyelesaian:</strong> Laju $dP/dt$ maksimum terjadi saat $P = K/2 = 500\text{ ekor}$. Nilainya: $0{,}4(500)(1 - 500/1000) = 200 \times 0{,}5 = 100\text{ ekor/bulan}$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Daya Dukung $K$):</strong> Diketahui $r = 0{,}5$ dan pada saat $P = 200$, laju pertumbuhan tercatat $dP/dt = 80$. Tentukan daya dukung $K$.</p>
                    <p><strong>Penyelesaian:</strong> $80 = 0{,}5(200)(1 - 200/K) \implies 80 = 100(1 - 200/K) \implies 0{,}8 = 1 - 200/K \implies 200/K = 0{,}2 \implies K = 1000$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Pada model logistik $\\frac{dP}{dt} = rP(1 - P/K)$, nilai populasi $P$ yang menghasilkan laju pertumbuhan sesaat paling besar adalah...',
                options: ['$P = K/2$', '$P = K$', '$P = 0$', '$P = 2K$'],
                answer: 0,
                clue: 'Bentuk $f(P) = rP - \\frac{r}{K}P^2$ adalah parabola terbuka ke bawah. Cari puncaknya dengan $f\'(P) = 0$.',
                explanation: 'Turunan $f\'(P) = r(1 - 2P/K) = 0$ menghasilkan puncak maksimum di $P = K/2$.'
            },
            {
                question: 'Jika $P_0 > K$ pada model logistik dengan $r > 0$, maka yang terjadi pada populasi $P(t)$ adalah...',
                options: ['Menurun secara monoton menuju $K$', 'Terus naik menuju tak hingga', 'Langsung punah menuju $0$', 'Berisolasi di sekitar $K$'],
                answer: 0,
                clue: 'Periksa tanda $1 - P/K$ ketika $P > K$.',
                explanation: 'Saat $P > K$, faktor $(1 - P/K) < 0$ sehingga $dP/dt < 0$; populasi menyusut mendekati $K$.'
            },
            {
                question: 'Pada model Lotka-Volterra $\\frac{dx}{dt} = \\alpha x - \\beta xy$ dan $\\frac{dy}{dt} = \\delta xy - \\gamma y$, titik kesetimbangan non-nol (koeksistensi) berada pada...',
                options: ['$x^* = \\gamma/\\delta,\\; y^* = \\alpha/\\beta$', '$x^* = \\alpha/\\beta,\\; y^* = \\gamma/\\delta$', '$x^* = 0,\\; y^* = 0$', '$x^* = \\alpha\\gamma,\\; y^* = \\beta\\delta$'],
                answer: 0,
                clue: 'Buat $\\alpha - \\beta y = 0$ dan $\\delta x - \\gamma = 0$.',
                explanation: 'Dari $\\frac{dx}{dt}=0$ ($x\\neq 0$) didapat $y^*=\\alpha/\\beta$, dan dari $\\frac{dy}{dt}=0$ ($y\\neq 0$) didapat $x^*=\\gamma/\\delta$.'
            }
        ]
    },
    {
        id: 'mm-3-epi',
        tier: 'Tahap 3 • Model Kompartemen',
        title: '3. Model Epidemiologi Kompartemen (SI & SIR)',
        subtitle: 'Dinamika penularan penyakit, bilangan reproduksi dasar $R_0$, & herd immunity',
        xpReward: 130,
        labId: 'lab-mm-epi',
        contentHtml: `
            <p>Model kompartemen membagi populasi total $N$ menjadi beberapa kelompok: <strong>Susceptible ($S$)</strong> (rentan), <strong>Infected ($I$)</strong> (terinfeksi), dan <strong>Recovered ($R$)</strong> (sembuh/kebal).</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Apa itu $R_0$ (R-Nol)?</summary>
                <div class="spoiler-body">
                    <p><strong>$R_0$</strong> adalah rata-rata jumlah orang baru yang tertular oleh <strong>1 orang sakit</strong> ketika seluruh populasi masih rentan. Jika $R_0 = 3$, 1 orang menulari 3 orang, lalu 3 orang menulari 9 orang (wabah meledak). Jika $R_0 < 1$, penularan mereda dengan sendirinya.</p>
                </div>
            </details>

            <h4>3.1 Sistem Persamaan SIR Kermack-McKendrick</h4>
            <p>Dengan laju penularan $\beta$ dan laju kesembuhan $\gamma$ (di mana $S + I + R = N$ konstan):</p>
            $$\frac{dS}{dt} = -\frac{\beta S I}{N}, \qquad \frac{dI}{dt} = \frac{\beta S I}{N} - \gamma I, \qquad \frac{dR}{dt} = \gamma I$$
            <p>Bilangan reproduksi dasar dan ambang <em>herd immunity</em> ($p_c$) diberikan oleh:</p>
            $$R_0 = \frac{\beta}{\gamma}, \qquad p_c = 1 - \frac{1}{R_0}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Menghitung $R_0$ & Target Vaksinasi</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $R_0$ dan $p_c$):</strong> Suatu penyakit memiliki $\beta = 0{,}6\text{/hari}$ dan rata-rata masa infeksi $1/\gamma = 5\text{ hari}$ ($\gamma = 0{,}2\text{/hari}$). Hitung $R_0$ dan persentase kekebalan kelompok $p_c$.</p>
                    <p><strong>Penyelesaian:</strong> $R_0 = 0{,}6 / 0{,}2 = 3$. Ambang kekebalan kelompok: $p_c = 1 - 1/3 = 2/3 \approx 66{,}7\%$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Laju Penularan $\beta$ Maksimal):</strong> Diketahui $\gamma = 0{,}25\text{/hari}$. Agar wabah berhenti tanpa vaksinasi ($R_0 < 1$), berapa nilai $\beta$ maksimal yang boleh terjadi (misal melalui pembatasan kontak)?</p>
                    <p><strong>Penyelesaian:</strong> $R_0 = \beta / \gamma < 1 \implies \beta < \gamma = 0{,}25\text{/hari}$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Dalam model SIR standar, jumlah terinfeksi $I(t)$ mencapai puncaknya (berhenti naik, $\\frac{dI}{dt} = 0$) tepat ketika fraksi populasi rentan $S/N$ sama dengan...',
                options: ['$1/R_0$', '$R_0$', '$1 - 1/R_0$', '$0$'],
                answer: 0,
                clue: 'Buat $\\frac{\\beta S I}{N} - \\gamma I = 0$ untuk $I > 0$, lalu gunakan $R_0 = \\beta / \\gamma$.',
                explanation: '$\\frac{\\beta S}{N} = \\gamma \\implies \\frac{S}{N} = \\frac{\\gamma}{\\beta} = \\frac{1}{R_0}$.'
            },
            {
                question: 'Jika $R_0 = 4$, berapa persen minimal populasi yang harus kebal (herd immunity threshold) agar wabah tidak dapat menyebar?',
                options: ['75%', '25%', '50%', '80%'],
                answer: 0,
                clue: 'Gunakan rumus $p_c = 1 - 1/R_0$.',
                explanation: '$p_c = 1 - 1/4 = 0{,}75 = 75\\%$.'
            },
            {
                question: 'Jika rata-rata lama sakit seseorang adalah 4 hari, maka parameter laju kesembuhan $\\gamma$ per hari adalah...',
                options: ['0,25 / hari', '4 / hari', '0,4 / hari', '0,5 / hari'],
                answer: 0,
                clue: 'Rata-rata durasi infeksi dalam model eksponensial adalah $1/\\gamma$.',
                explanation: 'Karena $1/\\gamma = 4$, maka $\\gamma = 1/4 = 0{,}25\\text{/hari}$.'
            }
        ]
    },
    {
        id: 'mm-4-opt',
        tier: 'Tahap 4 • Optimasi Ekonomi',
        title: '4. Pemodelan Persediaan (EOQ) & Optimasi Ekonomi',
        subtitle: 'Menyeimbangkan biaya pesan vs biaya simpan & elastisitas keputusan',
        xpReward: 130,
        labId: 'lab-mm-eoq',
        contentHtml: `
            <p>Dalam manajemen rantai pasok, memesan barang terlalu sering membuat ongkos kirim membengkak, tetapi memesan terlalu banyak sekaligus membuat biaya gudang tinggi. Pemodelan matematika menemukan titik optimalnya.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Mengapa Ada Titik EOQ?</summary>
                <div class="spoiler-body">
                    <p><strong>EOQ (Economic Order Quantity)</strong> adalah ukuran pesanan paling hemat. Saat Anda menaikkan ukuran pesanan $Q$, biaya pesan per tahun turun, tetapi biaya simpan di gudang naik. Titik terendah total biaya terjadi tepat ketika <strong>biaya pesan tahunan = biaya simpan tahunan</strong>.</p>
                </div>
            </details>

            <h4>4.1 Model Wilson EOQ</h4>
            <p>Misalkan permintaan tahunan $D$ (unit/tahun), biaya sekali pesan $K$, dan biaya simpan per unit per tahun $h$. Total biaya tahunan $TC(Q)$ adalah:</p>
            $$TC(Q) = \frac{D}{Q}K + \frac{Q}{2}h \implies Q^* = \sqrt{\frac{2DK}{h}}, \qquad TC(Q^*) = \sqrt{2DKh}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Ukuran Pesanan Optimal & Biaya Simpan</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $Q^*$ dan Total Biaya):</strong> Sebuah toko menjual $D = 1200\text{ unit/tahun}$, biaya pesan $K = \text{Rp }150.000$/pesan, dan biaya simpan $h = \text{Rp }10.000$/unit/tahun. Hitung $Q^*$.</p>
                    <p><strong>Penyelesaian:</strong> $Q^* = \sqrt{\frac{2 \times 1200 \times 150000}{10000}} = \sqrt{36000} \approx 189{,}7 \approx 190\text{ unit}$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Biaya Pesan $K$):</strong> Diketahui $D = 800$, $h = 4$, dan ukuran pesanan optimal $Q^* = 200$. Berapa biaya sekali pesan $K$?</p>
                    <p><strong>Penyelesaian:</strong> Kuadratkan rumus EOQ: $(Q^*)^2 = \frac{2DK}{h} \implies 40000 = \frac{1600 K}{4} = 400K \implies K = 100$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Pada titik optimal $Q^*$ dalam model EOQ, hubungan antara biaya pemesanan tahunan dan biaya penyimpanan tahunan adalah...',
                options: ['Sama besar', 'Biaya pesan dua kali biaya simpan', 'Biaya simpan dua kali biaya pesan', 'Biaya pesan sama dengan nol'],
                answer: 0,
                clue: 'Substitusikan $Q^* = \\sqrt{2DK/h}$ ke masing-masing suku $\\frac{D}{Q}K$ dan $\\frac{Q}{2}h$.',
                explanation: 'Pada $Q^*$, kedua komponen biaya bernilai sama persis, yaitu $\\frac{1}{2}\\sqrt{2DKh}$.'
            },
            {
                question: 'Jika permintaan tahunan $D$ meningkat menjadi 4 kali lipat (sementara $K$ dan $h$ tetap), maka jumlah pesanan optimal $Q^*$ meningkat menjadi...',
                options: ['2 kali lipat', '4 kali lipat', '16 kali lipat', 'Tetap sama'],
                answer: 0,
                clue: 'Perhatikan bahwa $Q^*$ sebanding dengan $\\sqrt{D}$.',
                explanation: 'Karena $Q^* \\propto \\sqrt{D}$, menaikkan $D$ sebesar 4 kali membuat $Q^*$ naik $\\sqrt{4} = 2$ kali.'
            },
            {
                question: 'Jika $D = 1000$, $K = 20$, dan $h = 1$, maka nilai $Q^*$ adalah...',
                options: ['200 unit', '100 unit', '400 unit', '2000 unit'],
                answer: 0,
                clue: 'Hitung $\\sqrt{2 \\times 1000 \\times 20 / 1}$.',
                explanation: '$Q^* = \\sqrt{40000} = 200$ unit.'
            }
        ]
    },
    {
        id: 'mm-5-markov',
        tier: 'Tahap 5 • Model Stokastik',
        title: '5. Rantai Markov & Keadaan Tunak',
        subtitle: 'Matriks transisi probabilitas, distribusi stasioner, & pangsa pasar',
        xpReward: 140,
        labId: 'lab-mm-markov',
        contentHtml: `
            <p>Banyak fenomena nyata berpindah dari satu kondisi ke kondisi lain secara acak tetapi dengan peluang tetap—misalnya perpindahan pelanggan antar merek atau kondisi cuaca harian.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Sifat Tanpa Memori (Markov Property)</summary>
                <div class="spoiler-body">
                    <p><strong>Rantai Markov</strong> ibarat permainan papan ular tangga: langkah berikutnya hanya bergantung pada <strong>petak tempat Anda berdiri sekarang</strong>, bukan rute panjang yang membawa Anda ke petak itu kemarin.</p>
                </div>
            </details>

            <h4>5.1 Matriks Transisi & Vektor Stasioner $\pi$</h4>
            <p>Untuk 2 keadaan dengan matriks transisi baris-stokastik $P = \begin{pmatrix} 1-a & a \\ b & 1-b \end{pmatrix}$ (setiap baris berjumlah 1), distribusi pada langkah ke-$t$ adalah $\mathbf{v}_{t} = \mathbf{v}_0 P^t$. Pada jangka panjang (jika $a+b > 0$), vektor stasioner $\pi = (\pi_1, \pi_2)$ memenuhi $\pi P = \pi$:</p>
            $$\pi_1 = \frac{b}{a + b}, \qquad \pi_2 = \frac{a}{a + b}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Pangsa Pasar Jangka Panjang</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Pangsa Stasioner):</strong> Setiap bulan, pelanggan merek A pindah ke B sebesar $a = 0{,}2$ (loyal $0{,}8$), sedangkan pelanggan B pindah ke A sebesar $b = 0{,}3$ (loyal $0{,}7$). Hitung pangsa pasar jangka panjang merek A dan B.</p>
                    <p><strong>Penyelesaian:</strong> $\pi_A = \frac{0{,}3}{0{,}2 + 0{,}3} = 0{,}60$ (60%) dan $\pi_B = \frac{0{,}2}{0{,}5} = 0{,}40$ (40%).</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Laju Perpindahan $b$):</strong> Diketahui tingkat perpindahan dari A ke B adalah $a = 0{,}15$. Agar dalam jangka panjang merek A menguasai tepat $\pi_A = 75\%$ pasar, berapa tingkat perpindahan $b$ dari B ke A yang harus dicapai?</p>
                    <p><strong>Penyelesaian:</strong> $\frac{b}{0{,}15 + b} = 0{,}75 \implies b = 0{,}75(0{,}15) + 0{,}75b \implies 0{,}25b = 0{,}1125 \implies b = 0{,}45$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Syarat wajib agar sebuah matriks persegi $P$ dapat menjadi matriks transisi Rantai Markov (konvensi baris) adalah...',
                options: ['Semua entri $\\ge 0$ dan jumlah setiap baris sama dengan 1', 'Semua entri $\\ge 0$ dan determinannya 1', 'Semua entri pada diagonal utama bernilai 0', 'Jumlah seluruh elemen matriks sama dengan 1'],
                answer: 0,
                clue: 'Setiap baris mewakili distribusi probabilitas berpindah dari satu keadaan ke semua keadaan.',
                explanation: 'Entri adalah peluang ($\\ge 0$) dan total peluang keluar dari satu keadaan harus 100% ($=1$).'
            },
            {
                question: 'Diberikan matriks transisi $P = \\begin{pmatrix} 0{,}9 & 0{,}1 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$. Nilai keadaan tunak $\\pi_1$ adalah...',
                options: ['0,8', '0,2', '0,5', '0,75'],
                answer: 0,
                clue: 'Identifikasi $a = 0{,}1$ dan $b = 0{,}4$, lalu gunakan $\\pi_1 = b/(a+b)$.',
                explanation: '$\\pi_1 = \\frac{0{,}4}{0{,}1 + 0{,}4} = \\frac{0{,}4}{0{,}5} = 0{,}8$.'
            },
            {
                question: 'Jika sistem saat ini pasti berada di keadaan 1 ($\\mathbf{v}_0 = (1, 0)$) dengan $P = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix}$, maka distribusi setelah 2 langkah ($\\mathbf{v}_2$) untuk keadaan 1 adalah...',
                options: ['0,64', '0,49', '0,70', '0,60'],
                answer: 0,
                clue: 'Hitung $\\mathbf{v}_1 = (0{,}7, 0{,}3)$, lalu kalikan lagi dengan kolom pertama $P$.',
                explanation: 'Komponen pertama $\\mathbf{v}_2$ adalah $0{,}7(0{,}7) + 0{,}3(0{,}5) = 0{,}49 + 0{,}15 = 0{,}64$.'
            }
        ]
    },
    {
        id: 'mm-6-sim',
        tier: 'Tahap 6 • Simulasi & Validasi',
        title: '6. Simulasi Monte Carlo & Kalibrasi Model',
        subtitle: 'Estimasi numerik acak, kekonvergenan $1/\\sqrt{N}$, & analisis sensitivitas',
        xpReward: 150,
        labId: 'lab-mm-mc',
        contentHtml: `
            <p>Ketika model terlalu rumit untuk diselesaikan secara analitik (atau melibatkan banyak ketidakpastian sekaligus), kita mensimulasikan ribuan percobaan acak menggunakan <strong>Metode Monte Carlo</strong>.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Mengapa Disebut Monte Carlo?</summary>
                <div class="spoiler-body">
                    <p>Nama ini diambil dari kasino terkenal di Monako. Daripada menghitung rumus rumit dengan kertas, kita "melempar dadu" ribuan kali di komputer. Contoh klasiknya: melempar titik acak ke dalam persegi $1 \times 1$ untuk menaksir luas seperempat lingkaran ($\pi / 4$).</p>
                </div>
            </details>

            <h4>6.1 Hukum Bilangan Besar & Laju Konvergensi</h4>
            <p>Jika $X_1, \dots, X_N$ adalah sampel independen dengan simpangan baku $\sigma$, estimator rata-rata $\bar{X}_N$ memiliki galat standar (<em>standard error</em>):</p>
            $$\text{SE}(\bar{X}_N) = \frac{\sigma}{\sqrt{N}}$$
            <p>Untuk estimasi $\pi$ di persegi satuan $[0,1]^2$, peluang titik jatuh di dalam seperempat lingkaran ($x^2 + y^2 \le 1$) adalah $p = \pi/4$, sehingga $\hat{\pi} = 4 \cdot \frac{\text{jumlah titik di dalam}}{N}$.</p>

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Mengurangi Galat Simulasi</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Galat Standar):</strong> Dalam simulasi risiko proyek dengan $\sigma = 20\text{ juta}$ dan $N = 100$ iterasi, berapa galat standarnya?</p>
                    <p><strong>Penyelesaian:</strong> $\text{SE} = 20 / \sqrt{100} = 2\text{ juta}$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Jumlah Sampel $N$):</strong> Agar galat standar turun menjadi $10$ kali lebih kecil (dari $2\text{ juta}$ menjadi $0{,}2\text{ juta}$), berapa total iterasi $N$ yang dibutuhkan?</p>
                    <p><strong>Penyelesaian:</strong> Karena $\text{SE} \propto 1/\sqrt{N}$, memperkecil galat menjadi $1/10$ membutuhkan $N$ sebesar $10^2 = 100$ kali lipat, yaitu $100 \times 100 = 10.000$ iterasi.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Dalam simulasi Monte Carlo, untuk memangkas galat standar estimasi menjadi setengahnya ($1/2$), jumlah sampel acak $N$ harus diperbesar menjadi...',
                options: ['4 kali lipat', '2 kali lipat', '8 kali lipat', '16 kali lipat'],
                answer: 0,
                clue: 'Galat standar berbanding terbalik dengan $\\sqrt{N}$.',
                explanation: 'Karena $1/\\sqrt{4N} = \\frac{1}{2} \\cdot (1/\\sqrt{N})$, diperlukan $4$ kali lebih banyak sampel.'
            },
            {
                question: 'Dalam eksperimen Monte Carlo melempar $N = 1000$ titik acak seragam di $[0,1]^2$, sebanyak $785$ titik memenuhi $x^2 + y^2 \\le 1$. Taksiran nilai $\\pi$ adalah...',
                options: ['3,140', '0,785', '1,570', '3,925'],
                answer: 0,
                clue: 'Gunakan $\\hat{\\pi} = 4 \\times (785 / 1000)$.',
                explanation: '$\\hat{\\pi} = 4 \\times 0{,}785 = 3{,}140$.'
            },
            {
                question: 'Tujuan utama melakukan analisis sensitivitas setelah membangun model matematika adalah...',
                options: ['Mengukur seberapa besar output berubah jika parameter input digeser sedikit', 'Menghapus semua variabel acak dari model', 'Memastikan dimensi satuan sudah sama', 'Mengubah persamaan diferensial menjadi matriks'],
                answer: 0,
                clue: 'Pikirkan bagaimana ketidakpastian pengukuran parameter memengaruhi kesimpulan model.',
                explanation: 'Analisis sensitivitas mengidentifikasi parameter mana yang paling kritis dan memengaruhi kestabilan hasil model.'
            }
        ]
    }
];
