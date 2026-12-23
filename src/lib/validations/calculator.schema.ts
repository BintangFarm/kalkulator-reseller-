import { z } from 'zod';

export const calculatorSchema = z.object({
  sellingPrice: z.number().min(0, 'Harga jual tidak boleh negatif'),
  sellerDiscount: z.number().min(0).default(0),
  sellerVoucher: z.number().min(0).default(0),
  platformVoucher: z.number().min(0).default(0),
  variableOperationalCost: z.number().min(0).default(0),
  returnReservePercent: z.number().min(0).max(100).default(0),
  targetMarginPercent: z.number().min(0).max(100).default(15),
  adAllocationPercent: z.number().min(0).max(100).default(35),
  adVatPercent: z.number().min(0).max(100).default(11),
  actualRoas: z.number().min(0).optional(),
  competitorPrice: z.number().min(0).optional(),
  pph22Percent: z.number().min(0).max(100).default(0),
  estimatedMonthlyUnits: z.number().min(1).default(30),
});

export type CalculatorFormValues = z.infer<typeof calculatorSchema>;
