// Ilustrasi Ligne Claire (objek, instrumen, grafik — tanpa figur manusia)

export function getHeaderCartoon() {
    return `
    <svg viewBox="0 0 120 80" width="60" height="40" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="108" height="64" rx="8" fill="#FFFDF5" stroke="#1E293B" stroke-width="3"/>
        <line x1="18" y1="60" x2="102" y2="60" stroke="#64748B" stroke-width="2"/>
        <line x1="18" y1="20" x2="18" y2="60" stroke="#64748B" stroke-width="2"/>
        <circle cx="32" cy="48" r="3.5" fill="#2563EB"/>
        <circle cx="48" cy="42" r="3.5" fill="#2563EB"/>
        <circle cx="64" cy="34" r="3.5" fill="#F59E0B"/>
        <circle cx="80" cy="28" r="3.5" fill="#F59E0B"/>
        <circle cx="92" cy="24" r="3.5" fill="#059669"/>
        <line x1="22" y1="54" x2="98" y2="22" stroke="#0F766E" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
}

const STAGE_CARTOONS = {
    'as-1-eda': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#EFF6FF" stroke="#1E293B" stroke-width="3"/>
        <!-- Boxplot horizontal -->
        <line x1="28" y1="64" x2="176" y2="64" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="28" y1="50" x2="28" y2="78" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="176" y1="50" x2="176" y2="78" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="64" y="42" width="76" height="44" rx="4" fill="#93C5FD" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="98" y1="42" x2="98" y2="86" stroke="#1E3A8A" stroke-width="3.5"/>
        <!-- Outlier -->
        <circle cx="206" cy="64" r="5" fill="#DC2626" stroke="#1E293B" stroke-width="2"/>
        <text x="64" y="104" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">Q1</text>
        <text x="93" y="104" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E3A8A">Med</text>
        <text x="134" y="104" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">Q3</text>
        <text x="190" y="104" font-family="Inter,sans-serif" font-weight="700" font-size="10" fill="#DC2626">Outlier</text>
    </svg>`,

    'as-2-anova': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#ECFDF5" stroke="#1E293B" stroke-width="3"/>
        <line x1="24" y1="100" x2="216" y2="100" stroke="#1E293B" stroke-width="2.5"/>
        <!-- 3 kurva lonceng kelompok -->
        <path d="M 28 100 Q 56 28, 84 100" fill="rgba(59,130,246,0.25)" stroke="#2563EB" stroke-width="2.5"/>
        <path d="M 88 100 Q 116 24, 144 100" fill="rgba(245,158,11,0.25)" stroke="#D97706" stroke-width="2.5"/>
        <path d="M 148 100 Q 176 32, 204 100" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="2.5"/>
        <text x="120" y="25" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#1E293B">F = MSB / MSW</text>
    </svg>`,

    'as-3-reg': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FEFCE8" stroke="#1E293B" stroke-width="3"/>
        <line x1="30" y1="102" x2="210" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="30" y1="22" x2="30" y2="102" stroke="#1E293B" stroke-width="2.5"/>
        <line x1="38" y1="92" x2="198" y2="30" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
        <circle cx="56" cy="78" r="4.5" fill="#F59E0B" stroke="#1E293B" stroke-width="1.8"/>
        <circle cx="96" cy="76" r="4.5" fill="#F59E0B" stroke="#1E293B" stroke-width="1.8"/>
        <circle cx="136" cy="48" r="4.5" fill="#F59E0B" stroke="#1E293B" stroke-width="1.8"/>
        <circle cx="176" cy="42" r="4.5" fill="#F59E0B" stroke="#1E293B" stroke-width="1.8"/>
        <text x="172" y="92" font-family="Inter,sans-serif" font-weight="800" font-size="12" fill="#0F766E">OLS R²</text>
    </svg>`,

    'as-4-cls': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#FFF1F2" stroke="#1E293B" stroke-width="3"/>
        <!-- Matriks Konfusi 2x2 -->
        <rect x="34" y="26" width="54" height="40" fill="#BBF7D0" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="88" y="26" width="54" height="40" fill="#FECACA" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="34" y="66" width="54" height="40" fill="#FECACA" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="88" y="66" width="54" height="40" fill="#BBF7D0" stroke="#1E293B" stroke-width="2.5"/>
        <text x="61" y="51" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#065F46">TP</text>
        <text x="115" y="51" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#991B1B">FP</text>
        <text x="61" y="91" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#991B1B">FN</text>
        <text x="115" y="91" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#065F46">TN</text>
        <!-- Sigmoid mini -->
        <path d="M 156 96 C 176 96, 184 36, 212 36" fill="none" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <text x="184" y="112" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#1E293B">σ(z)</text>
    </svg>`,

    'as-5-clu': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F5F3FF" stroke="#1E293B" stroke-width="3"/>
        <!-- Klaster 1 (Biru) & Klaster 2 (Oranye) -->
        <circle cx="64" cy="48" r="26" fill="rgba(59,130,246,0.15)" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="54" cy="42" r="4" fill="#2563EB"/><circle cx="72" cy="54" r="4" fill="#2563EB"/><circle cx="58" cy="58" r="4" fill="#2563EB"/>
        <rect x="60" y="44" width="8" height="8" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>

        <circle cx="168" cy="76" r="28" fill="rgba(234,88,12,0.15)" stroke="#EA580C" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="156" cy="70" r="4" fill="#EA580C"/><circle cx="178" cy="84" r="4" fill="#EA580C"/><circle cx="176" cy="64" r="4" fill="#EA580C"/>
        <rect x="164" y="72" width="8" height="8" fill="#10B981" stroke="#1E293B" stroke-width="2"/>
    </svg>`,

    'as-6-pca': `
    <svg viewBox="0 0 240 130" width="210" height="114" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="228" height="118" rx="12" fill="#F0FDF4" stroke="#1E293B" stroke-width="3"/>
        <!-- Elips sebaran & sumbu PC1, PC2 -->
        <ellipse cx="120" cy="65" rx="68" ry="26" transform="rotate(-22 120 65)" fill="#DCFCE7" stroke="#059669" stroke-width="2"/>
        <line x1="56" y1="91" x2="184" y2="39" stroke="#1E293B" stroke-width="3"/>
        <polygon points="180,35 190,37 183,44" fill="#1E293B"/>
        <line x1="108" y1="36" x2="132" y2="94" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="192" y="34" font-family="Inter,sans-serif" font-weight="800" font-size="11" fill="#1E293B">PC1</text>
        <text x="136" y="105" font-family="Inter,sans-serif" font-weight="700" font-size="11" fill="#64748B">PC2</text>
    </svg>`
};

export function getStageCartoon(stageId) {
    return STAGE_CARTOONS[stageId] || getHeaderCartoon();
}
