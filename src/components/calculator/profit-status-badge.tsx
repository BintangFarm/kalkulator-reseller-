'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Clock } from 'lucide-react';
import { getProfitStatus } from '@/lib/calculations/profit-status';

interface ProfitStatusBadgeProps {
  netProfitAfterAds: number;
  isDataComplete?: boolean;
  subtitle?: string;
}

export function ProfitStatusBadge({
  netProfitAfterAds,
  isDataComplete = true,
  subtitle,
}: ProfitStatusBadgeProps) {
  const info = getProfitStatus(netProfitAfterAds, isDataComplete);

  const Icon =
    info.status === 'untung'
      ? CheckCircle2
      : info.status === 'impas'
      ? AlertCircle
      : info.status === 'rugi'
      ? AlertTriangle
      : Clock;

  return (
    <div className="inline-flex flex-col items-end gap-0.5">
      <span
        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${info.badgeClass}`}
      >
        <Icon className="h-3 w-3" />
        <span>{info.label}</span>
      </span>
      {subtitle && <span className="text-[10px] text-amber-300">{subtitle}</span>}
    </div>
  );
}
