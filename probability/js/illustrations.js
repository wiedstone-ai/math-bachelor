/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire untuk ProbLab ID
 * Menampilkan benda, dadu, kartu, diagram, dan alat ukur tanpa karakter orang.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <!-- Dadu & Kurva Lonceng -->
            <rect x="10" y="16" width="22" height="22" rx="4" transform="rotate(-10 21 27)" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <circle cx="16" cy="22" r="1.8" fill="#e11d48"/>
            <circle cx="21" cy="27" r="1.8" fill="#e11d48"/>
            <circle cx="26" cy="32" r="1.8" fill="#e11d48"/>
            <rect x="25" y="24" width="22" height="22" rx="4" transform="rotate(8 36 35)" fill="#0284c7" stroke="#0f172a" stroke-width="1.8"/>
            <circle cx="31" cy="30" r="1.8" fill="#ffffff"/>
            <circle cx="41" cy="30" r="1.8" fill="#ffffff"/>
            <circle cx="31" cy="40" r="1.8" fill="#ffffff"/>
            <circle cx="41" cy="40" r="1.8" fill="#ffffff"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        // 1. Ruang Sampel & Peluang Klasik: Dadu, koin, & kartu As
        'prob-1-basics': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="22" y="18" width="32" height="46" rx="4" transform="rotate(-8 38 41)" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
                <text x="36" y="45" text-anchor="middle" font-size="18" font-weight="800" fill="#e11d48" transform="rotate(-8 38 41)">♠</text>
                <rect x="64" y="26" width="26" height="26" rx="5" transform="rotate(10 77 39)" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
                <circle cx="71" cy="33" r="2" fill="#0f172a"/>
                <circle cx="83" cy="33" r="2" fill="#0f172a"/>
                <circle cx="71" cy="45" r="2" fill="#0f172a"/>
                <circle cx="83" cy="45" r="2" fill="#0f172a"/>
                <circle cx="92" cy="64" r="11" fill="#fbbf24" stroke="#0f172a" stroke-width="1.7"/>
                <text x="92" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">1/6</text>
            </svg>
        `,
        // 2. Kombinatorika: Gembok kombinasi & susunan bola warna
        'prob-2-comb': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <!-- Gembok Kombinasi -->
                <path d="M 26 38 L 26 26 A 12 12 0 0 1 50 26 L 50 38" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
                <rect x="20" y="36" width="36" height="34" rx="5" fill="#fbbf24" stroke="#0f172a" stroke-width="1.8"/>
                <rect x="25" y="46" width="26" height="12" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
                <text x="38" y="56" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">n! / k!</text>
                <!-- Bola Warna -->
                <circle cx="78" cy="30" r="8" fill="#e11d48" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="98" cy="30" r="8" fill="#0284c7" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="78" cy="52" r="8" fill="#10b981" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="98" cy="52" r="8" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5"/>
                <path d="M 74 68 L 102 68" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="3 3"/>
            </svg>
        `,
        // 3. Peluang Bersyarat & Bayes: Diagram Venn & Kaca Pembesar
        'prob-3-bayes': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <circle cx="48" cy="45" r="20" fill="#38bdf8" fill-opacity="0.35" stroke="#0284c7" stroke-width="2"/>
                <circle cx="72" cy="45" r="20" fill="#f59e0b" fill-opacity="0.35" stroke="#d97706" stroke-width="2"/>
                <text x="39" y="48" font-size="11" font-weight="800" fill="#0369a1">A</text>
                <text x="77" y="48" font-size="11" font-weight="800" fill="#b45309">B</text>
                <circle cx="60" cy="45" r="12" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="69" y1="54" x2="80" y2="66" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
            </svg>
        `,
        // 4. Variabel Acak & Ekspektasi: Jungkat-jungkit titik tumpu E[X]
        'prob-4-rv': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <!-- Segitiga Titik Tumpu E[X] -->
                <polygon points="60,52 50,72 70,72" fill="#0284c7" stroke="#0f172a" stroke-width="1.7"/>
                <!-- Papan Jungkat-Jungkit -->
                <line x1="20" y1="50" x2="100" y2="50" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>
                <!-- Beban Probabilitas -->
                <rect x="24" y="34" width="14" height="14" rx="2" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="53" y="24" width="14" height="24" rx="2" fill="#10b981" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="82" y="38" width="14" height="10" rx="2" fill="#f43f5e" stroke="#0f172a" stroke-width="1.5"/>
                <text x="60" y="83" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">E[X]</text>
            </svg>
        `,
        // 5. Distribusi Populer: Histogram batang + kurva lonceng
        'prob-5-dist': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="24" y="56" width="10" height="12" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
                <rect x="36" y="42" width="10" height="26" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>
                <rect x="48" y="26" width="10" height="42" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>
                <rect x="60" y="26" width="10" height="42" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>
                <rect x="72" y="42" width="10" height="26" fill="#fcd34d" stroke="#d97706" stroke-width="1.2"/>
                <rect x="84" y="56" width="10" height="12" fill="#fde68a" stroke="#d97706" stroke-width="1.2"/>
                <path d="M 20 66 C 38 66 44 22 59 22 C 74 22 80 66 98 66" fill="none" stroke="#e11d48" stroke-width="2.2"/>
            </svg>
        `,
        // 6. CLT & Hukum Bilangan Besar: Banyak dadu berkumpul jadi kurva lonceng
        'prob-6-clt': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <!-- Dadu kecil -->
                <rect x="16" y="24" width="16" height="16" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="24" cy="32" r="1.8" fill="#0f172a"/>
                <rect x="16" y="48" width="16" height="16" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                <circle cx="21" cy="53" r="1.5" fill="#e11d48"/>
                <circle cx="27" cy="59" r="1.5" fill="#e11d48"/>
                <!-- Panah menuju kurva lonceng -->
                <path d="M 38 45 L 54 45" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
                <polygon points="56,45 50,41 50,49" fill="#0f172a"/>
                <path d="M 60 66 C 72 66 74 22 84 22 C 94 22 96 66 108 66 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
                <line x1="84" y1="22" x2="84" y2="66" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="3 2"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
