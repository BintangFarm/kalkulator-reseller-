import Decimal from 'decimal.js';
import { MarketplaceFeeComponent } from '@/types/marketplace';
import { FeeLineItem, MarketplaceFeesResult } from '@/types/calculation';

export interface MarketplaceFeeContext {
  grossPrice: number;
  sellerRevenue: number;
  avgQuantityPerOrder: number;
}

/**
 * Menghitung seluruh komponen biaya marketplace secara deterministik.
 * Mendukung biaya persentase, biaya tetap, batas maksimum komisi,
 * serta alokasi biaya per pesanan untuk transaksi multi-produk.
 */
export function calculateMarketplaceFees(
  components: MarketplaceFeeComponent[],
  context: MarketplaceFeeContext
): MarketplaceFeesResult {
  const grossPrice = Decimal.max(0, new Decimal(context.grossPrice || 0));
  const sellerRevenue = Decimal.max(0, new Decimal(context.sellerRevenue || 0));
  const qtyPerOrder = Decimal.max(1, new Decimal(context.avgQuantityPerOrder || 1));

  let totalFees = new Decimal(0);
  let hasUnverifiedFees = false;
  const items: FeeLineItem[] = [];

  for (const comp of components) {
    if (!comp.enabled) {
      continue;
    }

    if (!comp.isVerified) {
      hasUnverifiedFees = true;
    }

    const pct = Decimal.max(0, new Decimal(comp.percentage || 0)).div(100);
    const fixed = Decimal.max(0, new Decimal(comp.fixedAmount || 0));

    let feeAmount = new Decimal(0);

    if (comp.basis === 'gross_price') {
      feeAmount = grossPrice.mul(pct).plus(fixed);
    } else if (comp.basis === 'seller_revenue') {
      feeAmount = sellerRevenue.mul(pct).plus(fixed);
    } else if (comp.basis === 'per_order') {
      // Alokasi biaya tetap per pesanan dibagi rata-rata kuantitas per pesanan
      feeAmount = fixed.div(qtyPerOrder).plus(sellerRevenue.mul(pct));
    } else if (comp.basis === 'per_unit') {
      feeAmount = fixed.plus(sellerRevenue.mul(pct));
    }

    if (comp.maxAmount !== undefined && comp.maxAmount !== null && comp.maxAmount > 0) {
      feeAmount = Decimal.min(feeAmount, new Decimal(comp.maxAmount));
    }

    const roundedAmount = feeAmount.toDecimalPlaces(2);
    totalFees = totalFees.plus(roundedAmount);

    items.push({
      id: comp.id,
      name: comp.name,
      amount: roundedAmount.toNumber(),
      basis: comp.basis,
      isVerified: comp.isVerified,
    });
  }

  return {
    totalMarketplaceFees: totalFees.toDecimalPlaces(2).toNumber(),
    items,
    hasUnverifiedFees,
  };
}
