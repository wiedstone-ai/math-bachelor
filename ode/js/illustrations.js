/**
 * illustrations.js — Ilustrasi Kartun Bergaya Ligne Claire untuk ODELab ID
 * Menampilkan medan arah, kurva S, pegas osilasi, rangkaian RC, & radar fase tanpa karakter orang.
 */

export function getHeaderCartoon() {
    return `
        <svg viewBox="0 0 56 56" width="44" height="44" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="52" height="52" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <rect x="8" y="10" width="40" height="36" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
            <path d="M 12 36 Q 20 14 28 28 T 44 20" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-linecap="round"/>
            <text x="28" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">dy/dt</text>
        </svg>
    `;
}

export function getStageCartoon(stageId) {
    const panels = {
        'ode-1-intro': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Garis medan arah -->
                <line x1="26" y1="54" x2="34" y2="48" stroke="#94a3b8" stroke-width="1.6"/>
                <line x1="50" y1="42" x2="58" y2="38" stroke="#94a3b8" stroke-width="1.6"/>
                <line x1="74" y1="36" x2="82" y2="34" stroke="#94a3b8" stroke-width="1.6"/>
                <path d="M 22 60 Q 52 38 96 28" fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>
            </svg>
        `,
        'ode-2-separable': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <line x1="20" y1="26" x2="100" y2="26" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3"/>
                <path d="M 22 64 C 48 64 52 27 96 27" fill="none" stroke="#059669" stroke-width="2.6"/>
                <text x="86" y="22" font-size="9" font-weight="800" fill="#e11d48">K</text>
            </svg>
        `,
        'ode-3-linear1': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Simbol Kapasitor & Resistor -->
                <polyline points="24,45 34,45 38,39 44,51 50,39 56,51 60,45 70,45" fill="none" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="78" y1="34" x2="78" y2="56" stroke="#0284c7" stroke-width="2.8"/>
                <line x1="86" y1="34" x2="86" y2="56" stroke="#0284c7" stroke-width="2.8"/>
                <line x1="70" y1="45" x2="78" y2="45" stroke="#0f172a" stroke-width="1.8"/>
                <line x1="86" y1="45" x2="96" y2="45" stroke="#0f172a" stroke-width="1.8"/>
                <text x="60" y="26" text-anchor="middle" font-size="9" font-weight="800" fill="#0284c7">RC · dV/dt</text>
            </svg>
        `,
        'ode-4-order2': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Gelombang Teredam -->
                <path d="M 20 26 Q 28 66 36 45 T 52 45 T 68 45 T 96 45" fill="none" stroke="#0284c7" stroke-width="2.4"/>
                <line x1="20" y1="45" x2="98" y2="45" stroke="#cbd5e1" stroke-width="1.2"/>
            </svg>
        `,
        'ode-5-nonhomog': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Resonansi membesar -->
                <path d="M 22 45 Q 28 38 34 45 T 46 45 Q 54 24 62 45 T 78 45 Q 88 14 98 45" fill="none" stroke="#e11d48" stroke-width="2.3"/>
                <text x="38" y="26" font-size="9" font-weight="800" fill="#d97706">ω = ω₀</text>
            </svg>
        `,
        'ode-6-laplace': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <rect x="16" y="22" width="32" height="46" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <text x="32" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">f(t)</text>
                <path d="M 52 45 L 68 45" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
                <polygon points="70,45 64,41 64,49" fill="#0f172a"/>
                <rect x="72" y="22" width="32" height="46" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.7"/>
                <text x="88" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">F(s)</text>
            </svg>
        `,
        'ode-7-systems': `
            <svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="116" height="86" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
                <rect x="14" y="14" width="92" height="62" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
                <!-- Spiral menuju titik stabil -->
                <path d="M 90 26 C 90 66 30 66 30 42 C 30 24 72 24 72 44 C 72 54 46 54 52 43" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="55" cy="43" r="3.5" fill="#059669"/>
            </svg>
        `
    };
    return panels[stageId] || '';
}
