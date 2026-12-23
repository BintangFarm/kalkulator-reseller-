import { AdAllocationPreset, TargetMarginPreset } from '@/types/advertising';

export const AD_ALLOCATION_PRESETS: Record<
  Exclude<AdAllocationPreset, 'manual'>,
  { label: string; percent: number; description: string }
> = {
  conservative: {
    label: 'Konservatif (27,5%)',
    percent: 27.5,
    description: 'Fokus menjaga laba bersih tetap aman (25–30%).',
  },
  balanced: {
    label: 'Seimbang (35%)',
    percent: 35,
    description: 'Keseimbangan antara pertumbuhan penjualan dan profit (30–35%).',
  },
  growth: {
    label: 'Pertumbuhan (42,5%)',
    percent: 42.5,
    description: 'Agresif mengejar volume penjualan dan traffic (40–45%).',
  },
};

export const TARGET_MARGIN_PRESETS: Record<
  Exclude<TargetMarginPreset, 'manual'>,
  { label: string; percent: number; description: string }
> = {
  competitive: {
    label: 'Kompetitif (10%)',
    percent: 10,
    description: 'Harga bersaing untuk produk fast-moving.',
  },
  balanced: {
    label: 'Seimbang (15%)',
    percent: 15,
    description: 'Margin sehat untuk reseller dan dropshipper.',
  },
  high_profit: {
    label: 'Profit Tinggi (20%)',
    percent: 20,
    description: 'Margin tebal untuk produk unik atau branding sendiri.',
  },
};

export const DEFAULT_AD_VAT_PERCENT = 11;
