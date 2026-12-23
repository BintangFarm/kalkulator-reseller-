import Decimal from 'decimal.js';
import { RoasResult } from '@/types/calculation';

/**
 * Menghitung ROAS Impas dan ROAS Target.
 * ROAS = Pendapatan Teratribusi Iklan / Biaya Iklan Media
 * ROAS Impas = Pendapatan Penjual / Laba Kontribusi (ketika seluruh laba kontribusi dipakai untuk iklan)
 */
export function calculateRoas(
  sellerRevenue: number,
  contributionProfit: number,
  mediaAdBudget: number,
  actualRoas?: number
): RoasResult {
  const rev = new Decimal(sellerRevenue || 0);
  const contrib = new Decimal(contributionProfit || 0);
  const media = new Decimal(mediaAdBudget || 0);

  const breakEvenRoas =
    rev.gt(0) && contrib.gt(0)
      ? rev.div(contrib).toDecimalPlaces(2).toNumber()
      : 0;

  const targetRoas =
    rev.gt(0) && media.gt(0)
      ? rev.div(media).toDecimalPlaces(2).toNumber()
      : 0;

  const parsedActual =
    actualRoas !== undefined && actualRoas > 0 ? actualRoas : null;

  const isActualRoasBelowBreakEven =
    parsedActual !== null && breakEvenRoas > 0
      ? parsedActual < breakEvenRoas
      : false;

  return {
    breakEvenRoas,
    targetRoas,
    actualRoas: parsedActual,
    isActualRoasBelowBreakEven,
  };
}
