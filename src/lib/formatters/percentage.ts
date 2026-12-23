export function formatPercentage(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0,00%';
  return `${new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)}%`;
}
