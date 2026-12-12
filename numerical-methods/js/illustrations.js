/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Metode Numerik
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="10" y="10" width="36" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="16" y1="34" x2="40" y2="34" stroke="#94a3b8" stroke-width="1.4"/>
            <path d="M 16 38 Q 28 28 38 14" fill="none" stroke="#0284c7" stroke-width="2.2"/>
            <circle cx="29" cy="34" r="3" fill="#e11d48"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'nm-1-bisect': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <line x1="20" y1="45" x2="100" y2="45" stroke="#0f172a" stroke-width="2"/>
                <line x1="24" y1="30" x2="24" y2="60" stroke="#059669" stroke-width="3"/>
                <line x1="96" y1="30" x2="96" y2="60" stroke="#059669" stroke-width="3"/>
                <line x1="60" y1="24" x2="60" y2="66" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="3 2"/>
            </svg>
        `,
        'nm-2-newton': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <line x1="16" y1="64" x2="104" y2="64" stroke="#94a3b8" stroke-width="1.5"/>
                <path d="M 24 68 Q 62 62 94 20" fill="none" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="56" y1="64" x2="88" y2="28" stroke="#e11d48" stroke-width="2"/>
                <circle cx="56" cy="64" r="3.5" fill="#e11d48"/>
            </svg>
        `,
        'nm-3-linear': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="24" y="20" width="32" height="50" rx="3" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                <rect x="64" y="20" width="32" height="50" rx="3" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
                <text x="40" y="49" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">L</text>
                <text x="80" y="49" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">U</text>
            </svg>
        `,
        'nm-4-interp': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <path d="M 20 60 Q 42 20 60 45 T 100 30" fill="none" stroke="#0284c7" stroke-width="2.4"/>
                <circle cx="20" cy="60" r="4" fill="#e11d48"/>
                <circle cx="48" cy="34" r="4" fill="#e11d48"/>
                <circle cx="74" cy="50" r="4" fill="#e11d48"/>
                <circle cx="100" cy="30" r="4" fill="#e11d48"/>
            </svg>
        `,
        'nm-5-int': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <polygon points="24,66 24,48 58,36 58,66" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>
                <polygon points="58,66 58,36 94,24 94,66" fill="#fcd34d" stroke="#d97706" stroke-width="1.6"/>
                <path d="M 24 48 Q 58 32 94 24" fill="none" stroke="#0f172a" stroke-width="2.2"/>
            </svg>
        `,
        'nm-6-rk4': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <path d="M 20 66 Q 62 58 98 22" fill="none" stroke="#059669" stroke-width="2.6"/>
                <polyline points="20,66 58,52 96,26" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2"/>
                <text x="40" y="34" font-size="11" font-weight="800" fill="#be123c">RK4</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
