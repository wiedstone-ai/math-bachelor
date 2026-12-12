/**
 * illustrations.js — Ilustrasi Ligne Claire untuk PDE & Deret Fourier
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="8" y="10" width="40" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M 12 28 Q 20 14 28 28 T 44 28" fill="none" stroke="#e11d48" stroke-width="2.4"/>
            <text x="28" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#0284c7">∂²u</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'pde-1-class': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <text x="60" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">B² - 4AC</text>
            </svg>
        `,
        'pde-2-fourier': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <polyline points="22,60 40,60 40,28 76,28 76,60 98,60" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                <path d="M 22 58 Q 38 64 40 44 T 58 26 T 76 44 T 98 58" fill="none" stroke="#059669" stroke-width="2.2"/>
            </svg>
        `,
        'pde-3-heat': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 22 64 Q 60 14 98 64" fill="none" stroke="#e11d48" stroke-width="2.2"/>
                <path d="M 22 64 Q 60 36 98 64" fill="none" stroke="#f59e0b" stroke-width="2"/>
                <path d="M 22 64 Q 60 52 98 64" fill="none" stroke="#0284c7" stroke-width="2"/>
            </svg>
        `,
        'pde-4-wave': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 22 45 Q 41 20 60 45 T 98 45" fill="none" stroke="#0284c7" stroke-width="2.4"/>
                <path d="M 22 45 Q 41 70 60 45 T 98 45" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 2"/>
                <circle cx="60" cy="45" r="3.5" fill="#e11d48"/>
            </svg>
        `,
        'pde-5-laplace': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="32" y="18" width="56" height="54" rx="4" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="32" y1="18" x2="88" y2="18" stroke="#e11d48" stroke-width="4"/>
                <text x="60" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#b45309">∇²u = 0</text>
            </svg>
        `,
        'pde-6-fdm': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="60" y1="24" x2="60" y2="66" stroke="#0f172a" stroke-width="2"/>
                <line x1="36" y1="45" x2="84" y2="45" stroke="#0f172a" stroke-width="2"/>
                <circle cx="60" cy="45" r="5" fill="#e11d48"/>
                <circle cx="60" cy="24" r="4" fill="#0284c7"/>
                <circle cx="60" cy="66" r="4" fill="#0284c7"/>
                <circle cx="36" cy="45" r="4" fill="#0284c7"/>
                <circle cx="84" cy="45" r="4" fill="#0284c7"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
