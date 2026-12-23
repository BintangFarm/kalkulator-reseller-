import { describe, it, expect } from 'vitest';
import { calculateRecommendedSellingPrice } from '@/lib/calculations/selling-price';
import { MarketplaceFeeComponent } from '@/types/marketplace';

const sampleFees: MarketplaceFeeComponent[] = [
  {
    id: 'admin',
    name: 'Biaya Admin',
    enabled: true,
    percentage: 5.25,
    fixedAmount: 0,
    basis: 'seller_revenue',
    isVerified: true,
  },
  {
    id: 'order-proc',
    name: 'Biaya Proses Pesanan',
    enabled: true,
    percentage: 0,
    fixedAmount: 1250,
    basis: 'per_order',
    isVerified: true,
  },
];

describe('calculateRecommendedSellingPrice', () => {
  it('menghitung harga minimum impas dan harga rekomendasi', () => {
    const result = calculateRecommendedSellingPrice({
      hppLanded: 50000,
      variableOperationalCost: 0,
      sellerDiscount: 0,
      sellerVoucher: 2000,
      returnReservePercent: 0,
      targetMarginPercent: 15,
      adAllocationPercent: 35,
      avgQuantityPerOrder: 1,
      feeComponents: sampleFees,
    });

    expect(result.minimumBreakEvenPrice).toBeGreaterThan(50000);
    expect(result.recommendedSellingPrice).toBeGreaterThan(result.minimumBreakEvenPrice);
  });

  it('mengalokasikan biaya per pesanan untuk multi-produk', () => {
    const singleOrder = calculateRecommendedSellingPrice({
      hppLanded: 50000,
      variableOperationalCost: 0,
      sellerDiscount: 0,
      sellerVoucher: 0,
      returnReservePercent: 0,
      targetMarginPercent: 15,
      adAllocationPercent: 0,
      avgQuantityPerOrder: 1,
      feeComponents: sampleFees,
    });

    const multiOrder = calculateRecommendedSellingPrice({
      hppLanded: 50000,
      variableOperationalCost: 0,
      sellerDiscount: 0,
      sellerVoucher: 0,
      returnReservePercent: 0,
      targetMarginPercent: 15,
      adAllocationPercent: 0,
      avgQuantityPerOrder: 2,
      feeComponents: sampleFees,
    });

    expect(multiOrder.minimumBreakEvenPrice).toBeLessThan(singleOrder.minimumBreakEvenPrice);
  });
});
