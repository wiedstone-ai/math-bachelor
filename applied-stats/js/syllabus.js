export const SYLLABUS = [
    {
        id: 'as-1-eda',
        tier: 'Tahap 1 • Eksplorasi Data',
        title: '1. Statistika Deskriptif, EDA, & Korelasi',
        subtitle: 'Mean, median, kuartil (IQR), deteksi pencilan, & korelasi Pearson',
        xpReward: 100,
        labId: 'lab-as-eda',
        contentHtml: `
            <p>Sebelum membangun model prediksi atau uji statistik, langkah pertama dalam analisis data adalah <em>Exploratory Data Analysis</em> (EDA): memahami sebaran, pusat data, pencilan (<em>outlier</em>), dan hubungan antar variabel.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Mean vs Median &amp; IQR</summary>
                <div class="spoiler-body">
                    <p>Bayangkan 4 karyawan bergaji Rp5 juta dan 1 direktur bergaji Rp100 juta. <strong>Mean (rata-rata)</strong> ikut tertarik tinggi menjadi Rp24 juta—kurang mencerminkan mayoritas. <strong>Median (nilai tengah)</strong> tetap Rp5 juta karena tahan terhadap nilai ekstrem! Jarak antara kuartil atas dan bawah disebut <strong>IQR</strong> ($Q_3 - Q_1$), dipakai untuk mendeteksi pencilan dengan pagar $[Q_1 - 1{,}5\,\text{IQR},\; Q_3 + 1{,}5\,\text{IQR}]$.</p>
                </div>
            </details>

            <h4>1.1 Varians Sampel &amp; Koefisien Korelasi Pearson</h4>
            <p>Untuk $n$ pasangan data $(x_i, y_i)$ dengan rata-rata $\bar{x}, \bar{y}$:</p>
            $$s_x^2 = \frac{1}{n-1}\sum_{i=1}^n (x_i - \bar{x})^2, \qquad r = \frac{\sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}} \in [-1, 1]$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Deteksi Pencilan &amp; Korelasi</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari Batas Pencilan Atas):</strong> Diketahui $Q_1 = 20$ dan $Q_3 = 40$. Hitung IQR dan batas atas pencilan menurut aturan Tukey.</p>
                    <p><strong>Penyelesaian:</strong> $\text{IQR} = 40 - 20 = 20$. Batas atas $= Q_3 + 1{,}5 \times \text{IQR} = 40 + 30 = 70$. Nilai di atas $70$ tergolong pencilan.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Kovarians dari Korelasi):</strong> Diketahui korelasi $r = 0{,}8$, simpangan baku $s_x = 5$, dan $s_y = 10$. Berapa kovarians sampel $s_{xy}$?</p>
                    <p><strong>Penyelesaian:</strong> Karena $r = \frac{s_{xy}}{s_x s_y}$, maka $s_{xy} = r \cdot s_x \cdot s_y = 0{,}8 \times 5 \times 10 = 40$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Diketahui kuartil $Q_1 = 12$ dan $Q_3 = 28$. Menurut aturan $1{,}5 \\times \\text{IQR}$, nilai terkecil yang mulai dianggap pencilan atas adalah nilai yang lebih besar dari...',
                options: ['52', '40', '44', '24'],
                answer: 0,
                clue: 'Hitung $\\text{IQR} = Q_3 - Q_1$, lalu hitung $Q_3 + 1{,}5 \\cdot \\text{IQR}$.',
                explanation: '$\\text{IQR} = 28 - 12 = 16$, sehingga batas atas $= 28 + 1{,}5(16) = 28 + 24 = 52$.'
            },
            {
                question: 'Jika korelasi Pearson antara variabel $X$ dan $Y$ adalah $r = -0{,}95$, pernyataan yang paling tepat adalah...',
                options: ['Hubungan linear negatif sangat kuat: saat $X$ naik, $Y$ cenderung turun', 'Hubungan kausalitas: $X$ pasti menyebabkan $Y$ turun', 'Tidak ada hubungan linear antara $X$ dan $Y$', 'Korelasi bernilai negatif karena data mengandung error'],
                answer: 0,
                clue: 'Tanda negatif menunjukkan arah berlawanan, dan $|r|$ mendekati 1 menunjukkan hubungan linear kuat (korelasi $\\neq$ kausalitas).',
                explanation: '$r = -0{,}95$ menunjukkan hubungan linear negatif yang sangat kuat, tanpa otomatis membuktikan sebab-akibat.'
            },
            {
                question: 'Ukuran pemusatan dan penyebaran yang paling tahan (robust) terhadap keberadaan outlier ekstrem adalah...',
                options: ['Median dan IQR', 'Mean dan Standar Deviasi', 'Mean dan Range', 'Varians dan Kovarians'],
                answer: 0,
                clue: 'Pilih ukuran berbasis posisi/persentil, bukan rata-rata kuadrat.',
                explanation: 'Median dan IQR hanya bergantung pada urutan persentil tengah sehingga tidak mudah bergeser oleh nilai ekstrem.'
            }
        ]
    },
    {
        id: 'as-2-anova',
        tier: 'Tahap 2 • Uji Hipotesis',
        title: '2. Uji Hipotesis Lanjut &amp; ANOVA Satu Arah',
        subtitle: 'Membandingkan rata-rata banyak kelompok dengan rasio varians $F$',
        xpReward: 120,
        labId: 'lab-as-anova',
        contentHtml: `
            <p>Jika ingin membandingkan rata-rata 2 kelompok kita memakai uji-$t$. Namun jika ada $k \ge 3$ kelompok (misal 3 metode belajar berbeda), melakukan banyak uji-$t$ memperbesar peluang salah positif ($\alpha$). Solusinya adalah <strong>ANOVA (Analysis of Variance)</strong>.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Logika Statistik $F$ di ANOVA</summary>
                <div class="spoiler-body">
                    <p>ANOVA membandingkan <strong>variasi antar kelompok</strong> (seberapa jauh rata-rata tiap kelompok satu sama lain) dengan <strong>variasi di dalam kelompok</strong> (acak/noise internal). Jika variasi antar kelompok jauh lebih besar daripada noise internalnya, maka rasio $F$ besar $\implies$ kelompok-kelompok tersebut memang berbeda nyata!</p>
                </div>
            </details>

            <h4>2.1 Dekomposisi Jumlah Kuadrat (Sum of Squares)</h4>
            <p>Total variasi ($SST$) terpecah menjadi variasi antar kelompok ($SSB$) dan variasi galat di dalam kelompok ($SSW$):</p>
            $$SST = SSB + SSW, \qquad MSB = \frac{SSB}{k - 1}, \qquad MSW = \frac{SSW}{N - k}, \qquad F = \frac{MSB}{MSW}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Tabel ANOVA Satu Arah</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Hitung Statistik $F$):</strong> Terdapat $k = 3$ kelompok dengan total $N = 18$ observasi. Diketahui $SSB = 60$ dan $SSW = 75$. Hitung nilai $F$.</p>
                    <p><strong>Penyelesaian:</strong> $df_1 = 3 - 1 = 2$, $df_2 = 18 - 3 = 15$. Maka $MSB = 60/2 = 30$, $MSW = 75/15 = 5$, dan $F = 30/5 = 6{,}0$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $SSW$ dari Statistik $F$):</strong> Untuk $k = 4$ kelompok dan $N = 24$ data, tercatat $SSB = 90$ dan $F = 5$. Berapa $SSW$?</p>
                    <p><strong>Penyelesaian:</strong> $MSB = 90 / (4-1) = 30$. Karena $F = MSB / MSW \implies 5 = 30 / MSW \implies MSW = 6$. Maka $SSW = MSW \times (24 - 4) = 6 \times 20 = 120$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Dalam ANOVA satu arah dengan $k = 4$ kelompok dan total $N = 28$ pengamatan, derajat bebas pembilang ($df_1$) dan penyebut ($df_2$) berturut-turut adalah...',
                options: ['3 dan 24', '4 dan 28', '3 dan 27', '4 dan 24'],
                answer: 0,
                clue: 'Gunakan $df_1 = k - 1$ dan $df_2 = N - k$.',
                explanation: '$df_1 = 4 - 1 = 3$ dan $df_2 = 28 - 4 = 24$.'
            },
            {
                question: 'Jika $MSB = 45$ dan $MSW = 9$, maka nilai statistik $F$ adalah...',
                options: ['5', '36', '0,2', '405'],
                answer: 0,
                clue: 'Rasio $F = MSB / MSW$.',
                explanation: '$F = 45 / 9 = 5$.'
            },
            {
                question: 'Hipotesis nol ($H_0$) dalam ANOVA satu arah menyatakan bahwa...',
                options: ['Rata-rata semua kelompok sama ($\\mu_1 = \\mu_2 = \\dots = \\mu_k$)', 'Semua kelompok memiliki varians nol', 'Minimal ada satu pasang kelompok yang rata-ratanya berbeda', 'Semua pengamatan bernilai sama'],
                answer: 0,
                clue: 'Hipotesis nol selalu menyatakan "tidak ada perbedaan" antar populasi.',
                explanation: '$H_0$ mengasumsikan seluruh rata-rata populasi kelompok identik.'
            }
        ]
    },
    {
        id: 'as-3-reg',
        tier: 'Tahap 3 • Pemodelan Prediktif',
        title: '3. Regresi Linear Berganda &amp; Evaluasi Model',
        subtitle: 'Ordinary Least Squares (OLS), $R^2$, Adjusted $R^2$, &amp; RMSE',
        xpReward: 130,
        labId: 'lab-as-reg',
        contentHtml: `
            <p>Regresi linear berganda memodelkan hubungan antara target $y$ dengan beberapa prediktor $x_1, x_2, \dots, x_p$: $\hat{y} = \beta_0 + \beta_1 x_1 + \dots + \beta_p x_p$.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Mengapa Ada Adjusted $R^2$?</summary>
                <div class="spoiler-body">
                    <p>$R^2$ biasa selalu naik (atau minimal tetap) setiap kali Anda menambahkan variabel baru—bahkan variabel acak tak berguna seperti "nomor sepatu terhadap harga rumah"! <strong>Adjusted $R^2$</strong> memberi penalti untuk variabel tambahan yang tidak benar-benar membantu menjelaskan $y$.</p>
                </div>
            </details>

            <h4>3.1 Koefisien Determinasi &amp; Galat Prediksi</h4>
            <p>Dengan $SSE = \sum (y_i - \hat{y}_i)^2$ dan $SST = \sum (y_i - \bar{y})^2$:</p>
            $$R^2 = 1 - \frac{SSE}{SST}, \qquad R^2_{\text{adj}} = 1 - (1 - R^2)\frac{n - 1}{n - p - 1}, \qquad \text{RMSE} = \sqrt{\frac{SSE}{n}}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: $R^2$ dan RMSE</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Cari $R^2$ dan RMSE):</strong> Pada $n = 25$ data, total variasi $SST = 500$ dan sisa galat kuadrat $SSE = 100$. Hitung $R^2$ dan $\text{RMSE}$.</p>
                    <p><strong>Penyelesaian:</strong> $R^2 = 1 - 100/500 = 0{,}80$ (80% variasi dijelaskan model). $\text{RMSE} = \sqrt{100/25} = \sqrt{4} = 2$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $SSE$ dari $R^2$):</strong> Jika model memiliki $R^2 = 0{,}75$ dan $SST = 400$, berapa $SSE$-nya?</p>
                    <p><strong>Penyelesaian:</strong> $0{,}75 = 1 - SSE/400 \implies SSE/400 = 0{,}25 \implies SSE = 100$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Sebuah model regresi menghasilkan $SST = 200$ dan $SSE = 50$. Nilai $R^2$ model tersebut adalah...',
                options: ['0,75', '0,25', '0,80', '0,50'],
                answer: 0,
                clue: 'Gunakan $R^2 = 1 - SSE/SST$.',
                explanation: '$R^2 = 1 - 50/200 = 1 - 0{,}25 = 0{,}75$.'
            },
            {
                question: 'Jika $n = 100$ data memiliki total galat kuadrat $SSE = 900$, maka nilai $\\text{RMSE}$ adalah...',
                options: ['3', '9', '30', '90'],
                answer: 0,
                clue: 'Hitung $\\sqrt{SSE / n}$.',
                explanation: '$\\text{RMSE} = \\sqrt{900 / 100} = \\sqrt{9} = 3$.'
            },
            {
                question: 'Masalah ketika dua atau lebih variabel prediktor saling berkorelasi sangat tinggi dalam regresi berganda disebut...',
                options: ['Multikolinearitas', 'Heteroskedastisitas', 'Overfitting acak', 'Autokorelasi nol'],
                answer: 0,
                clue: 'Istilahnya berasal dari kata "multi" dan "kolinear" (segaris).',
                explanation: 'Multikolinearitas membuat estimasi koefisien $\\beta_j$ menjadi tidak stabil dan variansnya membengkak.'
            }
        ]
    },
    {
        id: 'as-4-cls',
        tier: 'Tahap 4 • Data Mining: Klasifikasi',
        title: '4. Klasifikasi: Regresi Logistik &amp; Matriks Konfusi',
        subtitle: 'Fungsi Sigmoid, log-odds, Precision, Recall, &amp; F1-Score',
        xpReward: 130,
        labId: 'lab-as-cls',
        contentHtml: `
            <p>Ketika target berupa kategori biner (misal: <em>spam</em> vs <em>bukan spam</em>, <em>gagal bayar</em> vs <em>lancar</em>), kita memprediksi probabilitas kelas $1$ menggunakan <strong>Regresi Logistik</strong> dan mengevaluasinya dengan <strong>Matriks Konfusi</strong>.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Mengapa Akurasi Saja Bisa Menipu?</summary>
                <div class="spoiler-body">
                    <p>Misal dari 1000 transaksi kartu kredit, hanya 5 yang penipuan (<em>fraud</em>). Model malas yang menebak "semua transaksi aman" tetap punya <strong>akurasi 99,5%</strong>, tetapi gagal total menangkap penipu! Karena itu kita butuh <strong>Precision</strong> (seberapa tepat tebakan positif) dan <strong>Recall</strong> (seberapa banyak kasus positif asli yang berhasil tertangkap).</p>
                </div>
            </details>

            <h4>4.1 Sigmoid &amp; Metrik Evaluasi Klasifikasi</h4>
            <p>Fungsi Sigmoid memetakan skor linear $z = \beta_0 + \mathbf{\beta}^T \mathbf{x}$ ke peluang $[0, 1]$:</p>
            $$\sigma(z) = \frac{1}{1 + e^{-z}}, \qquad \text{Precision} = \frac{TP}{TP + FP}, \qquad \text{Recall} = \frac{TP}{TP + FN}, \qquad F_1 = \frac{2 \cdot P \cdot R}{P + R}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Sigmoid &amp; F1-Score</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Hitung Precision &amp; Recall):</strong> Dari hasil prediksi, didapat $TP = 40$, $FP = 10$, $FN = 10$, $TN = 140$. Hitung Precision, Recall, dan $F_1$.</p>
                    <p><strong>Penyelesaian:</strong> $P = 40 / (40+10) = 0{,}80$, $R = 40 / (40+10) = 0{,}80$, maka $F_1 = \frac{2(0{,}8)(0{,}8)}{0{,}8+0{,}8} = 0{,}80$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari Log-Odds $z$ dari Peluang):</strong> Jika regresi logistik memprediksi peluang $p = 0{,}80$, berapa nilai skor linear $z$ (<em>log-odds</em>)?</p>
                    <p><strong>Penyelesaian:</strong> $z = \ln\left(\frac{p}{1-p}\right) = \ln\left(\frac{0{,}8}{0{,}2}\right) = \ln(4) \approx 1{,}386$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Nilai fungsi Sigmoid $\\sigma(z) = \\frac{1}{1 + e^{-z}}$ tepat pada $z = 0$ adalah...',
                options: ['0,5', '0', '1', 'e'],
                answer: 0,
                clue: 'Substitusikan $e^0 = 1$.',
                explanation: '$\\sigma(0) = \\frac{1}{1 + 1} = 0{,}5$.'
            },
            {
                question: 'Diketahui $TP = 30$, $FP = 10$, dan $FN = 20$. Nilai Precision dan Recall berturut-turut adalah...',
                options: ['Precision = 0,75 dan Recall = 0,60', 'Precision = 0,60 dan Recall = 0,75', 'Precision = 0,75 dan Recall = 0,75', 'Precision = 0,50 dan Recall = 0,60'],
                answer: 0,
                clue: 'Precision membagi $TP$ dengan $(TP+FP)$, sedangkan Recall membagi $TP$ dengan $(TP+FN)$.',
                explanation: 'Precision $= 30/40 = 0{,}75$ dan Recall $= 30/50 = 0{,}60$.'
            },
            {
                question: 'Rata-rata harmonik antara Precision dan Recall disebut...',
                options: ['F1-Score', 'ROC-AUC', 'Specificity', 'Log-Loss'],
                answer: 0,
                clue: 'Rumusnya adalah $\\frac{2 P R}{P + R}$.',
                explanation: '$F_1$-Score adalah rata-rata harmonik Precision dan Recall.'
            }
        ]
    },
    {
        id: 'as-5-clu',
        tier: 'Tahap 5 • Data Mining: Unsupervised',
        title: '5. Clustering: K-Means &amp; Jarak Kemiripan',
        subtitle: 'Metrik Euclidean/Manhattan, pembaruan centroid, &amp; metode Elbow (WCSS)',
        xpReward: 140,
        labId: 'lab-as-clu',
        contentHtml: `
            <p>Pada pembelajaran tak terawasi (<em>unsupervised learning</em>), data tidak memiliki label. <strong>Clustering</strong> mengelompokkan titik data yang mirip ke dalam klaster yang sama, misalnya segmentasi pelanggan.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: Cara Kerja K-Means</summary>
                <div class="spoiler-body">
                    <p>Bayangkan membuka $K$ cabang toko kopi di sebuah kota: (1) Letakkan $K$ titik pusat (<em>centroid</em>) secara acak; (2) Setiap pelanggan memilih cabang terdekat; (3) Pindahkan lokasi cabang ke titik tengah rata-rata pelanggannya; ulangi langkah 2–3 sampai lokasi cabang tidak bergeser lagi!</p>
                </div>
            </details>

            <h4>5.1 Jarak Euclidean &amp; Fungsi Objektif WCSS</h4>
            <p>K-Means meminimalkan total kuadrat jarak dalam klaster (<em>Within-Cluster Sum of Squares</em>):</p>
            $$d(\mathbf{x}, \mathbf{\mu}) = \sqrt{\sum_{j=1}^d (x_j - \mu_j)^2}, \qquad \text{WCSS} = \sum_{k=1}^K \sum_{\mathbf{x}_i \in C_k} \|\mathbf{x}_i - \mathbf{\mu}_k\|^2$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Hitung Centroid &amp; Penugasan Titik</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Pembaruan Centroid):</strong> Klaster $C_1$ berisi tiga titik: $(2, 4)$, $(4, 6)$, dan $(6, 2)$. Di mana posisi <em>centroid</em> baru $\mu_1$?</p>
                    <p><strong>Penyelesaian:</strong> $\mu_1 = \left(\frac{2+4+6}{3},\; \frac{4+6+2}{3}\right) = (4, 4)$.</p>
                    <hr>
                    <p><strong>Soal Balik (Penugasan Titik ke Centroid Terdekat):</strong> Titik uji $P = (5, 3)$ dibandingkan ke $\mu_1 = (2, 3)$ dan $\mu_2 = (6, 5)$. Ke klaster mana $P$ masuk?</p>
                    <p><strong>Penyelesaian:</strong> $d(P, \mu_1)^2 = (5-2)^2 + (3-3)^2 = 9$, sedangkan $d(P, \mu_2)^2 = (5-6)^2 + (3-5)^2 = 1 + 4 = 5$. Karena $5 < 9$, $P$ masuk ke klaster $\mu_2$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Sebuah klaster berisi titik $(1, 5)$, $(3, 7)$, dan $(5, 3)$. Koordinat centroid barunya adalah...',
                options: ['(3, 5)', '(3, 3)', '(4, 5)', '(9, 15)'],
                answer: 0,
                clue: 'Hitung rata-rata koordinat $x$ dan rata-rata koordinat $y$.',
                explanation: '$\\bar{x} = (1+3+5)/3 = 3$ dan $\\bar{y} = (5+7+3)/3 = 5$, sehingga centroid $= (3, 5)$.'
            },
            {
                question: 'Dalam metode Elbow untuk memilih jumlah klaster $K$ optimal pada K-Means, grafik yang diamati adalah...',
                options: ['WCSS terhadap jumlah klaster $K$, mencari titik "siku" penurunan melandai', 'Akurasi terhadap jumlah iterasi', 'Slope regresi terhadap nilai $p$', 'Determinan matriks terhadap $K$'],
                answer: 0,
                clue: 'Saat $K$ bertambah, WCSS selalu turun, tetapi setelah $K$ optimal penurunannya menjadi sangat kecil.',
                explanation: 'Metode Elbow memplot WCSS vs $K$ dan memilih $K$ di titik tekukan (siku) grafik.'
            },
            {
                question: 'Jarak Euclidean antara titik $(1, 2)$ dan $(4, 6)$ adalah...',
                options: ['5', '7', '25', '3'],
                answer: 0,
                clue: 'Gunakan $\\sqrt{(4-1)^2 + (6-2)^2}$.',
                explanation: '$d = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$.'
            }
        ]
    },
    {
        id: 'as-6-pca',
        tier: 'Tahap 6 • Reduksi Dimensi &amp; Validasi',
        title: '6. Reduksi Dimensi (PCA) &amp; Cross-Validation',
        subtitle: 'Nilai eigen kovarians, varians terjelaskan, &amp; k-fold cross-validation',
        xpReward: 150,
        labId: 'lab-as-pca',
        contentHtml: `
            <p>Dataset modern sering memiliki puluhan hingga ratusan fitur. <strong>Principal Component Analysis (PCA)</strong> memampatkan dimensi data dengan memproyeksikannya ke arah varians terbesar, sementara <strong>Cross-Validation</strong> menjaga model dari <em>overfitting</em>.</p>

            <details class="spoiler">
                <summary>💡 Definisi Sederhana: PCA Ibarat Memotret Benda 3D</summary>
                <div class="spoiler-body">
                    <p>Jika Anda ingin memotret sebuah gitar (3D) ke foto 2D agar bentuknya paling jelas dikenali, Anda tidak akan memotretnya tepat dari ujung gagangnya (semua terlihat menyatu). Anda memotret dari depan agar <strong>bentangan terpanjangnya (varians terbesar)</strong> tertangkap. Itulah sumbu Komponen Utama Pertama ($PC_1$)!</p>
                </div>
            </details>

            <h4>6.1 Proporsi Varians Terjelaskan &amp; K-Fold CV</h4>
            <p>Jika $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_d$ adalah nilai eigen dari matriks kovarians $\Sigma$, maka proporsi informasi (varians) yang dipertahankan oleh $k$ komponen utama pertama adalah:</p>
            $$\text{Explained Variance Ratio} = \frac{\sum_{i=1}^k \lambda_i}{\sum_{j=1}^d \lambda_j}$$

            <details class="spoiler">
                <summary>🔄 Contoh Soal Bolak-Balik: Proporsi Varians PCA</summary>
                <div class="spoiler-body">
                    <p><strong>Soal Maju (Hitung Varians Terjelaskan):</strong> Matriks kovarians 3 fitur memiliki nilai eigen $\lambda_1 = 6{,}4$, $\lambda_2 = 2{,}6$, $\lambda_3 = 1{,}0$. Berapa persen varians yang dijelaskan oleh 2 komponen utama pertama ($PC_1 + PC_2$)?</p>
                    <p><strong>Penyelesaian:</strong> Total $= 6{,}4 + 2{,}6 + 1{,}0 = 10{,}0$. Rasio $= (6{,}4 + 2{,}6)/10 = 9{,}0/10 = 90\%$.</p>
                    <hr>
                    <p><strong>Soal Balik (Cari $\lambda_1$ Minimum):</strong> Dari total varians $12$, komponen utama pertama $PC_1$ diharapkan menjelaskan minimal $75\%$ informasi. Berapa nilai $\lambda_1$ minimal?</p>
                    <p><strong>Penyelesaian:</strong> $\lambda_1 \ge 0{,}75 \times 12 = 9$.</p>
                </div>
            </details>
        `,
        quiz: [
            {
                question: 'Sebuah dataset 4 fitur memiliki nilai eigen matriks kovarians $\\lambda = (5, 3, 1{,}5, 0{,}5)$. Berapa persen varians total yang ditangkap oleh $PC_1$ saja?',
                options: ['50%', '80%', '30%', '25%'],
                answer: 0,
                clue: 'Bagi $\\lambda_1$ dengan jumlah seluruh nilai eigen.',
                explanation: 'Total $= 5 + 3 + 1{,}5 + 0{,}5 = 10$. Proporsi $PC_1 = 5 / 10 = 50\\%$.'
            },
            {
                question: 'Dalam 5-fold cross-validation pada dataset berukuran $n = 200$, berapa banyak model yang dilatih secara total dan berapa ukuran set validasi di tiap fold?',
                options: ['5 model dilatih; masing-masing divalidasi pada 40 data', '1 model dilatih; divalidasi pada 40 data', '5 model dilatih; masing-masing divalidasi pada 160 data', '200 model dilatih; divalidasi pada 5 data'],
                answer: 0,
                clue: 'Pada $k$-fold CV, data dibagi menjadi $k$ bagian sama besar ($200 / 5 = 40$).',
                explanation: 'Ada 5 iterasi pelatihan; setiap iterasi memakai 4 bagian (160 data) untuk latih dan 1 bagian (40 data) untuk validasi.'
            },
            {
                question: 'Langkah pra-pemrosesan yang sangat disarankan sebelum menjalankan PCA (jika satuan antar fitur berbeda jauh, misalnya umur dalam tahun dan gaji dalam rupiah) adalah...',
                options: ['Standardisasi (Z-score scaling)', 'Mengurutkan baris berdasarkan abjad', 'Menghapus semua fitur kategori menjadi nol', 'Menggandakan jumlah baris'],
                answer: 0,
                clue: 'Tanpa penyamaan skala, fitur bernilai jutaan akan mendominasi varians.',
                explanation: 'Standardisasi ($z = (x - \\mu)/\\sigma$) memastikan setiap fitur memiliki varians awal 1 sehingga skalanya setara.'
            }
        ]
    }
];
