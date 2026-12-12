/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Geometri Analitik & Analisis Vektor
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <ellipse cx="28" cy="28" rx="18" ry="11" transform="rotate(-25 28 28)" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
            <circle cx="28" cy="28" r="3" fill="#e11d48"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'ag-1-conics': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <ellipse cx="60" cy="45" rx="36" ry="20" fill="#d1fae5" stroke="#059669" stroke-width="2.2"/>
                <circle cx="40" cy="45" r="3" fill="#e11d48"/>
                <circle cx="80" cy="45" r="3" fill="#e11d48"/>
            </svg>
        `,
        'ag-2-space': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <polygon points="26,58 78,66 96,40 44,32" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>
                <line x1="60" y1="48" x2="60" y2="18" stroke="#e11d48" stroke-width="2.6"/>
                <polygon points="60,14 56,22 64,22" fill="#e11d48"/>
            </svg>
        `,
        'ag-3-curves': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <path d="M 22 64 Q 60 16 98 54" fill="none" stroke="#0284c7" stroke-width="2.6"/>
                <line x1="56" y1="36" x2="84" y2="26" stroke="#e11d48" stroke-width="2.2"/>
                <line x1="56" y1="36" x2="64" y2="60" stroke="#059669" stroke-width="2.2"/>
                <circle cx="56" cy="36" r="3.5" fill="#0f172a"/>
            </svg>
        `,
        'ag-4-dir': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <circle cx="60" cy="45" r="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                <line x1="60" y1="45" x2="84" y2="27" stroke="#e11d48" stroke-width="2.6"/>
                <line x1="60" y1="45" x2="88" y2="45" stroke="#059669" stroke-width="2.2" stroke-dasharray="3 2"/>
            </svg>
        `,
        'ag-5-green': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <circle cx="60" cy="45" r="25" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
                <polygon points="60,17 67,21 60,25" fill="#d97706"/>
                <text x="60" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">∮ = ∬</text>
            </svg>
        `,
        'ag-6-stokes': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <circle cx="60" cy="45" r="22" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
                <line x1="60" y1="45" x2="90" y2="25" stroke="#0284c7" stroke-width="2"/>
                <line x1="60" y1="45" x2="90" y2="65" stroke="#0284c7" stroke-width="2"/>
                <line x1="60" y1="45" x2="30" y2="25" stroke="#0284c7" stroke-width="2"/>
                <line x1="60" y1="45" x2="30" y2="65" stroke="#0284c7" stroke-width="2"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
