import { MarketplaceFeeConfig } from '@/types/marketplace';

/**
 * Konfigurasi tarif Tokopedia / TikTok Shop.
 * Catatan: Nilai bawaan adalah contoh/fixture pengembangan dan ditandai belum diverifikasi.
 */
export const TOKOPEDIA_DEFAULT_FEES: MarketplaceFeeConfig = {
  platform: 'tokopedia',
  platformName: 'Tokopedia / TikTok Shop',
  categoryName: 'Power Merchant / Reguler (Contoh)',
  isVerified: false,
  lastUpdated: '2026-01-01',
  components: [
    {
      id: 'tokopedia-platform',
      name: 'Komisi Platform',
      enabled: true,
      percentage: 6.5,
      fixedAmount: 0,
      maxAmount: null,
      basis: 'seller_revenue',
      referenceSource: 'Tokopedia Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'tokopedia-dynamic',
      name: 'Komisi Dinamis (Dengan Batas Maks)',
      enabled: false,
      percentage: 3.5,
      fixedAmount: 0,
      maxAmount: 10000,
      basis: 'seller_revenue',
      referenceSource: 'Tokopedia Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'tokopedia-order-process',
      name: 'Biaya Proses Pesanan',
      enabled: true,
      percentage: 0,
      fixedAmount: 1250,
      maxAmount: null,
      basis: 'per_order',
      referenceSource: 'Tokopedia Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'tokopedia-affiliate',
      name: 'Komisi Affiliate',
      enabled: false,
      percentage: 5.0,
      fixedAmount: 0,
      maxAmount: null,
      basis: 'seller_revenue',
      isVerified: false,
    },
  ],
};
