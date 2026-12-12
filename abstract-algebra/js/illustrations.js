/**
 * illustrations.js — Ilustrasi Ligne Claire untuk Struktur Aljabar
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <polygon points="28,12 44,40 12,40" fill="#bae6fd" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="28" cy="30" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'aa-1-group': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="24" y="16" width="72" height="58" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="24" y1="35" x2="96" y2="35" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="24" y1="54" x2="96" y2="54" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="48" y1="16" x2="48" y2="74" stroke="#cbd5e1" stroke-width="1.3"/>
                <line x1="72" y1="16" x2="72" y2="74" stroke="#cbd5e1" stroke-width="1.3"/>
                <text x="60" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">(G, *)</text>
            </svg>
        `,
        'aa-2-subgroup': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <polygon points="60,16 90,68 30,68" fill="#bbf7d0" stroke="#059669" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="60" cy="49" r="3.5" fill="#e11d48"/>
                <path d="M 48 49 A 12 12 0 1 1 60 61" fill="none" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3 2"/>
            </svg>
        `,
        'aa-3-lagrange': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="18" y="20" width="26" height="50" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
                <rect x="47" y="20" width="26" height="50" rx="4" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>
                <rect x="76" y="20" width="26" height="50" rx="4" fill="#bbf7d0" stroke="#059669" stroke-width="1.8"/>
                <text x="60" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">|H| membagi |G|</text>
            </svg>
        `,
        'aa-4-homo': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <ellipse cx="34" cy="45" rx="18" ry="26" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
                <ellipse cx="86" cy="45" rx="18" ry="26" fill="#ffffff" stroke="#059669" stroke-width="2"/>
                <path d="M 42 36 Q 60 28 78 36" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                <path d="M 42 54 Q 60 62 78 54" fill="none" stroke="#e11d48" stroke-width="1.8"/>
                <text x="60" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">φ</text>
            </svg>
        `,
        'aa-5-ring': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <circle cx="60" cy="45" r="24" fill="#fde68a" stroke="#d97706" stroke-width="2.4"/>
                <circle cx="60" cy="45" r="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
                <text x="60" y="81" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">(R, +, ·)</text>
            </svg>
        `,
        'aa-6-field': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="20" y="18" width="80" height="54" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="2"/>
                <text x="60" y="49" text-anchor="middle" font-size="15" font-weight="800" fill="#be123c">𝔽_p</text>
                <text x="60" y="64" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">a · a⁻¹ = 1</text>
            </svg>
        `
    };
    return panels[stageId] || '';
}
