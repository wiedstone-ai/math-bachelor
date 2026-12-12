// Ilustrasi Ligne Claire (objek, instrumen, grafik — tanpa figur manusia)

export function getHeaderCartoon() {
    return `
    <svg viewBox="0 0 120 80" width="60" height="40" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="108" height="64" rx="8" fill="#FFFDF5" stroke="#1E293B" stroke-width="3"/>
        <!-- Kurva S Logistik & Grid -->
        <line x1="18" y1="58" x2="102" y2="58" stroke="#64748B" stroke-width="2"/>
        <line x1="18" y1="20" x2="18" y2="58" stroke="#64748B" stroke-width="2"/>
        <line x1="18" y1="26" x2="102" y2="26" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M 20 55 C 44 54, 52 28, 100 26" fill="none" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="58" cy="41" r="4.5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
        <!-- Roda gigi kecil model -->
        <circle cx="92" cy="48" r="7" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>
        <circle cx="92" cy="48" r="2.5" fill="#1E293B"/>
    </svg>`;
}

const STAGE_CARTOONS = {
    'mm-1-dim': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FEFCE8" stroke="#1E293B" stroke-width="3"/>
        <!-- Penopang bandul -->
        <line x1="40" y1="22" x2="130" y2="22" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
        <line x1="85" y1="22" x2="112" y2="82" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="85" y1="22" x2="85" y2="92" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="112" cy="82" r="11" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Penggaris & label Pi -->
        <rect x="148" y="30" width="68" height="72" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <text x="182" y="55" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="#0F766E">[M][L][T]</text>
        <text x="182" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="13" fill="#1E293B">Π = τ√(g/L)</text>
    </svg>`,

    'mm-2-pop': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#ECFDF5" stroke="#1E293B" stroke-width="3"/>
        <!-- Sumbu & kurva logistik -->
        <line x1="30" y1="102" x2="210" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="30" y1="22" x2="30" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="30" y1="34" x2="208" y2="34" stroke="#DC2626" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="196" y="29" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#DC2626">K</text>
        <path d="M 32 96 C 75 95, 92 38, 204 35" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="105" cy="68" r="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>
        <text x="120" y="72" font-family="Inter,sans-serif" font-weight="700" font-size="10" fill="#1E293B">P = K/2</text>
    </svg>`,

    'mm-3-epi': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FFF1F2" stroke="#1E293B" stroke-width="3"/>
        <!-- 3 Kotak kompartemen S -> I -> R -->
        <rect x="20" y="42" width="44" height="44" rx="8" fill="#DBEAFE" stroke="#1E293B" stroke-width="2.5"/>
        <text x="42" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="#1D4ED8">S</text>
        <line x1="64" y1="64" x2="92" y2="64" stroke="#1E293B" stroke-width="2.5"/>
        <polygon points="92,59 100,64 92,69" fill="#1E293B"/>
        <text x="80" y="55" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">β</text>

        <rect x="100" y="42" width="44" height="44" rx="8" fill="#FEE2E2" stroke="#1E293B" stroke-width="2.5"/>
        <text x="122" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="#DC2626">I</text>
        <line x1="144" y1="64" x2="172" y2="64" stroke="#1E293B" stroke-width="2.5"/>
        <polygon points="172,59 180,64 172,69" fill="#1E293B"/>
        <text x="160" y="55" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">γ</text>

        <rect x="180" y="42" width="44" height="44" rx="8" fill="#D1FAE5" stroke="#1E293B" stroke-width="2.5"/>
        <text x="202" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="18" fill="#047857">R</text>
    </svg>`,

    'mm-4-opt': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#EFF6FF" stroke="#1E293B" stroke-width="3"/>
        <line x1="30" y1="102" x2="210" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="30" y1="20" x2="30" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Biaya simpan (naik linear) & Biaya pesan (hiperbola) -->
        <line x1="34" y1="98" x2="195" y2="38" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
        <path d="M 42 26 Q 75 76, 195 94" fill="none" stroke="#EA580C" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- Total Cost (U-shape) -->
        <path d="M 42 22 Q 108 86, 195 30" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="110" cy="56" r="5" fill="#10B981" stroke="#1E293B" stroke-width="2"/>
        <text x="110" y="114" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#0F766E">Q* (EOQ)</text>
    </svg>`,

    'mm-5-markov': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F5F3FF" stroke="#1E293B" stroke-width="3"/>
        <!-- Dua state lingkaran & panah transisi -->
        <circle cx="70" cy="65" r="24" fill="#DBEAFE" stroke="#1E293B" stroke-width="2.5"/>
        <text x="70" y="71" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="#1E3A8A">A</text>
        <circle cx="170" cy="65" r="24" fill="#FDE68A" stroke="#1E293B" stroke-width="2.5"/>
        <text x="170" y="71" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="16" fill="#92400E">B</text>
        <!-- Panah A -> B dan B -> A -->
        <path d="M 92 48 Q 120 26, 148 48" fill="none" stroke="#1E293B" stroke-width="2.2"/>
        <polygon points="146,43 153,50 143,51" fill="#1E293B"/>
        <path d="M 148 82 Q 120 104, 92 82" fill="none" stroke="#1E293B" stroke-width="2.2"/>
        <polygon points="94,87 87,80 97,79" fill="#1E293B"/>
        <text x="120" y="30" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">a</text>
        <text x="120" y="108" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">b</text>
    </svg>`,

    'mm-6-sim': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F0FDF4" stroke="#1E293B" stroke-width="3"/>
        <!-- Persegi Monte Carlo & seperempat lingkaran -->
        <rect x="34" y="22" width="84" height="84" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M 34 22 A 84 84 0 0 1 118 106 L 34 106 Z" fill="#BBF7D0" stroke="#059669" stroke-width="2"/>
        <circle cx="56" cy="82" r="2.8" fill="#059669"/>
        <circle cx="72" cy="58" r="2.8" fill="#059669"/>
        <circle cx="88" cy="88" r="2.8" fill="#059669"/>
        <circle cx="102" cy="40" r="2.8" fill="#DC2626"/>
        <circle cx="94" cy="30" r="2.8" fill="#DC2626"/>
        <text x="172" y="58" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="15" fill="#1E293B">π ≈ 4·(m/N)</text>
        <text x="172" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#0F766E">SE ∝ 1/√N</text>
    </svg>`
};

export function getStageCartoon(stageId) {
    return STAGE_CARTOONS[stageId] || getHeaderCartoon();
}
