export type MarketplacePlatform = 'shopee' | 'tokopedia';

export type FeeCalculationBasis =
  | 'gross_price'
  | 'seller_revenue'
  | 'per_order'
  | 'per_unit';

export interface MarketplaceFeeComponent {
  id: string;
  name: string;
  enabled: boolean;
  /** Persentase dalam skala 0-100 (misal 5.25 untuk 5,25%) */
  percentage: number;
  /** Biaya tetap dalam Rupiah */
  fixedAmount: number;
  /** Batas maksimum biaya dalam Rupiah (opsional, null jika tidak ada batas) */
  maxAmount?: number | null;
  basis: FeeCalculationBasis;
  effectiveFrom?: string;
  effectiveTo?: string;
  referenceSource?: string;
  verifiedAt?: string;
  isVerified: boolean;
}

export interface MarketplaceFeeConfig {
  platform: MarketplacePlatform;
  platformName: string;
  categoryName: string;
  isVerified: boolean;
  lastUpdated: string;
  components: MarketplaceFeeComponent[];
}
