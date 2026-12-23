export type AdAllocationPreset = 'conservative' | 'balanced' | 'growth' | 'manual';
export type TargetMarginPreset = 'competitive' | 'balanced' | 'high_profit' | 'manual';

export interface AdvertisingInput {
  /** Persentase alokasi laba kontribusi untuk iklan (0-100), misal 35 */
  adAllocationPercent: number;
  /** Tarif PPN layanan iklan (0-100), misal 11 */
  adVatPercent: number;
  /** Apakah PPN iklan menjadi beban penjual (mengurangi laba) */
  isAdVatBorneBySeller: boolean;
  /** ROAS aktual yang dimasukkan pengguna (opsional) */
  actualRoas?: number;
  /** Biaya iklan manual jika mode simulasi/manual */
  manualAdSpend?: number;
}
