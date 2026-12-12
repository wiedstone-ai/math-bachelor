/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire (Objek, Alat, & Grafik Keuangan)
 * Menampilkan benda ikonik, instrumen, dan grafik bergaya komik petualangan klasik tanpa karakter orang.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <!-- Buku / Papan Grafik -->
            <rect x="10" y="12" width="30" height="28" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <polyline points="14,33 21,25 27,28 35,17" fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="35" cy="17" r="2.2" fill="#059669"/>
            <!-- Kaca Pembesar Ligne Claire -->
            <circle cx="37" cy="34" r="9.5" fill="#bae6fd" fill-opacity="0.72" stroke="#0f172a" stroke-width="2"/>
            <path d="M 33 30 Q 37 27 41 30" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="44" y1="41" x2="50" y2="48" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="44" y1="41" x2="50" y2="48" stroke="#0f172a" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        // 1. Time Value of Money: Jam pasir kuningan & tangga tumpukan koin emas
        'stage-1-tvm': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <!-- Jam Pasir Kuningan -->
                <rect x="18" y="18" width="26" height="4" rx="1.5" fill="#b45309" stroke="#0f172a" stroke-width="1.4"/>
                <rect x="18" y="68" width="26" height="4" rx="1.5" fill="#b45309" stroke="#0f172a" stroke-width="1.4"/>
                <path d="M 21 22 L 41 22 L 31 45 L 41 68 L 21 68 L 31 45 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
                <path d="M 24 66 L 38 66 L 31 54 Z" fill="#f59e0b"/>
                <line x1="31" y1="45" x2="31" y2="56" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="2 2"/>
                <!-- Tangga Koin Bertumbuh -->
                <ellipse cx="64" cy="70" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="64" cy="64" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="81" cy="70" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="81" cy="64" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="81" cy="58" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="81" cy="52" rx="11" ry="4" fill="#fde68a" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="70" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="64" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="58" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="52" rx="11" ry="4" fill="#fcd34d" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="46" rx="11" ry="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
                <ellipse cx="98" cy="40" rx="11" ry="4" fill="#fef08a" stroke="#0f172a" stroke-width="1.4"/>
                <!-- Panah Pertumbuhan -->
                <path d="M 54 48 Q 76 38 96 22" fill="none" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
                <polygon points="98,20 90,21 95,28" fill="#059669"/>
            </svg>
        `,
        // 2. Probabilitas: Sepasang dadu, koin, & kurva lonceng
        'stage-2-prob': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <!-- Kartu Kurva Lonceng -->
                <rect x="54" y="16" width="52" height="40" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 58 48 C 68 48 72 24 80 24 C 88 24 92 48 102 48" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>
                <!-- Dadu Putih & Merah -->
                <rect x="16" y="24" width="26" height="26" rx="5" transform="rotate(-10 29 37)" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
                <circle cx="22" cy="31" r="2" fill="#e11d48"/>
                <circle cx="29" cy="37" r="2" fill="#e11d48"/>
                <circle cx="36" cy="43" r="2" fill="#e11d48"/>
                <rect x="34" y="48" width="24" height="24" rx="5" transform="rotate(8 46 60)" fill="#e11d48" stroke="#0f172a" stroke-width="1.8"/>
                <circle cx="40" cy="54" r="2" fill="#ffffff"/>
                <circle cx="52" cy="54" r="2" fill="#ffffff"/>
                <circle cx="40" cy="66" r="2" fill="#ffffff"/>
                <circle cx="52" cy="66" r="2" fill="#ffffff"/>
                <!-- Koin -->
                <circle cx="88" cy="69" r="10" fill="#fbbf24" stroke="#0f172a" stroke-width="1.6"/>
                <text x="88" y="73" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">%</text>
            </svg>
        `,
        // 3. Statistik & CAPM: Kaca pembesar memeriksa grafik regresi & candlestick
        'stage-3-stats': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <!-- Kertas Grafik -->
                <rect x="16" y="15" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <line x1="24" y1="63" x2="96" y2="63" stroke="#94a3b8" stroke-width="1.3"/>
                <line x1="24" y1="22" x2="24" y2="63" stroke="#94a3b8" stroke-width="1.3"/>
                <!-- Titik Scatter & Garis Beta -->
                <circle cx="34" cy="54" r="2.6" fill="#0284c7"/>
                <circle cx="44" cy="47" r="2.6" fill="#0284c7"/>
                <circle cx="52" cy="50" r="2.6" fill="#0284c7"/>
                <circle cx="64" cy="38" r="2.6" fill="#0284c7"/>
                <circle cx="75" cy="34" r="2.6" fill="#0284c7"/>
                <circle cx="86" cy="27" r="2.6" fill="#0284c7"/>
                <line x1="28" y1="58" x2="92" y2="25" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Kaca Pembesar -->
                <circle cx="76" cy="44" r="15" fill="#bae6fd" fill-opacity="0.45" stroke="#0f172a" stroke-width="2.2"/>
                <line x1="87" y1="55" x2="100" y2="69" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>
                <line x1="87" y1="55" x2="100" y2="69" stroke="#0f172a" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        `,
        // 4. Portofolio: Timbangan dua keranjang + perisai manajemen risiko
        'stage-4-portfolio': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <!-- Alas & Tiang Timbangan -->
                <rect x="44" y="70" width="32" height="6" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.5"/>
                <line x1="60" y1="20" x2="60" y2="70" stroke="#0f172a" stroke-width="2.4"/>
                <line x1="26" y1="28" x2="94" y2="24" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="60" cy="26" r="3.5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
                <!-- Keranjang Kiri (Saham) -->
                <line x1="26" y1="28" x2="18" y2="50" stroke="#475569" stroke-width="1.4"/>
                <line x1="26" y1="28" x2="34" y2="50" stroke="#475569" stroke-width="1.4"/>
                <path d="M 14 50 Q 26 62 38 50 Z" fill="#fbbf24" stroke="#0f172a" stroke-width="1.6"/>
                <circle cx="23" cy="48" r="4" fill="#38bdf8" stroke="#0f172a" stroke-width="1.2"/>
                <circle cx="30" cy="48" r="4" fill="#fb7185" stroke="#0f172a" stroke-width="1.2"/>
                <!-- Keranjang Kanan (Obligasi/Emas) -->
                <line x1="94" y1="24" x2="86" y2="46" stroke="#475569" stroke-width="1.4"/>
                <line x1="94" y1="24" x2="102" y2="46" stroke="#475569" stroke-width="1.4"/>
                <path d="M 82 46 Q 94 58 106 46 Z" fill="#34d399" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="89" y="39" width="10" height="7" rx="1.5" fill="#fde047" stroke="#0f172a" stroke-width="1.2"/>
            </svg>
        `,
        // 5. Time Series: Teropong kuningan & gelombang deret waktu + kompas
        'stage-5-timeseries': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <!-- Peta Gulung -->
                <rect x="14" y="16" width="92" height="58" rx="4" fill="#fefce8" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Gelombang Time Series -->
                <path d="M 20 56 Q 32 32 44 50 T 68 38 T 96 28" fill="none" stroke="#d97706" stroke-width="2.6" stroke-linecap="round"/>
                <line x1="20" y1="43" x2="98" y2="43" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
                <circle cx="96" cy="28" r="3.8" fill="#e11d48" stroke="#0f172a" stroke-width="1.2"/>
                <!-- Teropong Klasik -->
                <g transform="translate(36, 62) rotate(-18)">
                    <rect x="0" y="0" width="26" height="9" rx="2" fill="#b45309" stroke="#0f172a" stroke-width="1.5"/>
                    <rect x="24" y="-1.5" width="14" height="12" rx="2" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5"/>
                </g>
            </svg>
        `,
        // 6. Derivatif & Opsi: Gulungan kontrak bersegel lilin & pohon Binomial
        'stage-6-derivatives': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <!-- Kontrak Gulung -->
                <rect x="14" y="20" width="38" height="50" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <line x1="20" y1="30" x2="46" y2="30" stroke="#475569" stroke-width="1.6"/>
                <line x1="20" y1="38" x2="46" y2="38" stroke="#475569" stroke-width="1.6"/>
                <line x1="20" y1="46" x2="38" y2="46" stroke="#475569" stroke-width="1.6"/>
                <!-- Segel Lilin Merah -->
                <circle cx="42" cy="58" r="7" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                <!-- Pohon Binomial -->
                <line x1="64" y1="45" x2="88" y2="26" stroke="#0f172a" stroke-width="2"/>
                <line x1="64" y1="45" x2="88" y2="64" stroke="#0f172a" stroke-width="2"/>
                <line x1="88" y1="26" x2="104" y2="18" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="88" y1="26" x2="104" y2="34" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="88" y1="64" x2="104" y2="56" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="88" y1="64" x2="104" y2="72" stroke="#0f172a" stroke-width="1.6"/>
                <circle cx="64" cy="45" r="4.5" fill="#0284c7" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="88" cy="26" r="4.5" fill="#10b981" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="88" cy="64" r="4.5" fill="#f43f5e" stroke="#0f172a" stroke-width="1.4"/>
            </svg>
        `,
        // 7. Kalkulus Stokastik & Black-Scholes: Roket kotak-kotak merah-putih ikonik & jalur Brownian
        'stage-7-stochastic': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <!-- Jalur Gerak Brown -->
                <polyline points="14,72 24,62 31,68 42,50 52,58 64,42" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="3 3"/>
                <!-- Roket Kotak-kotak Merah Putih Ikonik -->
                <g transform="translate(82, 42) rotate(24)">
                    <path d="M 0 -28 Q 11 -12 9 16 L -9 16 Q -11 -12 0 -28 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
                    <path d="M 0 -28 Q 5 -18 5 -10 L -5 -10 Q -5 -18 0 -28 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.3"/>
                    <rect x="-8" y="-2" width="8" height="7" fill="#e11d48"/>
                    <rect x="0" y="5" width="8" height="7" fill="#e11d48"/>
                    <path d="M -9 10 L -16 22 L -6 16 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                    <path d="M 9 10 L 16 22 L 6 16 Z" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                    <!-- Api roket -->
                    <path d="M -4 16 L 0 27 L 4 16 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
                </g>
                <!-- Simbol Sigma / Greeks -->
                <text x="20" y="34" font-size="18" font-weight="800" fill="#be123c" font-family="Georgia, serif">Δ · Γ</text>
            </svg>
        `,
        // 8. Monte Carlo & Quant Modern: Monitor radar jalur acak & kompas
        'stage-8-montecarlo': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#be123c" stroke-width="2"/>
                <!-- Monitor Simulasi -->
                <rect x="16" y="14" width="72" height="52" rx="6" fill="#0f172a" stroke="#334155" stroke-width="2"/>
                <polyline points="22,40 36,30 50,35 66,22 82,25" fill="none" stroke="#34d399" stroke-width="1.8"/>
                <polyline points="22,40 36,42 50,36 66,41 82,34" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
                <polyline points="22,40 36,49 50,45 66,53 82,48" fill="none" stroke="#fb7185" stroke-width="1.8"/>
                <polyline points="22,40 36,36 50,41 66,30 82,39" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
                <rect x="42" y="66" width="20" height="6" fill="#475569" stroke="#0f172a" stroke-width="1.3"/>
                <rect x="34" y="72" width="36" height="4" rx="2" fill="#334155"/>
                <!-- Kompas / Target -->
                <circle cx="98" cy="56" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
                <polygon points="98,47 101,56 98,65 95,56" fill="#e11d48"/>
                <circle cx="98" cy="56" r="2" fill="#0f172a"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
