import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Nama produk wajib diisi'),
  sku: z.string().min(1, 'SKU wajib diisi'),
  category: z.string().min(1, 'Kategori wajib diisi'),
  hppSupplier: z.number().min(0, 'HPP tidak boleh negatif'),
  shippingSupplierPerUnit: z.number().min(0, 'Ongkir tidak boleh negatif'),
  packingCost: z.number().min(0, 'Biaya packing tidak boleh negatif'),
  preparationCost: z.number().min(0, 'Biaya persiapan tidak boleh negatif'),
  additionalCost: z.number().min(0, 'Biaya tambahan tidak boleh negatif'),
  avgQuantityPerOrder: z.number().min(1, 'Minimal 1 unit per pesanan'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
