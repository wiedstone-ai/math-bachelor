// Ilustrasi Ligne Claire (objek, instrumen, grafik — tanpa figur manusia)

export function getHeaderCartoon() {
    return `
    <svg viewBox="0 0 120 80" width="60" height="40" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="108" height="64" rx="8" fill="#FFFDF5" stroke="#1E293B" stroke-width="3"/>
        <line x1="18" y1="60" x2="102" y2="60" stroke="#64748B" stroke-width="2"/>
        <line x1="18" y1="20" x2="18" y2="60" stroke="#64748B" stroke-width="2"/>
        <!-- Kurva ketahanan hidup S(x) menurun halus -->
        <path d="M 20 24 C 52 24, 72 34, 100 58" fill="none" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Perisai proteksi kecil -->
        <path d="M 86 20 L 98 24 L 98 33 C 98 38, 92 42, 86 44 C 80 42, 74 38, 74 33 L 74 24 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>
    </svg>`;
}

const STAGE_CARTOONS = {
    'act-1-mort': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#ECFDF5" stroke="#1E293B" stroke-width="3"/>
        <!-- Tabel Mortalita & kurva lx -->
        <rect x="24" y="24" width="84" height="82" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="24" y1="46" x2="108" y2="46" stroke="#1E293B" stroke-width="2"/>
        <line x1="66" y1="24" x2="66" y2="106" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="45" y="39" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#1E293B">x</text>
        <text x="87" y="39" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#0F766E">lx</text>
        <text x="45" y="65" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="10" fill="#475569">30</text>
        <text x="87" y="65" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="10" fill="#475569">95k</text>
        <text x="45" y="88" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="10" fill="#475569">60</text>
        <text x="87" y="88" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="10" fill="#475569">80k</text>
        <path d="M 126 32 C 164 33, 188 52, 214 98" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <text x="170" y="28" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#059669">S(x) = lx/l0</text>
    </svg>`,

    'act-2-force': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FFF1F2" stroke="#1E293B" stroke-width="3"/>
        <line x1="30" y1="102" x2="210" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="30" y1="22" x2="30" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Kurva Gompertz eksponensial naik -->
        <path d="M 36 96 Q 130 92, 202 28" fill="none" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
        <text x="148" y="40" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#DC2626">μx = B·cˣ</text>
        <text x="120" y="116" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="10" fill="#475569">Usia (x)</text>
    </svg>`,

    'act-3-lifeann': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#EFF6FF" stroke="#1E293B" stroke-width="3"/>
        <!-- Garis waktu arus kas pensiun + koin -->
        <line x1="28" y1="84" x2="212" y2="84" stroke="#1E293B" stroke-width="3"/>
        <circle cx="48" cy="52" r="11" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/>
        <text x="48" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="10" fill="#92400E">1</text>
        <circle cx="96" cy="52" r="11" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/>
        <text x="96" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="10" fill="#92400E">v·p</text>
        <circle cx="144" cy="52" r="11" fill="#FDE68A" stroke="#1E293B" stroke-width="2"/>
        <text x="144" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="9" fill="#92400E">v²₂p</text>
        <circle cx="192" cy="52" r="11" fill="#DBEAFE" stroke="#1E293B" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="192" y="56" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#1E3A8A">…</text>
        <text x="120" y="106" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#1D4ED8">äx = Σ vᵏ · ₖpx</text>
    </svg>`,

    'act-4-lifeins': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FEFCE8" stroke="#1E293B" stroke-width="3"/>
        <!-- Perisai Asuransi + Persamaan Identitas -->
        <path d="M 62 28 L 94 38 L 94 64 C 94 82, 78 96, 62 102 C 46 96, 30 82, 30 64 L 30 38 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/>
        <text x="62" y="69" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="#1E293B">Ax</text>
        <rect x="112" y="34" width="106" height="60" rx="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <text x="165" y="60" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#0F766E">Ax = 1 - d·äx</text>
        <text x="165" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="10" fill="#64748B">d = i / (1 + i)</text>
    </svg>`,

    'act-5-prem': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F5F3FF" stroke="#1E293B" stroke-width="3"/>
        <!-- Timbangan Ekuivalensi & Kurva Cadangan tVx -->
        <line x1="34" y1="98" x2="206" y2="98" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M 40 98 Q 115 90, 198 30" fill="none" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="40" cy="98" r="4" fill="#1E293B"/>
        <text x="48" y="88" font-family="Inter,sans-serif" font-weight="700" font-size="10" fill="#1E293B">0Vx=0</text>
        <text x="148" y="42" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#7C3AED">tVx = Ax+t - Px·äx+t</text>
    </svg>`,

    'act-6-risk': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F0FDF4" stroke="#1E293B" stroke-width="3"/>
        <!-- Proses Surplus U(t) naik oleh premi dan turun oleh lompatan klaim -->
        <line x1="28" y1="102" x2="212" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <polyline points="28,74 68,54 68,78 118,52 118,68 170,40 170,72 208,52" fill="none" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
        <text x="120" y="28" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#1E293B">S = X₁ + X₂ + … + XN</text>
    </svg>`
};

export function getStageCartoon(stageId) {
    return STAGE_CARTOONS[stageId] || getHeaderCartoon();
}
