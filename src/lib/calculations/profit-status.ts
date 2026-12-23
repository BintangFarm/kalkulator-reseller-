export type ProfitStatusType = 'untung' | 'impas' | 'rugi' | 'menunggu';

export interface ProfitStatusInfo {
  status: ProfitStatusType;
  label: string;
  textColor: string;
  bgColor: string;
  borderColor: string;
  badgeClass: string;
}

/**
 * Menentukan status keuntungan berdasarkan laba bersih setelah iklan.
 * Toleransi pembulatan untuk status IMPAS adalah maksimal Rp1.
 */
export function getProfitStatus(
  netProfitAfterAds: number,
  isDataComplete = true
): ProfitStatusInfo {
  if (!isDataComplete || !Number.isFinite(netProfitAfterAds)) {
    return {
      status: 'menunggu',
      label: 'Waiting for data',
      textColor: 'text-slate-400',
      bgColor: 'bg-slate-800/60',
      borderColor: 'border-slate-700',
      badgeClass: 'bg-slate-700/70 text-slate-300 border-slate-600',
    };
  }

  if (Math.abs(netProfitAfterAds) <= 1) {
    return {
      status: 'impas',
      label: 'BREAK-EVEN',
      textColor: 'text-[#F59E0B]',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/40',
      badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    };
  }

  if (netProfitAfterAds > 1) {
    return {
      status: 'untung',
      label: 'PROFIT',
      textColor: 'text-[#10B981]',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/40',
      badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    };
  }

  return {
    status: 'rugi',
    label: 'LOSS',
    textColor: 'text-[#EF4444]',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/40',
    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  };
}
