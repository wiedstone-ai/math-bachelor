/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire untuk MathStat ID
 * Menampilkan benda, instrumen kalkulus, kurva densitas, dan diagram tanpa karakter orang.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <!-- Kurva Lonceng & Integral -->
            <rect x="8" y="10" width="40" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M 12 38 C 20 38 22 17 28 17 C 34 17 36 38 44 38 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
            <text x="15" y="24" font-size="12" font-weight="800" fill="#e11d48" font-family="Georgia, serif">∫</text>
            <text x="38" y="24" font-size="11" font-weight="800" fill="#059669" font-family="Georgia, serif">μ</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        // 1. Taylor & Maclaurin: Penggaris lengkung & tumpukan polinomial
        'ms-1-taylor': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Kurva e^x -->
                <path d="M 24 64 Q 58 60 94 22" fill="none" stroke="#059669" stroke-width="2.6"/>
                <!-- Aproksimasi garis & parabola -->
                <line x1="24" y1="64" x2="92" y2="42" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>
                <path d="M 24 64 Q 58 56 92 28" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="32" y="34" font-size="11" font-weight="800" fill="#0f172a">Σ xⁿ/n!</text>
            </svg>
        `,
        // 2. PDF & CDF: Kurva densitas terarsir (luas integral)
        'ms-2-pdf': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Area terarsir -->
                <path d="M 46 64 L 46 38 C 54 24 64 24 72 38 L 72 64 Z" fill="#6ee7b7" stroke="none"/>
                <path d="M 22 64 C 36 64 46 22 60 22 C 74 22 84 64 98 64" fill="none" stroke="#059669" stroke-width="2.4"/>
                <line x1="46" y1="38" x2="46" y2="64" stroke="#0f172a" stroke-width="1.4"/>
                <line x1="72" y1="38" x2="72" y2="64" stroke="#0f172a" stroke-width="1.4"/>
                <text x="60" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">∫ f(x)</text>
            </svg>
        `,
        // 3. MGF: Mesin roda gigi yang menghasilkan μ, σ², skewness
        'ms-3-mgf': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <!-- Roda Gigi -->
                <circle cx="44" cy="45" r="18" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="6 3"/>
                <circle cx="44" cy="45" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Kotak Output Momen -->
                <rect x="70" y="20" width="36" height="50" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <text x="88" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">E[X]</text>
                <text x="88" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">E[X²]</text>
                <text x="88" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#64748b">M'(0)</text>
            </svg>
        `,
        // 4. Keluarga Distribusi: Berbagai bentuk kurva berwarna
        'ms-4-families': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Eksponensial -->
                <path d="M 22 24 Q 36 58 96 64" fill="none" stroke="#e11d48" stroke-width="2.2"/>
                <!-- Chi-Square / Gamma -->
                <path d="M 22 64 Q 38 22 58 46 T 96 64" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
                <!-- Normal -->
                <path d="M 26 64 C 44 64 52 24 66 24 C 80 24 88 64 102 64" fill="none" stroke="#0284c7" stroke-width="2.2"/>
            </svg>
        `,
        // 5. Multivariat & Jacobian: Elips kontur & kisi transformasi
        'ms-5-joint': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <ellipse cx="60" cy="45" rx="30" ry="14" transform="rotate(-25 60 45)" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
                <ellipse cx="60" cy="45" rx="18" ry="8" transform="rotate(-25 60 45)" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
                <circle cx="60" cy="45" r="3" fill="#e11d48"/>
                <text x="24" y="29" font-size="10" font-weight="800" fill="#0f172a">|dx/dy|</text>
            </svg>
        `,
        // 6. MLE: Kurva gunung likelihood dengan bendera puncak
        'ms-6-mle': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Kurva Log-Likelihood -->
                <path d="M 22 64 Q 60 18 98 64" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
                <!-- Bendera Puncak MLE -->
                <line x1="60" y1="22" x2="60" y2="64" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3 2"/>
                <polygon points="60,20 74,25 60,30" fill="#e11d48" stroke="#0f172a" stroke-width="1.2"/>
                <circle cx="60" cy="41" r="3.5" fill="#e11d48"/>
                <text x="60" y="72" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">θ̂ MLE</text>
            </svg>
        `,
        // 7. Inferensi & Uji Hipotesis: Dua kurva H0 vs H1 beririsan
        'ms-7-inference': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- H0 -->
                <path d="M 18 64 C 30 64 36 26 46 26 C 56 26 62 64 74 64" fill="#bae6fd" fill-opacity="0.55" stroke="#0284c7" stroke-width="2"/>
                <!-- H1 -->
                <path d="M 46 64 C 58 64 64 26 74 26 C 84 26 90 64 102 64" fill="#fecdd3" fill-opacity="0.55" stroke="#e11d48" stroke-width="2"/>
                <!-- Garis Kritis -->
                <line x1="60" y1="20" x2="60" y2="66" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="3 2"/>
                <text x="36" y="24" font-size="9" font-weight="800" fill="#0284c7">H₀</text>
                <text x="80" y="24" font-size="9" font-weight="800" fill="#e11d48">H₁</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
