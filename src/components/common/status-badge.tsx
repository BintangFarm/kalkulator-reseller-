import React from 'react';
import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  marginPercent: number;
}

export function StatusBadge({ marginPercent }: StatusBadgeProps) {
  if (marginPercent >= 15) {
    return <Badge variant="success">Keuntungan Sehat</Badge>;
  }
  if (marginPercent > 0) {
    return <Badge variant="warning">Perlu Evaluasi</Badge>;
  }
  return <Badge variant="danger">Rugi / Risiko</Badge>;
}
