import { MarketplaceFeeConfig } from '@/types/marketplace';

/**
 * Konfigurasi tarif Shopee.
 * Catatan: Nilai bawaan adalah contoh/fixture pengembangan dan ditandai belum diverifikasi
 * hingga pengguna memverifikasi dengan Seller Center resmi.
 */
export const SHOPEE_DEFAULT_FEES: MarketplaceFeeConfig = {
  platform: 'shopee',
  platformName: 'Shopee',
  categoryName: 'Umum / Non-Mall (Contoh)',
  isVerified: false,
  lastUpdated: '2026-01-01',
  components: [
    {
      id: 'shopee-admin',
      name: 'Biaya Administrasi Kategori',
      enabled: true,
      percentage: 5.25,
      fixedAmount: 0,
      maxAmount: null,
      basis: 'seller_revenue',
      referenceSource: 'Shopee Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'shopee-order-process',
      name: 'Biaya Proses Pesanan',
      enabled: true,
      percentage: 0,
      fixedAmount: 1250,
      maxAmount: null,
      basis: 'per_order',
      referenceSource: 'Shopee Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'shopee-promo',
      name: 'Program Promosi / Gratis Ongkir Xtra',
      enabled: false,
      percentage: 4.0,
      fixedAmount: 0,
      maxAmount: 20000,
      basis: 'seller_revenue',
      referenceSource: 'Shopee Seller Center (Contoh)',
      isVerified: false,
    },
    {
      id: 'shopee-affiliate',
      name: 'Komisi Affiliate',
      enabled: false,
      percentage: 5.0,
      fixedAmount: 0,
      maxAmount: null,
      basis: 'seller_revenue',
      isVerified: false,
    },
    {
      id: 'shopee-preorder',
      name: 'Biaya Pre-Order',
      enabled: false,
      percentage: 3.0,
      fixedAmount: 0,
      maxAmount: null,
      basis: 'seller_revenue',
      referenceSource: 'Shopee Seller Center (Contoh)',
      isVerified: false,
    },
  ],
};
