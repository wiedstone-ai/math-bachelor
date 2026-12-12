/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire untuk CalcLab ID
 * Menampilkan benda, jangka geometri, kurva singgung, integral, roket, & peta kontur tanpa karakter orang.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="8" y="10" width="40" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M 13 38 Q 28 16 43 22" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="16" y1="30" x2="36" y2="14" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
            <circle cx="26" cy="22" r="3" fill="#e11d48"/>
            <text x="15" y="42" font-size="11" font-weight="800" fill="#059669" font-family="Georgia, serif">∫ dx</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        // 1. Limit: Kurva dengan lubang & panah mendekat dari kiri-kanan
        'calc-1-limit': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="22" y1="64" x2="96" y2="24" stroke="#059669" stroke-width="2.6"/>
                <circle cx="59" cy="44" r="5" fill="#ffffff" stroke="#e11d48" stroke-width="2.2"/>
                <path d="M 32 58 L 50 49" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>
                <polygon points="52,48 45,48 48,53" fill="#0284c7"/>
                <path d="M 86 30 L 68 39" stroke="#0284c7" stroke-width="2" stroke-linecap="round"/>
                <polygon points="66,40 73,40 70,35" fill="#0284c7"/>
            </svg>
        `,
        // 2. Turunan: Kurva parabola & garis singgung + spidometer
        'calc-2-deriv': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 24 64 Q 56 62 94 20" fill="none" stroke="#0284c7" stroke-width="2.5"/>
                <line x1="40" y1="64" x2="92" y2="26" stroke="#e11d48" stroke-width="2.2"/>
                <circle cx="66" cy="45" r="4" fill="#e11d48" stroke="#0f172a" stroke-width="1.2"/>
                <text x="26" y="34" font-size="11" font-weight="800" fill="#0f172a">dy/dx</text>
            </svg>
        `,
        // 3. Optimasi: Bukit maksimum dengan bendera puncak & jangka
        'calc-3-opt': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 22 66 Q 60 16 98 66" fill="#bae6fd" fill-opacity="0.45" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="36" y1="41" x2="84" y2="41" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="60" cy="41" r="4" fill="#e11d48"/>
                <text x="60" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">f'(x)=0</text>
            </svg>
        `,
        // 4. Integral: Batang-batang Riemann di bawah kurva
        'calc-4-integral': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="24" y="54" width="14" height="14" fill="#a7f3d0" stroke="#059669" stroke-width="1.2"/>
                <rect x="38" y="44" width="14" height="24" fill="#6ee7b7" stroke="#059669" stroke-width="1.2"/>
                <rect x="52" y="34" width="14" height="34" fill="#34d399" stroke="#059669" stroke-width="1.2"/>
                <rect x="66" y="26" width="14" height="42" fill="#10b981" stroke="#059669" stroke-width="1.2"/>
                <rect x="80" y="22" width="14" height="46" fill="#059669" stroke="#065f46" stroke-width="1.2"/>
                <path d="M 22 58 Q 58 46 96 20" fill="none" stroke="#0f172a" stroke-width="2.2"/>
            </svg>
        `,
        // 5. Aplikasi Integral: Dua kurva berpotongan (Surplus Ekonomi) & Silinder
        'calc-5-apps': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Area Surplus -->
                <polygon points="24,24 62,46 24,46" fill="#bae6fd"/>
                <polygon points="24,66 62,46 24,46" fill="#fde68a"/>
                <line x1="24" y1="24" x2="90" y2="62" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="24" y1="66" x2="90" y2="28" stroke="#d97706" stroke-width="2.2"/>
                <circle cx="62" cy="46" r="3.5" fill="#e11d48"/>
            </svg>
        `,
        // 6. Deret Tak Hingga: Tangga blok mengecil konvergen
        'calc-6-series': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="22" y="26" width="38" height="38" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="60" y="26" width="19" height="38" fill="#fcd34d" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="79" y="26" width="10" height="38" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
                <rect x="89" y="26" width="5" height="38" fill="#fef3c7" stroke="#0f172a" stroke-width="1.3"/>
                <text x="60" y="72" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">a / (1 - r)</text>
            </svg>
        `,
        // 7. Multivariabel & ODE: Peta kontur 2D & panah gradien
        'calc-7-multi': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <circle cx="60" cy="45" r="24" fill="#ffe4e6" stroke="#fb7185" stroke-width="1.5"/>
                <circle cx="60" cy="45" r="15" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
                <circle cx="60" cy="45" r="6" fill="#fda4af" stroke="#be123c" stroke-width="1.5"/>
                <line x1="72" y1="36" x2="88" y2="24" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="90,22 83,24 87,29" fill="#0f172a"/>
                <text x="24" y="28" font-size="10" font-weight="800" fill="#0f172a">∇f</text>
            </svg>
        `,
        // 8. Jacobian & Integral Lipat: Kisi polar melengkung
        'calc-8-jacobian': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 30 66 A 48 48 0 0 1 82 22" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
                <path d="M 46 66 A 32 32 0 0 1 86 36" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
                <path d="M 52 54 A 24 24 0 0 1 74 34 L 84 44 A 38 38 0 0 0 60 66 Z" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
                <text x="32" y="34" font-size="10" font-weight="800" fill="#0f172a">r dr dθ</text>
            </svg>
        `,
        // 9. Kalkulus Vektor: Pusaran Curl & Fluks Permukaan
        'calc-9-vector': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Panah Pusaran Curl -->
                <path d="M 42 45 A 18 18 0 1 1 60 63" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-linecap="round"/>
                <polygon points="40,42 46,48 38,50" fill="#e11d48"/>
                <circle cx="60" cy="45" r="4" fill="#0284c7"/>
                <text x="60" y="29" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">∇ × F</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
