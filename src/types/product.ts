export interface ProductCostInput {
  id?: string;
  name: string;
  sku: string;
  category: string;
  hppSupplier: number;
  shippingSupplierPerUnit: number;
  packingCost: number;
  preparationCost: number;
  additionalCost: number;
  /** Rata-rata kuantitas produk per pesanan untuk alokasi biaya tetap pesanan */
  avgQuantityPerOrder: number;
}

export interface ProductRecord extends ProductCostInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}
