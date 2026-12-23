import { ProductCostInput } from './product';
import { MarketplaceFeeComponent, MarketplacePlatform } from './marketplace';
import { AdvertisingInput } from './advertising';

export interface HppBreakdown {
  hppSupplier: number;
  shippingSupplierPerUnit: number;
  packingCost: number;
  preparationCost: number;
  additionalCost: number;
  hppLanded: number;
}

export interface FeeLineItem {
  id: string;
  name: string;
  amount: number;
  basis: string;
  isVerified: boolean;
}

export interface MarketplaceFeesResult {
  totalMarketplaceFees: number;
  items: FeeLineItem[];
  hasUnverifiedFees: boolean;
}

export interface AdBudgetResult {
  cashAdBudget: number;
  mediaAdBudget: number;
  adVatAmount: number;
}

export interface RoasResult {
  breakEvenRoas: number;
  targetRoas: number;
  actualRoas: number | null;
  isActualRoasBelowBreakEven: boolean;
}

export interface RoiResult {
  adRoiPercent: number;
  businessRoiPercent: number;
  totalCapitalInvested: number;
}

export type CalculationWarningCode =
  | 'NEGATIVE_CONTRIBUTION_PROFIT'
  | 'AD_BUDGET_TOO_HIGH'
  | 'PRICE_BELOW_MINIMUM'
  | 'ACTUAL_ROAS_BELOW_BREAKEVEN'
  | 'NEGATIVE_BUSINESS_ROI'
  | 'TARGET_MARGIN_NOT_MET'
  | 'UNVERIFIED_MARKETPLACE_FEES';

export interface CalculationWarning {
  code: CalculationWarningCode;
  severity: 'warning' | 'danger';
  message: string;
}

export interface NetProfitInput {
  platform: MarketplacePlatform;
  product: ProductCostInput;
  sellingPrice: number;
  sellerDiscount?: number;
  sellerVoucher?: number;
  platformVoucher?: number;
  variableOperationalCost?: number;
  returnReservePercent?: number;
  targetMarginPercent?: number;
  competitorPrice?: number;
  pph22Percent?: number;
  feeComponents: MarketplaceFeeComponent[];
  advertising: AdvertisingInput;
  /** Hari per bulan untuk proyeksi anggaran harian/bulanan */
  estimatedMonthlyUnits?: number;
}

export interface NetProfitResult {
  sellingPrice: number;
  sellerDiscount: number;
  sellerVoucher: number;
  platformVoucher: number;
  sellerRevenue: number;
  hppBreakdown: HppBreakdown;
  marketplaceFees: MarketplaceFeesResult;
  variableOperationalCost: number;
  returnReserveAmount: number;
  contributionProfit: number;
  adBudget: AdBudgetResult;
  netProfitAfterAds: number;
  netMarginPercent: number;
  pph22Amount: number;
  cashFlowAfterPph22: number;
  roas: RoasResult;
  roi: RoiResult;
  minimumBreakEvenPrice: number;
  recommendedSellingPrice: number;
  priceAfterVoucher: number;
  competitorPriceDiff: number | null;
  dailyAdBudget: number;
  monthlyAdBudget: number;
  warnings: CalculationWarning[];
}
