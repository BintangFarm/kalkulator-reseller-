'use client';

import React from 'react';
import { AlertTriangle, TrendingUp, Megaphone, Wallet } from 'lucide-react';
import { NetProfitResult } from '@/types/calculation';
import { MarketplacePlatform } from '@/types/marketplace';
import { formatRupiah } from '@/lib/formatters/currency';
import { formatPercentage } from '@/lib/formatters/percentage';
import { formatRoas } from '@/lib/formatters/number';

interface ResultCardProps {
  result: NetProfitResult;
  platform: MarketplacePlatform;
  targetMarginPercent: number;
}

export function ResultCard({ result, platform, targetMarginPercent }: ResultCardProps) {
  const isLoss = result.netProfitAfterAds <= 0;
  const isWarning = !isLoss && result.netMarginPercent < targetMarginPercent;

  const profitColor = isLoss
    ? 'text-rose-400'
    : isWarning
    ? 'text-amber-400'
    : 'text-emerald-400';

  return (
    <div className="space-y-3">
      {/* CARD HASIL UTAMA BERWARNA UNGU */}
      <div className="rounded-2xl border border-purple-500/40 bg-gradient-to-br from-purple-900/60 via-indigo-950/80 to-[#131c31] p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
            Hasil Kalkulasi Utama
          </span>
          <span className="rounded-full bg-purple-500/20 border border-purple-400/30 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
            Real-time • Decimal.js
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {/* 1. HARGA JUAL */}
          <div className="rounded-xl bg-slate-950/50 border border-purple-500/20 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] text-purple-200/80">
              <span>1. Harga Jual</span>
              <TrendingUp className="h-3.5 w-3.5 text-purple-400" />
            </div>
            <div className="text-lg font-bold text-white">
              {formatRupiah(result.recommendedSellingPrice)}
            </div>
            <div className="text-[11px] text-slate-400">
              Min. impas: {formatRupiah(result.minimumBreakEvenPrice)}
            </div>
          </div>

          {/* 2. MAKSIMAL ANGGARAN IKLAN */}
          <div className="rounded-xl bg-slate-950/50 border border-purple-500/20 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] text-purple-200/80">
              <span>2. Maks. Iklan / Unit</span>
              <Megaphone className="h-3.5 w-3.5 text-purple-400" />
            </div>
            <div className="text-lg font-bold text-white">
              {formatRupiah(result.adBudget.cashAdBudget, true)}
            </div>
            <div className="text-[11px] text-slate-400">
              {platform === 'shopee'
                ? `ROAS Impas ${formatRoas(result.roas.breakEvenRoas)} • Target ${formatRoas(result.roas.targetRoas)}`
                : `ROI Iklan ${formatPercentage(result.roi.adRoiPercent)} • Bisnis ${formatPercentage(result.roi.businessRoiPercent)}`}
            </div>
          </div>

          {/* 3. LABA BERSIH */}
          <div className="rounded-xl bg-slate-950/50 border border-purple-500/20 p-3.5 space-y-1">
            <div className="flex items-center justify-between text-[11px] text-purple-200/80">
              <span>3. Laba Bersih</span>
              <Wallet className="h-3.5 w-3.5 text-purple-400" />
            </div>
            <div className={`text-lg font-bold ${profitColor}`}>
              {formatRupiah(result.netProfitAfterAds, true)}
            </div>
            <div className="text-[11px] text-slate-400">
              Margin: <span className={profitColor}>{formatPercentage(result.netMarginPercent)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* PERINGATAN BISNIS */}
      {result.warnings.length > 0 && (
        <div className="space-y-2">
          {result.warnings.map((w) => (
            <div
              key={w.code}
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                w.severity === 'danger'
                  ? 'border-rose-500/40 bg-rose-950/50 text-rose-300'
                  : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
              }`}
            >
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{w.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
