'use client';

import React from 'react';
import { ShoppingBag, Store } from 'lucide-react';
import { MarketplacePlatform } from '@/types/marketplace';

interface PlatformSelectorProps {
  platform: MarketplacePlatform;
  onChange: (platform: MarketplacePlatform) => void;
}

export function PlatformSelector({ platform, onChange }: PlatformSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-[#131c31] p-1.5 border border-slate-800">
      <button
        type="button"
        onClick={() => onChange('shopee')}
        className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
          platform === 'shopee'
            ? 'bg-orange-600 text-white shadow-md'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
        }`}
      >
        <ShoppingBag className="h-4 w-4" />
        <span>Shopee</span>
      </button>

      <button
        type="button"
        onClick={() => onChange('tokopedia')}
        className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
          platform === 'tokopedia'
            ? 'bg-emerald-600 text-white shadow-md'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
        }`}
      >
        <Store className="h-4 w-4" />
        <span>Tokopedia</span>
      </button>
    </div>
  );
}
