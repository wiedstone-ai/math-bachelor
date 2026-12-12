/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Riset Operasi
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <polygon points="14,42 14,18 32,18 42,30 34,42" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
            <circle cx="32" cy="18" r="3.5" fill="#e11d48"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'or-1-lp': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <polygon points="24,70 24,26 56,26 84,48 84,70" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>
                <circle cx="56" cy="26" r="4.5" fill="#e11d48"/>
            </svg>
        `,
        'or-2-simplex': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <polygon points="30,68 44,24 88,36 74,68" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
                <path d="M 30 68 L 44 24 L 88 36" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="3 2"/>
                <circle cx="88" cy="36" r="4" fill="#e11d48"/>
            </svg>
        `,
        'or-3-network': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <line x1="22" y1="45" x2="54" y2="24" stroke="#e11d48" stroke-width="2.6"/>
                <line x1="54" y1="24" x2="96" y2="45" stroke="#e11d48" stroke-width="2.6"/>
                <line x1="22" y1="45" x2="54" y2="66" stroke="#94a3b8" stroke-width="1.8"/>
                <line x1="54" y1="66" x2="96" y2="45" stroke="#94a3b8" stroke-width="1.8"/>
                <circle cx="22" cy="45" r="5" fill="#0284c7"/>
                <circle cx="54" cy="24" r="5" fill="#e11d48"/>
                <circle cx="54" cy="66" r="5" fill="#64748b"/>
                <circle cx="96" cy="45" r="5" fill="#059669"/>
            </svg>
        `,
        'or-4-queue': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <circle cx="28" cy="45" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="48" cy="45" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="68" cy="45" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4"/>
                <rect x="86" y="30" width="18" height="30" rx="4" fill="#fbbf24" stroke="#0f172a" stroke-width="1.6"/>
            </svg>
        `,
        'or-5-decision': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="22" y="20" width="76" height="50" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="22" y1="45" x2="98" y2="45" stroke="#cbd5e1" stroke-width="1.4"/>
                <line x1="60" y1="20" x2="60" y2="70" stroke="#cbd5e1" stroke-width="1.4"/>
                <text x="41" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">+100</text>
                <text x="79" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">-40</text>
            </svg>
        `,
        'or-6-evpi': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="22" y="38" width="14" height="14" fill="#0284c7" stroke="#0f172a" stroke-width="1.4"/>
                <line x1="36" y1="45" x2="64" y2="28" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="36" y1="45" x2="64" y2="62" stroke="#0f172a" stroke-width="1.8"/>
                <circle cx="68" cy="28" r="6" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="68" cy="62" r="6" fill="#fbbf24" stroke="#0f172a" stroke-width="1.4"/>
                <text x="90" y="32" font-size="10" font-weight="800" fill="#059669">EMV</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
