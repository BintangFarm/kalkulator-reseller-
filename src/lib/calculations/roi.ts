import Decimal from 'decimal.js';
import { RoiResult } from '@/types/calculation';

/**
 * Menghitung ROI Iklan dan ROI Bisnis.
 * ROI Iklan = (Laba Setelah Iklan / Biaya Iklan Tunai) * 100%
 * ROI Bisnis = (Laba Bersih / Total Modal dan Biaya Investasi) * 100%
 */
export function calculateRoi(
  netProfitAfterAds: number,
  cashAdBudget: number,
  hppLanded: number,
  variableOperationalCost = 0
): RoiResult {
  const netProfit = new Decimal(netProfitAfterAds || 0);
  const adSpend = new Decimal(cashAdBudget || 0);
  const totalCapital = new Decimal(hppLanded || 0)
    .plus(new Decimal(variableOperationalCost || 0))
    .plus(adSpend);

  const adRoiPercent = adSpend.gt(0)
    ? netProfit.div(adSpend).mul(100).toDecimalPlaces(2).toNumber()
    : 0;

  const businessRoiPercent = totalCapital.gt(0)
    ? netProfit.div(totalCapital).mul(100).toDecimalPlaces(2).toNumber()
    : 0;

  return {
    adRoiPercent,
    businessRoiPercent,
    totalCapitalInvested: totalCapital.toDecimalPlaces(2).toNumber(),
  };
}
