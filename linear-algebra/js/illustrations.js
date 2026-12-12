/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Aljabar Linear I & II
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="10" y="10" width="36" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="16" y1="40" x2="36" y2="18" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
            <polygon points="39,15 31,18 36,23" fill="#0284c7"/>
            <line x1="16" y1="40" x2="40" y2="32" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
            <polygon points="43,31 35,30 37,36" fill="#059669"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'la-1-spl': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="24" y1="64" x2="96" y2="24" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="24" y1="28" x2="96" y2="60" stroke="#059669" stroke-width="2.4"/>
                <circle cx="60" cy="44" r="4.5" fill="#e11d48" stroke="#0f172a" stroke-width="1.2"/>
            </svg>
        `,
        'la-2-det': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <polygon points="32,64 72,64 90,26 50,26" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>
                <text x="61" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">det(A)</text>
            </svg>
        `,
        'la-3-vectorspace': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="30" y1="62" x2="86" y2="62" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="30" y1="62" x2="30" y2="24" stroke="#e11d48" stroke-width="2.4"/>
                <line x1="30" y1="62" x2="72" y2="30" stroke="#059669" stroke-width="2.2" stroke-dasharray="4 3"/>
                <text x="72" y="54" font-size="9" font-weight="800" fill="#0f172a">Span</text>
            </svg>
        `,
        'la-4-trans': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="20" y="30" width="26" height="26" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                <path d="M 52 43 L 66 43" stroke="#0f172a" stroke-width="2"/>
                <polygon points="68,43 62,39 62,47" fill="#0f172a"/>
                <polygon points="74,56 98,56 108,28 84,28" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
            </svg>
        `,
        'la-5-eigen': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="30" y1="60" x2="88" y2="26" stroke="#e11d48" stroke-width="2.6"/>
                <line x1="30" y1="60" x2="58" y2="44" stroke="#0284c7" stroke-width="3.2"/>
                <text x="64" y="62" font-size="10" font-weight="800" fill="#e11d48">Av = λv</text>
            </svg>
        `,
        'la-6-orthog': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="16" y="14" width="88" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="26" y1="60" x2="94" y2="60" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="26" y1="60" x2="72" y2="26" stroke="#d97706" stroke-width="2.4"/>
                <line x1="72" y1="26" x2="72" y2="60" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 3"/>
                <rect x="65" y="53" width="7" height="7" fill="none" stroke="#0f172a" stroke-width="1.2"/>
            </svg>
        `,
        'la-7-svd': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="16" y="26" width="22" height="38" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.7"/>
                <text x="45" y="49" font-size="12" font-weight="800" fill="#0f172a">=</text>
                <rect x="56" y="26" width="14" height="38" rx="2" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
                <rect x="74" y="34" width="14" height="22" rx="2" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/>
                <rect x="92" y="38" width="14" height="14" rx="2" fill="#bbf7d0" stroke="#059669" stroke-width="1.5"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
