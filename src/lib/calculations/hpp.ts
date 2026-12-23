import Decimal from 'decimal.js';
import { ProductCostInput } from '@/types/product';
import { HppBreakdown } from '@/types/calculation';

function safeNonNegative(value: number | undefined): Decimal {
  if (value === undefined || Number.isNaN(value) || !Number.isFinite(value)) {
    return new Decimal(0);
  }
  return Decimal.max(0, new Decimal(value));
}

/**
 * Menghitung HPP Landed per unit:
 * HPP Landed = HPP Supplier + Ongkir Supplier per Unit + Packing + Persiapan + Biaya Tambahan
 */
export function calculateHppLanded(input: ProductCostInput): HppBreakdown {
  const hppSupplier = safeNonNegative(input.hppSupplier);
  const shippingSupplierPerUnit = safeNonNegative(input.shippingSupplierPerUnit);
  const packingCost = safeNonNegative(input.packingCost);
  const preparationCost = safeNonNegative(input.preparationCost);
  const additionalCost = safeNonNegative(input.additionalCost);

  const hppLanded = hppSupplier
    .plus(shippingSupplierPerUnit)
    .plus(packingCost)
    .plus(preparationCost)
    .plus(additionalCost);

  return {
    hppSupplier: hppSupplier.toDecimalPlaces(2).toNumber(),
    shippingSupplierPerUnit: shippingSupplierPerUnit.toDecimalPlaces(2).toNumber(),
    packingCost: packingCost.toDecimalPlaces(2).toNumber(),
    preparationCost: preparationCost.toDecimalPlaces(2).toNumber(),
    additionalCost: additionalCost.toDecimalPlaces(2).toNumber(),
    hppLanded: hppLanded.toDecimalPlaces(2).toNumber(),
  };
}
