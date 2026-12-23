import Decimal from 'decimal.js';
import { AdBudgetResult } from '@/types/calculation';

/**
 * Menghitung anggaran iklan tunai & media berdasarkan alokasi laba kontribusi.
 * Jika ada PPN iklan:
 * Budget Media = Budget Tunai / (1 + Tarif PPN)
 * PPN Iklan = Budget Tunai - Budget Media
 */
export function calculateAdBudgetFromAllocation(
  contributionProfit: number,
  adAllocationPercent: number,
  adVatPercent: number
): AdBudgetResult {
  if (contributionProfit <= 0 || adAllocationPercent <= 0) {
    return {
      cashAdBudget: 0,
      mediaAdBudget: 0,
      adVatAmount: 0,
    };
  }

  const contrib = new Decimal(contributionProfit);
  const allocRate = Decimal.max(0, Decimal.min(100, new Decimal(adAllocationPercent))).div(100);
  const vatRate = Decimal.max(0, new Decimal(adVatPercent || 0)).div(100);

  const cashAdBudget = contrib.mul(allocRate);
  const mediaAdBudget = cashAdBudget.div(new Decimal(1).plus(vatRate));
  const adVatAmount = cashAdBudget.minus(mediaAdBudget);

  return {
    cashAdBudget: cashAdBudget.toDecimalPlaces(2).toNumber(),
    mediaAdBudget: mediaAdBudget.toDecimalPlaces(2).toNumber(),
    adVatAmount: adVatAmount.toDecimalPlaces(2).toNumber(),
  };
}

/**
 * Menghitung anggaran iklan maksimal berdasarkan target laba & cadangan risiko.
 */
export function calculateMaxAdBudgetFromTargetProfit(
  contributionProfit: number,
  targetProfit: number,
  riskReserve = 0
): number {
  const maxBudget = new Decimal(contributionProfit)
    .minus(new Decimal(targetProfit || 0))
    .minus(new Decimal(riskReserve || 0));

  return Decimal.max(0, maxBudget).toDecimalPlaces(2).toNumber();
}
