import { describe, it, expect } from 'vitest';
import { calculateNetProfit } from '@/lib/calculations/net-profit';
import { ProductCostInput } from '@/types/product';
import { MarketplaceFeeComponent } from '@/types/marketplace';

const baseProduct: ProductCostInput = {
  name: 'Produk Uji',
  sku: 'UJI-01',
  category: 'Umum',
  hppSupplier: 50000,
  shippingSupplierPerUnit: 0,
  packingCost: 0,
  preparationCost: 0,
  additionalCost: 0,
  avgQuantityPerOrder: 1,
};

describe('calculateNetProfit', () => {
  it('Skenario 1: Komisi 5,25%, Voucher Seller Rp2.000, Alokasi Iklan 35%, PPN 11%', () => {
    const fees: MarketplaceFeeComponent[] = [
      {
        id: 'admin',
        name: 'Komisi Marketplace',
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

    const result = calculateNetProfit({
      platform: 'shopee',
      product: baseProduct,
      sellingPrice: 100000,
      sellerVoucher: 2000,
      feeComponents: fees,
      advertising: {
        adAllocationPercent: 35,
        adVatPercent: 11,
        isAdVatBorneBySeller: true,
      },
    });

    expect(result.sellerRevenue).toBe(98000);
    expect(result.marketplaceFees.items[0].amount).toBe(5145);
    expect(result.contributionProfit).toBe(41605);
    expect(result.adBudget.cashAdBudget).toBe(14561.75);
    expect(result.adBudget.mediaAdBudget).toBe(13118.69);
    expect(result.roas.targetRoas).toBeCloseTo(7.47, 2);
    expect(result.netProfitAfterAds).toBe(27043.25);
  });

  it('Skenario 2: Komisi 10%, Voucher Seller Rp2.000, Alokasi Iklan 35%, PPN 11%', () => {
    const fees: MarketplaceFeeComponent[] = [
      {
        id: 'admin',
        name: 'Komisi Marketplace',
        enabled: true,
        percentage: 10,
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

    const result = calculateNetProfit({
      platform: 'tokopedia',
      product: baseProduct,
      sellingPrice: 100000,
      sellerVoucher: 2000,
      feeComponents: fees,
      advertising: {
        adAllocationPercent: 35,
        adVatPercent: 11,
        isAdVatBorneBySeller: true,
      },
    });

    expect(result.sellerRevenue).toBe(98000);
    expect(result.contributionProfit).toBe(36950);
    expect(result.adBudget.cashAdBudget).toBe(12932.5);
    expect(result.adBudget.mediaAdBudget).toBe(11650.9);
    expect(result.roas.targetRoas).toBeCloseTo(8.41, 2);
    expect(result.netProfitAfterAds).toBe(24017.5);
  });

  it('mendukung batas maksimum komisi (cap)', () => {
    const fees: MarketplaceFeeComponent[] = [
      {
        id: 'capped-fee',
        name: 'Komisi Dinamis',
        enabled: true,
        percentage: 10,
        fixedAmount: 0,
        maxAmount: 5000,
        basis: 'seller_revenue',
        isVerified: true,
      },
    ];

    const result = calculateNetProfit({
      platform: 'tokopedia',
      product: baseProduct,
      sellingPrice: 100000,
      feeComponents: fees,
      advertising: {
        adAllocationPercent: 0,
        adVatPercent: 11,
        isAdVatBorneBySeller: true,
      },
    });

    expect(result.marketplaceFees.totalMarketplaceFees).toBe(5000);
  });

  it('menghitung tanpa iklan dan mendeteksi laba negatif', () => {
    const result = calculateNetProfit({
      platform: 'shopee',
      product: baseProduct,
      sellingPrice: 40000,
      feeComponents: [],
      advertising: {
        adAllocationPercent: 0,
        adVatPercent: 11,
        isAdVatBorneBySeller: true,
      },
    });

    expect(result.contributionProfit).toBe(-10000);
    expect(result.netProfitAfterAds).toBe(-10000);
    expect(result.warnings.some((w) => w.code === 'NEGATIVE_CONTRIBUTION_PROFIT')).toBe(true);
  });
});
