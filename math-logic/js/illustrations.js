/**
 * illustrations.js — Ilustrasi Ligne Claire untuk math-logic
 * Menampilkan gerbang logika, diagram Venn, domino induksi, jam modulo, rekurensi, & graf.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="10" y="12" width="36" height="32" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <circle cx="23" cy="28" r="9" fill="#bae6fd" fill-opacity="0.6" stroke="#0284c7" stroke-width="1.8"/>
            <circle cx="33" cy="28" r="9" fill="#bbf7d0" fill-opacity="0.6" stroke="#059669" stroke-width="1.8"/>
            <text x="28" y="31" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">∀∃</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'logic-1-prop': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <path d="M 34 28 L 54 28 A 16 16 0 0 1 54 60 L 34 60 Z" fill="#a7f3d0" stroke="#059669" stroke-width="2"/>
                <line x1="20" y1="36" x2="34" y2="36" stroke="#0f172a" stroke-width="2"/>
                <line x1="20" y1="52" x2="34" y2="52" stroke="#0f172a" stroke-width="2"/>
                <line x1="70" y1="44" x2="94" y2="44" stroke="#0f172a" stroke-width="2"/>
                <text x="48" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#065f46">p∧q</text>
            </svg>
        `,
        'logic-2-sets': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <circle cx="48" cy="45" r="19" fill="#38bdf8" fill-opacity="0.35" stroke="#0284c7" stroke-width="2"/>
                <circle cx="72" cy="45" r="19" fill="#10b981" fill-opacity="0.35" stroke="#059669" stroke-width="2"/>
                <text x="38" y="49" font-size="11" font-weight="800" fill="#0369a1">A</text>
                <text x="77" y="49" font-size="11" font-weight="800" fill="#047857">B</text>
            </svg>
        `,
        'logic-3-proof': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="22" y="44" width="12" height="28" rx="2" transform="rotate(24 28 58)" fill="#fbbf24" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="44" y="40" width="12" height="32" rx="2" transform="rotate(14 50 56)" fill="#38bdf8" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="66" y="38" width="12" height="34" rx="2" fill="#10b981" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="86" y="38" width="12" height="34" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
                <text x="60" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">P(k) → P(k+1)</text>
            </svg>
        `,
        'logic-4-numtheory': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <circle cx="60" cy="45" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                <circle cx="60" cy="45" r="3" fill="#e11d48"/>
                <line x1="60" y1="45" x2="76" y2="33" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round"/>
                <text x="60" y="27" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">0</text>
                <text x="80" y="48" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">3</text>
                <text x="60" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="#0f172a">mod</text>
            </svg>
        `,
        'logic-5-recurrence': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <rect x="24" y="54" width="12" height="12" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/>
                <rect x="38" y="48" width="12" height="18" fill="#fcd34d" stroke="#d97706" stroke-width="1.3"/>
                <rect x="52" y="40" width="12" height="26" fill="#fbbf24" stroke="#d97706" stroke-width="1.3"/>
                <rect x="66" y="28" width="12" height="38" fill="#f59e0b" stroke="#d97706" stroke-width="1.3"/>
                <rect x="80" y="20" width="12" height="46" fill="#d97706" stroke="#b45309" stroke-width="1.3"/>
            </svg>
        `,
        'logic-6-graph': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <rect x="16" y="16" width="88" height="58" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="34" y1="30" x2="86" y2="30" stroke="#475569" stroke-width="2"/>
                <line x1="34" y1="30" x2="34" y2="60" stroke="#475569" stroke-width="2"/>
                <line x1="86" y1="30" x2="86" y2="60" stroke="#475569" stroke-width="2"/>
                <line x1="34" y1="60" x2="86" y2="30" stroke="#475569" stroke-width="2"/>
                <circle cx="34" cy="30" r="5" fill="#0284c7" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="86" cy="30" r="5" fill="#10b981" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="34" cy="60" r="5" fill="#e11d48" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="86" cy="60" r="5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
