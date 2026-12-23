import { describe, it, expect } from 'vitest';
import { calculateHppLanded } from '@/lib/calculations/hpp';

describe('calculateHppLanded', () => {
  it('menghitung HPP Landed dengan benar', () => {
    const result = calculateHppLanded({
      name: 'Kaos Polos',
      sku: 'KP-01',
      category: 'Fashion',
      hppSupplier: 40000,
      shippingSupplierPerUnit: 3000,
      packingCost: 2000,
      preparationCost: 1000,
      additionalCost: 4000,
      avgQuantityPerOrder: 1,
    });
    expect(result.hppLanded).toBe(50000);
  });

  it('menangani nilai negatif atau nol dengan aman', () => {
    const result = calculateHppLanded({
      name: 'Produk Kosong',
      sku: 'PK-00',
      category: 'Umum',
      hppSupplier: 0,
      shippingSupplierPerUnit: -1000,
      packingCost: 0,
      preparationCost: 0,
      additionalCost: 0,
      avgQuantityPerOrder: 1,
    });
    expect(result.hppLanded).toBe(0);
  });
});
