/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Analisis Real I & II
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="8" y="12" width="40" height="32" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="12" y1="22" x2="44" y2="22" stroke="#10b981" stroke-width="1.5" stroke-dasharray="3 2"/>
            <line x1="12" y1="34" x2="44" y2="34" stroke="#10b981" stroke-width="1.5" stroke-dasharray="3 2"/>
            <text x="28" y="32" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">ε - δ</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'ra-1-completeness': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <line x1="18" y1="50" x2="102" y2="50" stroke="#94a3b8" stroke-width="2"/>
                <line x1="34" y1="50" x2="86" y2="50" stroke="#059669" stroke-width="5"/>
                <circle cx="34" cy="50" r="5" fill="#ffffff" stroke="#059669" stroke-width="2.2"/>
                <circle cx="86" cy="50" r="5" fill="#ffffff" stroke="#e11d48" stroke-width="2.2"/>
                <text x="86" y="34" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">sup S</text>
            </svg>
        `,
        'ra-2-sequences': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="14" y="34" width="92" height="22" fill="#d1fae5" stroke="#10b981" stroke-width="1.2" stroke-dasharray="3 2"/>
                <circle cx="24" cy="22" r="3" fill="#0284c7"/>
                <circle cx="36" cy="68" r="3" fill="#0284c7"/>
                <circle cx="48" cy="30" r="3" fill="#0284c7"/>
                <circle cx="60" cy="52" r="3" fill="#059669"/>
                <circle cx="72" cy="40" r="3" fill="#059669"/>
                <circle cx="84" cy="47" r="3" fill="#059669"/>
                <circle cx="96" cy="44" r="3" fill="#059669"/>
            </svg>
        `,
        'ra-3-continuity': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="44" y="28" width="32" height="34" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="3 2"/>
                <line x1="20" y1="68" x2="100" y2="22" stroke="#0f172a" stroke-width="2.4"/>
                <circle cx="60" cy="45" r="4" fill="#e11d48"/>
            </svg>
        `,
        'ra-4-uniform': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <path d="M 18 45 Q 32 22 46 45 T 74 45 T 102 45" fill="none" stroke="#0284c7" stroke-width="2.4"/>
                <text x="60" y="72" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Kontinu Seragam</text>
            </svg>
        `,
        'ra-5-darboux': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="24" y="40" width="18" height="30" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
                <rect x="42" y="30" width="18" height="40" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
                <rect x="60" y="22" width="18" height="48" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
                <rect x="24" y="48" width="18" height="22" fill="#bbf7d0" stroke="#059669" stroke-width="1.3"/>
                <rect x="42" y="40" width="18" height="30" fill="#bbf7d0" stroke="#059669" stroke-width="1.3"/>
                <rect x="60" y="32" width="18" height="38" fill="#bbf7d0" stroke="#059669" stroke-width="1.3"/>
                <text x="92" y="48" font-size="10" font-weight="800" fill="#0f172a">U-L</text>
            </svg>
        `,
        'ra-6-metric': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="36" y="21" width="48" height="48" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 2"/>
                <circle cx="60" cy="45" r="24" fill="none" stroke="#0284c7" stroke-width="2"/>
                <polygon points="60,21 84,45 60,69 36,45" fill="#fecdd3" fill-opacity="0.45" stroke="#e11d48" stroke-width="2"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
