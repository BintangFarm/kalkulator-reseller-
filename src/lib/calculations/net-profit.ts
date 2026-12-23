import Decimal from 'decimal.js';
import {
  CalculationWarning,
  NetProfitInput,
  NetProfitResult,
} from '@/types/calculation';
import { calculateHppLanded } from './hpp';
import { calculateMarketplaceFees } from './marketplace-fees';
import { calculateAdBudgetFromAllocation } from './ad-budget';
import { calculateRoas } from './roas';
import { calculateRoi } from './roi';
import { calculateRecommendedSellingPrice } from './selling-price';

/**
 * Engine utama perhitungan laba bersih reseller/seller marketplace.
 * Deterministik, menggunakan Decimal.js, dan menghasilkan rincian lengkap serta peringatan bisnis.
 */
export function calculateNetProfit(input: NetProfitInput): NetProfitResult {
  const sellingPrice = Decimal.max(0, new Decimal(input.sellingPrice || 0));
  const sellerDiscount = Decimal.max(0, new Decimal(input.sellerDiscount || 0));
  const sellerVoucher = Decimal.max(0, new Decimal(input.sellerVoucher || 0));
  const platformVoucher = Decimal.max(0, new Decimal(input.platformVoucher || 0));
  const variableOpCost = Decimal.max(0, new Decimal(input.variableOperationalCost || 0));
  const returnReservePct = Decimal.max(0, new Decimal(input.returnReservePercent || 0)).div(100);
  const pph22Pct = Decimal.max(0, new Decimal(input.pph22Percent || 0)).div(100);

  // Pendapatan Penjual = Harga Jual - Diskon Seller - Voucher Seller
  const sellerRevenue = Decimal.max(
    0,
    sellingPrice.minus(sellerDiscount).minus(sellerVoucher)
  );

  // 1. HPP Landed
  const hppBreakdown = calculateHppLanded(input.product);

  // 2. Biaya Marketplace
  const marketplaceFees = calculateMarketplaceFees(input.feeComponents, {
    grossPrice: sellingPrice.toNumber(),
    sellerRevenue: sellerRevenue.toNumber(),
    avgQuantityPerOrder: input.product.avgQuantityPerOrder || 1,
  });

  // 3. Cadangan Retur
  const returnReserveAmount = sellerRevenue.mul(returnReservePct).toDecimalPlaces(2);

  // 4. Laba Kontribusi Sebelum Iklan
  const contributionProfit = sellerRevenue
    .minus(hppBreakdown.hppLanded)
    .minus(marketplaceFees.totalMarketplaceFees)
    .minus(variableOpCost)
    .minus(returnReserveAmount);

  // 5. Anggaran Iklan
  const adBudget =
    input.advertising.manualAdSpend !== undefined && input.advertising.manualAdSpend >= 0
      ? (() => {
          const cash = new Decimal(input.advertising.manualAdSpend);
          const vatRate = Decimal.max(0, new Decimal(input.advertising.adVatPercent || 0)).div(100);
          const media = cash.div(new Decimal(1).plus(vatRate));
          return {
            cashAdBudget: cash.toDecimalPlaces(2).toNumber(),
            mediaAdBudget: media.toDecimalPlaces(2).toNumber(),
            adVatAmount: cash.minus(media).toDecimalPlaces(2).toNumber(),
          };
        })()
      : calculateAdBudgetFromAllocation(
          contributionProfit.toNumber(),
          input.advertising.adAllocationPercent,
          input.advertising.adVatPercent
        );

  // 6. Laba Setelah Iklan
  const adCostToDeduct = input.advertising.isAdVatBorneBySeller
    ? new Decimal(adBudget.cashAdBudget)
    : new Decimal(adBudget.mediaAdBudget);

  const netProfitAfterAds = contributionProfit.minus(adCostToDeduct);

  // 7. Margin Bersih (%)
  const netMarginPercent = sellerRevenue.gt(0)
    ? netProfitAfterAds.div(sellerRevenue).mul(100).toDecimalPlaces(2).toNumber()
    : 0;

  // 8. PPh 22 (ditampilkan terpisah dari biaya operasional)
  const pph22Amount = sellerRevenue.mul(pph22Pct).toDecimalPlaces(2);
  const cashFlowAfterPph22 = netProfitAfterAds.minus(pph22Amount);

  // 9. ROAS & ROI
  const roas = calculateRoas(
    sellerRevenue.toNumber(),
    contributionProfit.toNumber(),
    adBudget.mediaAdBudget,
    input.advertising.actualRoas
  );

  const roi = calculateRoi(
    netProfitAfterAds.toNumber(),
    adBudget.cashAdBudget,
    hppBreakdown.hppLanded,
    variableOpCost.toNumber()
  );

  // 10. Harga Minimum & Harga Rekomendasi
  const priceRec = calculateRecommendedSellingPrice({
    hppLanded: hppBreakdown.hppLanded,
    variableOperationalCost: variableOpCost.toNumber(),
    sellerDiscount: sellerDiscount.toNumber(),
    sellerVoucher: sellerVoucher.toNumber(),
    returnReservePercent: input.returnReservePercent || 0,
    targetMarginPercent: input.targetMarginPercent || 15,
    adAllocationPercent: input.advertising.adAllocationPercent,
    avgQuantityPerOrder: input.product.avgQuantityPerOrder || 1,
    feeComponents: input.feeComponents,
  });

  const priceAfterVoucher = Decimal.max(
    0,
    sellingPrice.minus(sellerDiscount).minus(sellerVoucher).minus(platformVoucher)
  ).toDecimalPlaces(0).toNumber();

  const competitorPriceDiff =
    input.competitorPrice !== undefined && input.competitorPrice > 0
      ? sellingPrice.minus(input.competitorPrice).toDecimalPlaces(0).toNumber()
      : null;

  const estimatedMonthlyUnits = Math.max(1, input.estimatedMonthlyUnits || 30);
  const monthlyAdBudget = new Decimal(adBudget.cashAdBudget)
    .mul(estimatedMonthlyUnits)
    .toDecimalPlaces(0)
    .toNumber();
  const dailyAdBudget = new Decimal(monthlyAdBudget)
    .div(30)
    .toDecimalPlaces(0)
    .toNumber();

  // 11. Peringatan Bisnis
  const warnings: CalculationWarning[] = [];

  if (contributionProfit.lt(0)) {
    warnings.push({
      code: 'NEGATIVE_CONTRIBUTION_PROFIT',
      severity: 'danger',
      message: 'Laba kontribusi sebelum iklan negatif. Harga jual tidak menutup HPP dan biaya marketplace.',
    });
  }

  if (sellingPrice.gt(0) && sellingPrice.lt(priceRec.minimumBreakEvenPrice)) {
    warnings.push({
      code: 'PRICE_BELOW_MINIMUM',
      severity: 'danger',
      message: 'Harga jual lebih rendah daripada harga minimum impas.',
    });
  }

  if (adBudget.cashAdBudget > contributionProfit.toNumber() && contributionProfit.gt(0)) {
    warnings.push({
      code: 'AD_BUDGET_TOO_HIGH',
      severity: 'danger',
      message: 'Anggaran iklan melebihi laba kontribusi sehingga menyebabkan rugi.',
    });
  }

  if (roas.isActualRoasBelowBreakEven) {
    warnings.push({
      code: 'ACTUAL_ROAS_BELOW_BREAKEVEN',
      severity: 'danger',
      message: `ROAS aktual (${roas.actualRoas}x) berada di bawah ROAS impas (${roas.breakEvenRoas}x).`,
    });
  }

  if (roi.businessRoiPercent < 0) {
    warnings.push({
      code: 'NEGATIVE_BUSINESS_ROI',
      severity: 'danger',
      message: 'ROI bisnis negatif. Evaluasi ulang harga jual, HPP, atau biaya iklan.',
    });
  }

  if (
    input.targetMarginPercent !== undefined &&
    input.targetMarginPercent > 0 &&
    netMarginPercent < input.targetMarginPercent
  ) {
    warnings.push({
      code: 'TARGET_MARGIN_NOT_MET',
      severity: 'warning',
      message: `Margin bersih (${netMarginPercent}%) belum mencapai target margin (${input.targetMarginPercent}%).`,
    });
  }

  if (marketplaceFees.hasUnverifiedFees) {
    warnings.push({
      code: 'UNVERIFIED_MARKETPLACE_FEES',
      severity: 'warning',
      message: 'Terdapat komponen tarif marketplace yang belum diverifikasi. Pastikan sesuai dengan Seller Center terbaru.',
    });
  }

  return {
    sellingPrice: sellingPrice.toDecimalPlaces(2).toNumber(),
    sellerDiscount: sellerDiscount.toDecimalPlaces(2).toNumber(),
    sellerVoucher: sellerVoucher.toDecimalPlaces(2).toNumber(),
    platformVoucher: platformVoucher.toDecimalPlaces(2).toNumber(),
    sellerRevenue: sellerRevenue.toDecimalPlaces(2).toNumber(),
    hppBreakdown,
    marketplaceFees,
    variableOperationalCost: variableOpCost.toDecimalPlaces(2).toNumber(),
    returnReserveAmount: returnReserveAmount.toNumber(),
    contributionProfit: contributionProfit.toDecimalPlaces(2).toNumber(),
    adBudget,
    netProfitAfterAds: netProfitAfterAds.toDecimalPlaces(2).toNumber(),
    netMarginPercent,
    pph22Amount: pph22Amount.toNumber(),
    cashFlowAfterPph22: cashFlowAfterPph22.toDecimalPlaces(2).toNumber(),
    roas,
    roi,
    minimumBreakEvenPrice: priceRec.minimumBreakEvenPrice,
    recommendedSellingPrice: priceRec.recommendedSellingPrice,
    priceAfterVoucher,
    competitorPriceDiff,
    dailyAdBudget,
    monthlyAdBudget,
    warnings,
  };
}
