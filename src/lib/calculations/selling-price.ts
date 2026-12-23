import Decimal from 'decimal.js';
import { MarketplaceFeeComponent } from '@/types/marketplace';

export interface SellingPriceInput {
  hppLanded: number;
  variableOperationalCost: number;
  sellerDiscount: number;
  sellerVoucher: number;
  returnReservePercent: number;
  targetMarginPercent: number;
  adAllocationPercent: number;
  avgQuantityPerOrder: number;
  feeComponents: MarketplaceFeeComponent[];
}

export interface SellingPriceResult {
  minimumBreakEvenPrice: number;
  recommendedSellingPrice: number;
}

/**
 * Menghitung harga jual minimum impas dan harga rekomendasi secara aljabar.
 *
 * Pada pendapatan penjual R = P - Diskon - VoucherSeller:
 * R * (1 - feeRate - returnRate) - fixedCosts = ContributionProfit
 * Jika targetMargin M = NetProfit / R, dan NetProfit = ContributionProfit * (1 - adAllocRate):
 * maka ContributionProfit = (M / (1 - adAllocRate)) * R
 * sehingga:
 * R_target = fixedCosts / (1 - feeRate - returnRate - M / (1 - adAllocRate))
 */
export function calculateRecommendedSellingPrice(
  input: SellingPriceInput
): SellingPriceResult {
  const qty = Decimal.max(1, new Decimal(input.avgQuantityPerOrder || 1));

  let fixedMarketplaceFee = new Decimal(0);
  let variableFeeRate = new Decimal(0);

  for (const comp of input.feeComponents) {
    if (!comp.enabled) continue;
    const pct = Decimal.max(0, new Decimal(comp.percentage || 0)).div(100);
    const fixed = Decimal.max(0, new Decimal(comp.fixedAmount || 0));

    variableFeeRate = variableFeeRate.plus(pct);
    if (comp.basis === 'per_order') {
      fixedMarketplaceFee = fixedMarketplaceFee.plus(fixed.div(qty));
    } else {
      fixedMarketplaceFee = fixedMarketplaceFee.plus(fixed);
    }
  }

  const fixedCosts = new Decimal(input.hppLanded || 0)
    .plus(new Decimal(input.variableOperationalCost || 0))
    .plus(fixedMarketplaceFee);

  const returnRate = Decimal.max(0, new Decimal(input.returnReservePercent || 0)).div(100);
  const baseDenominator = new Decimal(1).minus(variableFeeRate).minus(returnRate);

  const discountAndVoucher = new Decimal(input.sellerDiscount || 0).plus(
    new Decimal(input.sellerVoucher || 0)
  );

  // Harga minimum impas (Contribution Profit = 0)
  const minRevenue = baseDenominator.gt(0)
    ? fixedCosts.div(baseDenominator)
    : fixedCosts;
  const minimumBreakEvenPrice = minRevenue.plus(discountAndVoucher);

  // Harga rekomendasi dengan target margin & alokasi iklan
  const targetMarginRate = Decimal.max(0, new Decimal(input.targetMarginPercent || 0)).div(100);
  const adAllocRate = Decimal.max(0, Decimal.min(99, new Decimal(input.adAllocationPercent || 0))).div(100);
  const requiredContribRate = targetMarginRate.div(new Decimal(1).minus(adAllocRate));

  const targetDenominator = baseDenominator.minus(requiredContribRate);
  const targetRevenue = targetDenominator.gt(0.05)
    ? fixedCosts.div(targetDenominator)
    : minRevenue.mul(1.2);

  const recommendedSellingPrice = targetRevenue.plus(discountAndVoucher);

  return {
    minimumBreakEvenPrice: Decimal.max(0, minimumBreakEvenPrice).toDecimalPlaces(0).toNumber(),
    recommendedSellingPrice: Decimal.max(0, recommendedSellingPrice).toDecimalPlaces(0).toNumber(),
  };
}
