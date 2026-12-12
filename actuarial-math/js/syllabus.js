export const SYLLABUS = [
    {
        id: 'act-1-mort',
        tier: 'Tahap 1 â€¢ Tabel Mortalita',
        title: '1. Tabel Mortalita &amp; Peluang Hidup ($l_x, q_x, p_x$)',
        subtitle: 'Fungsi ketahanan hidup, peluang bertahan $_t p_x$, dan peluang meninggal $_t q_x$',
        xpReward: 100,
        labId: 'lab-act-mort',
        contentHtml: `
            <p>Fondasi utama matematika aktuaria adalah mengukur peluang seseorang berusia $x$ tahun untuk tetap hidup atau meninggal dalam rentang waktu tertentu menggunakan <strong>Tabel Mortalita (Life Table)</strong>.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Apa itu $l_x, d_x, p_x, q_x$?</summary>
                <div class="spoiler-body">
                    <p>Bayangkan kita memantau $l_0 = 100.000$ bayi yang lahir bersamaan. Pada usia $x$, yang masih hidup berjumlah $l_x$. Di antara usia $x$ dan $x+1$, sebanyak $d_x = l_x - l_{x+1}$ orang meninggal. Maka peluang meninggal dalam 1 tahun adalah $q_x = \frac{d_x}{l_x}$, dan peluang selamat adalah $p_x = 1 - q_x = \frac{l_{x+1}}{l_x}$.</p>
                </div>
            </details>

            <h4>1.1 Peluang Ketahanan Multi-Tahun</h4>
            <p>Peluang seseorang berusia $x$ bertahan hidup minimal $t$ tahun ke depan dan peluang meninggal sebelum $t$ tahun adalah:</p>
            $$ {}_t p_x = \frac{l_{x+t}}{l_x}, \qquad {}_t q_x = 1 - {}_t p_x = \frac{l_x - l_{x+t}}{l_x}$$
            <p>Untuk penundaan $u$ tahun lalu meninggal dalam $t$ tahun berikutnya: $ {}_{u|t} q_x = {}_u p_x \cdot {}_t q_{x+u} = \frac{l_{x+u} - l_{x+u+t}}{l_x}$.</p>

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Membaca Tabel Mortalita</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $ {}_2 p_{30}$ dan $ {}_2 q_{30}$):</strong> Diketahui $l_{30} = 95.000$, $l_{31} = 94.810$, dan $l_{32} = 94.600$. Hitung peluang seseorang usia 30 hidup hingga usia 32 ($ {}_2 p_{30}$) dan peluang meninggal sebelum usia 32 ($ {}_2 q_{30}$).</p>
                    <p><strong>Penyelesaian:</strong> $ {}_2 p_{30} = \frac{94.600}{95.000} = 0{,}99579$, dan $ {}_2 q_{30} = 1 - 0{,}99579 = 0{,}00421$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $l_{41}$ dari $q_{40}$):</strong> Diketahui $l_{40} = 90.000$ dan peluang meninggal 1 tahun $q_{40} = 0{,}005$. Berapa jumlah yang masih hidup pada usia 41 ($l_{41}$)?</p>
                    <p><strong>Penyelesaian:</strong> $d_{40} = l_{40} \cdot q_{40} = 90.000 \times 0{,}005 = 450$, sehingga $l_{41} = 90.000 - 450 = 89.550$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Jika $l_{50} = 80.000$ dan $l_{52} = 78.400$, maka peluang seseorang berusia 50 tahun akan bertahan hidup sampai usia 52 tahun ($ {}_2 p_{50}$) adalah...',
                options: ['0,98', '0,02', '0,96', '0,80'],
                answer: 0,
                clue: 'Gunakan rumus $ {}_t p_x = l_{x+t} / l_x$.',
                explanation: '$ {}_2 p_{50} = 78.400 / 80.000 = 0{,}98$.'
            },
            {
                question: 'Diketahui $p_{25} = 0{,}998$ dan $p_{26} = 0{,}997$. Peluang seseorang usia 25 tahun bertahan hidup 2 tahun hingga usia 27 tahun ($ {}_2 p_{25}$) adalah...',
                options: ['$0{,}998 \\times 0{,}997 \\approx 0{,}9950$', '$0{,}998 + 0{,}997$', '$1 - 0{,}002 \\times 0{,}003$', '$0{,}997 / 0{,}998$'],
                answer: 0,
                clue: 'Untuk hidup 2 tahun, ia harus selamat di tahun pertama DAN selamat di tahun kedua.',
                explanation: '$ {}_2 p_{25} = p_{25} \\cdot p_{26} = 0{,}998 \\times 0{,}997 \\approx 0{,}995006$.'
            },
            {
                question: 'Notasi $ {}_{2|1} q_{40}$ menyatakan peluang seseorang berusia 40 tahun akan...',
                options: ['Bertahan hidup 2 tahun, lalu meninggal antara usia 42 dan 43 tahun', 'Meninggal dalam 2 tahun pertama sebelum usia 42', 'Bertahan hidup minimal 3 tahun', 'Meninggal tepat pada usia 40 tahun'],
                answer: 0,
                clue: 'Angka sebelum garis tegak (2) adalah masa tunda hidup, angka setelahnya (1) adalah rentang kematian.',
                explanation: '$ {}_{2|1} q_{40} = {}_2 p_{40} \\cdot q_{42}$ adalah peluang selamat 2 tahun lalu meninggal di tahun ke-3.'
            }
        ]
    },
    {
        id: 'act-2-force',
        tier: 'Tahap 2 â€¢ Mortalita Kontinu',
        title: '2. Laju Mortalita ($\mu_x$) &amp; Hukum Mortalita',
        subtitle: 'Force of mortality, De Moivre, Eksponensial, &amp; Gompertz-Makeham',
        xpReward: 120,
        labId: 'lab-act-force',
        contentHtml: `
            <p>Untuk analisis waktu kontinu, tabel diskrit digantikan oleh fungsi ketahanan hidup $S(x)$ dan <strong>laju mortalita sesaat</strong> (<em>force of mortality</em>) $\mu_x$.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Apa itu Force of Mortality $\mu_x$?</summary>
                <div class="spoiler-body">
                    <p>Bayangkan $\mu_x$ sebagai "kecepatan risiko kematian sesaat" tepat pada usia $x$. Semakin tua usia seseorang, umumnya nilai $\mu_x$ meningkat tajam (kecuali pada masa bayi yang sempat menurun terlebih dahulu).</p>
                </div>
            </details>

            <h4>2.1 Hubungan $\mu_x$ dan $ {}_t p_x$</h4>
            <p>Secara kalkulus, $\mu_x = -\frac{S'(x)}{S(x)} = -\frac{d}{dx}\ln S(x)$, sehingga peluang bertahan hidup $t$ tahun adalah:</p>
            $$ {}_t p_x = \exp\left(-\int_0^t \mu_{x+s}\,ds\right)$$
            <p>Dua model klasik: <strong>Eksponensial Konstan</strong> ($\mu_x = \mu \implies {}_t p_x = e^{-\mu t}$) dan <strong>Gompertz</strong> ($\mu_x = B c^x$, dengan $B>0, c>1$).</p>

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Mortalita Konstan &amp; De Moivre</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $ {}_{10} p_{30}$ pada Mortalita Konstan):</strong> Jika laju mortalita konstan $\mu = 0{,}02\text{/tahun}$, hitung peluang hidup 10 tahun ke depan.</p>
                    <p><strong>Penyelesaian:</strong> $ {}_{10} p_{30} = e^{-0{,}02 \times 10} = e^{-0{,}2} \approx 0{,}8187$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $\mu$ dari Peluang Hidup):</strong> Pada model mortalita konstan, diketahui peluang hidup 5 tahun ke depan adalah $ {}_5 p_x = e^{-0{,}15}$. Berapa nilai $\mu$ dan harapan hidupnya ($1/\mu$)?</p>
                    <p><strong>Penyelesaian:</strong> $5\mu = 0{,}15 \implies \mu = 0{,}03\text{/tahun}$, sehingga rata-rata sisa umur harapan hidup $= 1/0{,}03 \approx 33{,}33\text{ tahun}$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Jika laju mortalita konstan $\\mu_x = 0{,}04$ untuk semua $x$, maka peluang seseorang berusia 20 tahun bertahan hidup 10 tahun lagi ($ {}_{10} p_{20}$) adalah...',
                options: ['$e^{-0{,}4}$', '$e^{-0{,}04}$', '$1 - e^{-0{,}4}$', '$0{,}4$'],
                answer: 0,
                clue: 'Substitusikan $\\mu = 0{,}04$ dan $t = 10$ ke $ {}_t p_x = e^{-\\mu t}$.',
                explanation: '$ {}_{10} p_{20} = \\exp(-0{,}04 \\times 10) = e^{-0{,}4}$.'
            },
            {
                question: 'Pada Hukum De Moivre dengan batas umur maksimum $\\omega = 100$ (sebaran seragam pada $[0, 100]$), nilai $ {}_{10} p_{60}$ adalah...',
                options: ['0,75', '0,90', '0,40', '0,60'],
                answer: 0,
                clue: 'Pada De Moivre, $ {}_t p_x = \\frac{\\omega - x - t}{\\omega - x}$.',
                explanation: '$ {}_{10} p_{60} = \\frac{100 - 60 - 10}{100 - 60} = \\frac{30}{40} = 0{,}75$.'
            },
            {
                question: 'Model mortalita yang menggambarkan kenaikan risiko kematian secara eksponensial seiring bertambahnya usia ($\\mu_x = B c^x$) dikenal sebagai hukum...',
                options: ['Gompertz', 'De Moivre', 'Poisson', 'Weibull datar'],
                answer: 0,
                clue: 'Benjamin Gompertz memperkenalkannya pada tahun 1825.',
                explanation: 'Hukum Gompertz memakai $\\mu_x = B c^x$, dan jika ditambah suku konstan $A + Bc^x$ disebut Makeham.'
            }
        ]
    },
    {
        id: 'act-3-lifeann',
        tier: 'Tahap 3 â€¢ Anuitas Hidup',
        title: '3. Anuitas Hidup (*Life Annuities*: $\ddot{a}_x, a_x$)',
        subtitle: 'Nilai sekarang aktuaria (APV) dari pembayaran berkala selama masih hidup',
        xpReward: 130,
        labId: 'lab-act-ann',
        contentHtml: `
            <p>Berbeda dengan anuitas pasti di matematika keuangan yang dibayar pasti selama $n$ tahun, <strong>anuitas hidup</strong> (<em>life annuity</em>) hanya dibayarkan jika peserta masih hidup pada tanggal jatuh tempoâ€”misalnya uang pensiun bulanan.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Faktor Diskon Aktuaria $_k E_x$</summary>
                <div class="spoiler-body">
                    <p>Jika Anda dijanjikan Rp1 pada $k$ tahun lagi <em>hanya jika Anda masih hidup</em>, nilai wajarnya hari ini bukan sekadar $v^k = (1+i)^{-k}$, melainkan dikalikan lagi dengan peluang Anda hidup $k$ tahun lagi ($ {}_k p_x$). Inilah <strong>pure endowment</strong>: $ {}_k E_x = v^k \cdot {}_k p_x$.</p>
                </div>
            </details>

            <h4>3.1 Anuitas Hidup Awal ($\ddot{a}_x$) &amp; Akhir ($a_x$)</h4>
            <p>Dengan faktor diskon $v = \frac{1}{1+i}$, nilai sekarang aktuaria (<em>Actuarial Present Value</em>) anuitas hidup seumur hidup sebesar 1 per tahun:</p>
            $$\ddot{a}_x = \sum_{k=0}^{\infty} v^k \, {}_k p_x = 1 + \sum_{k=1}^{\infty} {}_k E_x, \qquad a_x = \sum_{k=1}^{\infty} v^k \, {}_k p_x = \ddot{a}_x - 1$$

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Anuitas Hidup Berjangka 2 Tahun</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Hitung $\ddot{a}_{x:\overline{2}|}$):</strong> Diketahui $v = 0{,}95$ dan $p_x = 0{,}98$. Hitung nilai sekarang aktuaria anuitas awal 2 tahun (pembayaran di $t=0$ dan $t=1$ jika hidup) sebesar Rp1 per tahun.</p>
                    <p><strong>Penyelesaian:</strong> $\ddot{a}_{x:\overline{2}|} = 1 + v \cdot p_x = 1 + 0{,}95(0{,}98) = 1 + 0{,}931 = 1{,}931$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Manfaat Tahunan $R$):</strong> Seseorang membeli anuitas hidup seumur hidup dengan $\ddot{a}_x = 12{,}5$ dan membayar harga tunggal Rp250.000.000 di awal. Berapa uang pensiun tahunan $R$ yang diterima?</p>
                    <p><strong>Penyelesaian:</strong> $R \cdot \ddot{a}_x = 250.000.000 \implies R = \frac{250.000.000}{12{,}5} = \text{Rp }20.000.000\text{/tahun}$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Hubungan yang selalu berlaku antara anuitas hidup awal seumur hidup ($\\ddot{a}_x$) dan anuitas hidup akhir ($a_x$) dengan manfaat 1 per tahun adalah...',
                options: ['$\\ddot{a}_x = 1 + a_x$', '$a_x = 1 + \\ddot{a}_x$', '$\\ddot{a}_x = (1+i)a_x$', '$\\ddot{a}_x = v \\cdot a_x$'],
                answer: 0,
                clue: 'Anuitas awal membayar di $t=0$ (pasti, bernilai 1) ditambah pembayaran $t=1, 2, \\dots$ yang sama persis dengan $a_x$.',
                explanation: 'Pada $t=0$ peserta masih hidup sehingga $ {}_0 p_x = 1$ dan $v^0 = 1$, maka $\\ddot{a}_x = 1 + a_x$.'
            },
            {
                question: 'Jika $i = 5\\%$ ($v = 1/1{,}05 \\approx 0{,}95238$) dan $ {}_2 p_{40} = 0{,}96$, maka nilai pure endowment $ {}_2 E_{40}$ adalah sekitar...',
                options: ['0,8707', '0,9143', '0,9600', '0,9070'],
                answer: 0,
                clue: 'Hitung $v^2 \\cdot {}_2 p_{40}$.',
                explanation: '$ {}_2 E_{40} = (1/1{,}05)^2 \\times 0{,}96 \\approx 0{,}90703 \\times 0{,}96 \\approx 0{,}8707$.'
            },
            {
                question: 'Jika suku bunga teknis $i$ dinaikkan, maka nilai sekarang aktuaria $\\ddot{a}_x$ akan...',
                options: ['Menurun', 'Meningkat', 'Tetap sama', 'Menjadi negatif'],
                answer: 0,
                clue: 'Suku bunga lebih tinggi membuat faktor diskon $v = 1/(1+i)$ semakin kecil.',
                explanation: 'Karena setiap suku $v^k \, {}_k p_x$ mengecil saat $i$ naik, nilai $\\ddot{a}_x$ ikut menurun.'
            }
        ]
    },
    {
        id: 'act-4-lifeins',
        tier: 'Tahap 4 â€¢ Asuransi Jiwa',
        title: '4. Asuransi Jiwa &amp; Identitas Aktuaria ($A_x$)',
        subtitle: 'Asuransi seumur hidup, berjangka, dwiguna, &amp; identitas $A_x = 1 - d\\ddot{a}_x$',
        xpReward: 130,
        labId: 'lab-act-ins',
        contentHtml: `
            <p><strong>Asuransi jiwa</strong> memberikan santunan uang pertanggungan sebesar 1 pada akhir tahun kematian peserta. Nilai sekarang aktuarianya dilambangkan dengan $A_x$.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Mengapa Ada Identitas $A_x = 1 - d\ddot{a}_x$?</summary>
                <div class="spoiler-body">
                    <p>Bayangkan Anda mendepositokan Rp1 di bank dengan tingkat diskon $d = \frac{i}{1+i}$. Setiap awal tahun selama Anda masih hidup, Anda mengambil bunganya $d$ (nilai sekarangnya $d\ddot{a}_x$). Tepat saat Anda meninggal, pokok Rp1 itu diserahkan kepada ahli waris (nilai sekarangnya $A_x$). Jadi Rp1 hari ini $=$ bunga yang diambil ($d\ddot{a}_x$) $+$ santunan kematian ($A_x$)!</p>
                </div>
            </details>

            <h4>4.1 Rumus APV Asuransi &amp; Identitas Fundamental</h4>
            <p>Untuk asuransi seumur hidup ($A_x$) dan berjangka $n$-tahun ($A_{x:\overline{n}|}^1$):</p>
            $$A_x = \sum_{k=0}^{\infty} v^{k+1} \, {}_{k|1} q_x, \qquad A_x = 1 - d\,\ddot{a}_x \quad \text{dengan } d = \frac{i}{1+i}$$
            <p>Asuransi Dwiguna (<em>Endowment</em>) $n$-tahun menggabungkan berjangka dan <em>pure endowment</em>: $A_{x:\overline{n}|} = A_{x:\overline{n}|}^1 + {}_n E_x$.</p>

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Menggunakan Identitas $A_x = 1 - d\ddot{a}_x$</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $A_x$ dari $\ddot{a}_x$):</strong> Diketahui $d = 0{,}05$ dan $\ddot{a}_x = 14$. Hitung nilai premi tunggal bersih $A_x$ untuk santunan Rp1.</p>
                    <p><strong>Penyelesaian:</strong> $A_x = 1 - 0{,}05(14) = 1 - 0{,}70 = 0{,}30$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $\ddot{a}_x$ dari $A_x$):</strong> Jika diketahui $A_x = 0{,}40$ dan tingkat diskon $d = 0{,}04$, berapakah $\ddot{a}_x$?</p>
                    <p><strong>Penyelesaian:</strong> $0{,}40 = 1 - 0{,}04\,\ddot{a}_x \implies 0{,}04\,\ddot{a}_x = 0{,}60 \implies \ddot{a}_x = 15$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Diketahui $\\ddot{a}_{45} = 15$ dan tingkat diskon $d = 0{,}04$. Nilai premi tunggal bersih asuransi jiwa seumur hidup $A_{45}$ adalah...',
                options: ['0,40', '0,60', '0,25', '0,35'],
                answer: 0,
                clue: 'Gunakan identitas $A_x = 1 - d\\ddot{a}_x$.',
                explanation: '$A_{45} = 1 - 0{,}04 \\times 15 = 1 - 0{,}60 = 0{,}40$.'
            },
            {
                question: 'Asuransi yang membayar santunan apabila tertanggung meninggal dalam $n$ tahun ATAU tetap membayar jika ia masih hidup hingga akhir tahun ke-$n$ disebut...',
                options: ['Asuransi Dwiguna (Endowment)', 'Asuransi Berjangka (Term Life)', 'Asuransi Seumur Hidup (Whole Life)', 'Anuitas Tunda'],
                answer: 0,
                clue: 'Nama Indonesianya berarti "dua guna": proteksi kematian + tabungan jatuh tempo.',
                explanation: 'Asuransi Dwiguna ($A_{x:\\overline{n}|} = A_{x:\\overline{n}|}^1 + {}_n E_x$) membayar di kedua kondisi tersebut.'
            },
            {
                question: 'Jika suku bunga efektif tahunan $i = 5\\%$, maka nilai tingkat diskon tahunan $d = \\frac{i}{1+i}$ adalah...',
                options: ['0,04762', '0,05000', '0,05250', '0,95238'],
                answer: 0,
                clue: 'Hitung $0{,}05 / 1{,}05$.',
                explanation: '$d = 0{,}05 / 1{,}05 \\approx 0{,}047619$.'
            }
        ]
    },
    {
        id: 'act-5-prem',
        tier: 'Tahap 5 â€¢ Premi & Cadangan',
        title: '5. Premi Bersih &amp; Cadangan Premi ($P_x, {}_t V_x$)',
        subtitle: 'Prinsip ekuivalensi aktuaria, premi tahunan, &amp; cadangan prospektif',
        xpReward: 140,
        labId: 'lab-act-prem',
        contentHtml: `
            <p>Sebagian besar nasabah tidak membayar asuransi secara tunai sekaligus, melainkan dicicil sebagai <strong>premi tahunan</strong> selama masih hidup. Perusahaan asuransi juga wajib menyisihkan <strong>cadangan premi</strong> (<em>reserve</em>) untuk kewajiban klaim di masa depan.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Prinsip Ekuivalensi &amp; Cadangan</summary>
                <div class="spoiler-body">
                    <p><strong>Prinsip Ekuivalensi</strong> berarti adil secara ekspektasi: <em>Nilai sekarang premi yang dibayar nasabah = Nilai sekarang santunan yang dibayar perusahaan</em>. Karena risiko kematian makin besar di usia tua sementara premi dibayar rata tiap tahun, kelebihan premi di tahun-tahun awal disimpan sebagai <strong>Cadangan ($_t V_x$)</strong>.</p>
                </div>
            </details>

            <h4>5.1 Premi Tahunan Bersih &amp; Cadangan Prospektif</h4>
            <p>Untuk polis seumur hidup dengan santunan $B$:</p>
            $$P_x = \frac{A_x}{\ddot{a}_x} = \frac{1}{\ddot{a}_x} - d, \qquad {}_t V_x = A_{x+t} - P_x \,\ddot{a}_{x+t} = 1 - \frac{\ddot{a}_{x+t}}{\ddot{a}_x}$$

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Premi Bersih &amp; Cadangan</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Premi Tahunan $P_x$ dan Cadangan $ {}_t V_x$):</strong> Diketahui $\ddot{a}_{30} = 20$, $A_{30} = 0{,}24$, dan pada 10 tahun kemudian $\ddot{a}_{40} = 17$, $A_{40} = 0{,}354$. Hitung $P_{30}$ dan cadangan $ {}_{10} V_{30}$ untuk santunan Rp1.</p>
                    <p><strong>Penyelesaian:</strong> $P_{30} = \frac{0{,}24}{20} = 0{,}012$. Cadangan prospektif pada $t=10$: $ {}_{10} V_{30} = 0{,}354 - 0{,}012(17) = 0{,}354 - 0{,}204 = 0{,}150$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Santunan $B$ dari Premi):</strong> Jika tarif premi tahunan bersih adalah $P_x = 0{,}015$ per Rp1 santunan dan peserta membayar premi Rp3.000.000/tahun, berapa uang pertanggungan $B$-nya?</p>
                    <p><strong>Penyelesaian:</strong> $B \cdot P_x = 3.000.000 \implies B = \frac{3.000.000}{0{,}015} = \text{Rp }200.000.000$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Berdasarkan prinsip ekuivalensi aktuaria, jika $A_x = 0{,}36$ dan $\\ddot{a}_x = 12$, maka premi tahunan bersih $P_x$ per 1 satuan santunan adalah...',
                options: ['0,03', '0,36', '0,0432', '3,33'],
                answer: 0,
                clue: 'Gunakan $P_x = A_x / \\ddot{a}_x$.',
                explanation: '$P_x = 0{,}36 / 12 = 0{,}03$.'
            },
            {
                question: 'Rumus cadangan premi prospektif pada akhir tahun ke-$t$ ($ {}_t V_x$) menyatakan selisih antara...',
                options: ['APV santunan masa depan ($A_{x+t}$) dikurangi APV premi masa depan ($P_x\\ddot{a}_{x+t}$)', 'Total premi yang sudah dibayar dikurangi total bunga bank', 'APV premi masa depan dikurangi APV santunan masa depan', 'Premi kotor dikurangi biaya administrasi'],
                answer: 0,
                clue: 'Prospektif berarti "melihat ke depan": kewajiban klaim masa depan minus pemasukan premi masa depan.',
                explanation: '$ {}_t V_x = A_{x+t} - P_x \\ddot{a}_{x+t}$.'
            },
            {
                question: 'Nilai cadangan premi bersih tepat pada saat polis baru diterbitkan ($t = 0$), yaitu $ {}_0 V_x$, berdasarkan prinsip ekuivalensi adalah...',
                options: ['0', '1', '$P_x$', '$A_x$'],
                answer: 0,
                clue: 'Substitusikan $t = 0$ ke $A_{x+0} - P_x \\ddot{a}_{x+0}$ dan ingat $P_x = A_x / \\ddot{a}_x$.',
                explanation: '$ {}_0 V_x = A_x - (A_x/\\ddot{a}_x)\\ddot{a}_x = 0$.'
            }
        ]
    },
    {
        id: 'act-6-risk',
        tier: 'Tahap 6 â€¢ Teori Risiko Aktuaria',
        title: '6. Teori Risiko &amp; Model Kerugian Agregat',
        subtitle: 'Model risiko kolektif $S = \\sum X_i$, rata-rata, varians, &amp; loading premi',
        xpReward: 150,
        labId: 'lab-act-risk',
        contentHtml: `
            <p>Untuk asuransi umum (kendaraan, kesehatan, kebakaran), baik <strong>frekuensi klaim ($N$)</strong> maupun <strong>besar tiap klaim ($X_i$)</strong> bersifat acak. Total kerugian agregat dalam satu periode adalah $S = X_1 + X_2 + \dots + X_N$.</p>

            <details class="spoiler">
                <summary>ðŸ’¡ Definisi Sederhana: Mengapa Butuh Risk Loading $\theta$?</summary>
                <div class="spoiler-body">
                    <p>Jika perusahaan hanya menagih premi sama persis dengan rata-rata klaim $E[S]$ (premi murni), maka ketika terjadi tahun yang sedikit lebih sial dari rata-rata, perusahaan bisa bangkrut! Oleh karena itu, perusahaan menambahkan bantalan keamanan (*security/risk loading*) $\theta > 0$ sehingga premi total menjadi $(1+\theta)E[S]$.</p>
                </div>
            </details>

            <h4>6.1 Model Risiko Kolektif &amp; Compound Poisson</h4>
            <p>Jika frekuensi $N$ independen dari besar klaim i.i.d. $X_i$:</p>
            $$E[S] = E[N] \cdot E[X], \qquad \text{Var}(S) = E[N] \cdot \text{Var}(X) + \text{Var}(N) \cdot (E[X])^2$$
            <p>Khusus bila $N \sim \text{Poisson}(\lambda)$ (sehingga $\text{Var}(N) = E[N] = \lambda$), rumus varians menyederhana menjadi:</p>
            $$\text{Var}(S) = \lambda \cdot E[X^2] = \lambda \left(\text{Var}(X) + (E[X])^2\right)$$

            <details class="spoiler">
                <summary>ðŸ”„ Contoh Soal Bolak-Balik: Kerugian Agregat Compound Poisson</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Hitung $E[S]$ dan $\text{Var}(S)$):</strong> Banyaknya klaim $N \sim \text{Poisson}(\lambda = 10)$. Tiap klaim memiliki $E[X] = 5$ dan $\text{Var}(X) = 15$. Hitung $E[S]$ dan $\text{Var}(S)$.</p>
                    <p><strong>Penyelesaian:</strong> $E[S] = 10 \times 5 = 50$. Karena $E[X^2] = \text{Var}(X) + (E[X])^2 = 15 + 25 = 40$, maka $\text{Var}(S) = 10 \times 40 = 400$ ($\text{SD}(S) = 20$).</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Faktor Loading $\theta$):</strong> Jika $E[S] = 50$ dan perusahaan menetapkan premi agregat sebesar $60$ untuk menutup biaya risiko, berapa persen <em>security loading</em> $\theta$-nya?</p>
                    <p><strong>Penyelesaian:</strong> $(1 + \theta) \cdot 50 = 60 \implies 1 + \theta = 1{,}20 \implies \theta = 0{,}20$ ($20\%$).</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Dalam model risiko kolektif $S = \\sum_{i=1}^N X_i$ dengan $N \\sim \\text{Poisson}(\\lambda = 4)$, $E[X] = 10$, dan $E[X^2] = 150$, nilai $E[S]$ dan $\\text{Var}(S)$ berturut-turut adalah...',
                options: ['$E[S] = 40$ dan $\\text{Var}(S) = 600$', '$E[S] = 40$ dan $\\text{Var}(S) = 400$', '$E[S] = 14$ dan $\\text{Var}(S) = 600$', '$E[S] = 40$ dan $\\text{Var}(S) = 150$'],
                answer: 0,
                clue: 'Untuk Compound Poisson, $E[S] = \\lambda E[X]$ dan $\\text{Var}(S) = \\lambda E[X^2]$.',
                explanation: '$E[S] = 4 \\times 10 = 40$ dan $\\text{Var}(S) = 4 \\times 150 = 600$.'
            },
            {
                question: 'Jika rata-rata kerugian agregat $E[S] = 200$ juta dan perusahaan mengenakan premi dengan security loading $\\theta = 15\\%$, maka total premi yang ditagihkan adalah...',
                options: ['230 juta', '215 juta', '170 juta', '300 juta'],
                answer: 0,
                clue: 'Hitung $(1 + \\theta) E[S]$.',
                explanation: 'Premi $= 1{,}15 \\times 200 = 230$ juta.'
            },
            {
                question: 'Mengapa pada model Compound Poisson $\\text{Var}(S) = \\lambda (\\text{Var}(X) + (E[X])^2)$ lebih besar daripada sekadar $\\lambda \\text{Var}(X)$?',
                options: ['Karena selain besarnya klaim acak, jumlah kejadian klaim $N$ juga acak', 'Karena suku bunga diskon bernilai negatif', 'Karena klaim selalu saling berkorelasi negatif', 'Karena cadangan premi dikurangi pajak'],
                answer: 0,
                clue: 'Ada dua sumber ketidakpastian: seberapa sering klaim terjadi dan seberapa besar nilainya.',
                explanation: 'Suku tambahan $\\lambda (E[X])^2$ muncul dari ketidakpastian frekuensi klaim $N$.'
            }
        ]
    }
];
