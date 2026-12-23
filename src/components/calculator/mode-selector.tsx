'use client';

import React from 'react';
import { MarketplacePlatform } from '@/types/marketplace';

export type CalculatorMode = 'roas_or_roi' | 'find_price';

interface ModeSelectorProps {
  platform: MarketplacePlatform;
  mode: CalculatorMode;
  onChange: (mode: CalculatorMode) => void;
}

export function ModeSelector({ platform, mode, onChange }: ModeSelectorProps) {
  const firstLabel = platform === 'shopee' ? 'Cari ROAS' : 'Hitung ROI';

  return (
    <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-[#131c31] p-1.5 border border-slate-800">
      <button
        type="button"
        onClick={() => onChange('roas_or_roi')}
        className={`rounded-xl py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
          mode === 'roas_or_roi'
            ? 'bg-purple-600 text-white shadow-md'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
        }`}
      >
        {firstLabel}
      </button>

      <button
        type="button"
        onClick={() => onChange('find_price')}
        className={`rounded-xl py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
          mode === 'find_price'
            ? 'bg-purple-600 text-white shadow-md'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
        }`}
      >
        Cari Harga
      </button>
    </div>
  );
}
