/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Fungsi Variabel Kompleks
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <circle cx="28" cy="28" r="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="12" y1="28" x2="44" y2="28" stroke="#cbd5e1" stroke-width="1.2"/>
            <line x1="28" y1="12" x2="28" y2="44" stroke="#cbd5e1" stroke-width="1.2"/>
            <line x1="28" y1="28" x2="39" y2="17" stroke="#e11d48" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="39" cy="17" r="2.8" fill="#e11d48"/>
            <text x="19" y="23" font-size="10" font-weight="800" fill="#0284c7" font-family="Georgia, serif">i</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'ca-1-argand': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <circle cx="60" cy="45" r="26" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <line x1="60" y1="45" x2="80" y2="29" stroke="#059669" stroke-width="2.4"/>
                <circle cx="80" cy="29" r="3.5" fill="#e11d48"/>
                <text x="72" y="54" font-size="9.5" font-weight="800" fill="#0f172a">re^(iθ)</text>
            </svg>
        `,
        'ca-2-cr': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 28 62 Q 60 44 88 22" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <path d="M 28 24 Q 60 44 88 64" fill="none" stroke="#10b981" stroke-width="2.2"/>
                <text x="60" y="70" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">90° Konformal</text>
            </svg>
        `,
        'ca-3-elem': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 60 45 C 66 36 74 45 66 54 C 54 62 40 48 48 32 C 60 18 88 26 86 52" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <circle cx="60" cy="45" r="3" fill="#e11d48"/>
            </svg>
        `,
        'ca-4-cauchy': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <ellipse cx="60" cy="45" rx="34" ry="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/>
                <polygon points="60,18 66,22 60,26" fill="#0284c7"/>
                <circle cx="60" cy="45" r="4" fill="#e11d48"/>
                <text x="60" y="60" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">∮ f(z)dz</text>
            </svg>
        `,
        'ca-5-laurent': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <circle cx="60" cy="45" r="28" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/>
                <circle cx="60" cy="45" r="11" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
                <text x="60" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">×</text>
            </svg>
        `,
        'ca-6-residue': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <circle cx="60" cy="45" r="26" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.2"/>
                <text x="48" y="48" font-size="12" font-weight="800" fill="#be123c">×</text>
                <text x="68" y="44" font-size="12" font-weight="800" fill="#be123c">×</text>
                <text x="60" y="62" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">2πi Σ Res</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
