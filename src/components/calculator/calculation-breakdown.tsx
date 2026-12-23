'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { NetProfitResult } from '@/types/calculation';
import { formatRupiah } from '@/lib/formatters/currency';
import { formatPercentage } from '@/lib/formatters/percentage';
import { formatRoas } from '@/lib/formatters/number';

export function CalculationBreakdown({ result }: { result: NetProfitResult }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#131c31] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs sm:text-sm font-semibold text-slate-200 hover:bg-slate-800/40 cursor-pointer"
      >
        <span>Lihat Rincian Perhitungan</span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {open && (
        <div className="border-t border-slate-800 p-4 text-xs space-y-2 text-slate-300">
          <Row label="Harga Jual" value={formatRupiah(result.sellingPrice)} />
          <Row label="Voucher Seller" value={`-${formatRupiah(result.sellerVoucher)}`} />
          <Row label="Pendapatan Penjual" value={formatRupiah(result.sellerRevenue)} bold />
          <Row label="HPP Landed" value={`-${formatRupiah(result.hppBreakdown.hppLanded)}`} />
          {result.marketplaceFees.items.map((item) => (
            <Row
              key={item.id}
              label={item.name}
              value={`-${formatRupiah(item.amount, true)}`}
            />
          ))}
          <Row
            label="Total Biaya Marketplace"
            value={`-${formatRupiah(result.marketplaceFees.totalMarketplaceFees, true)}`}
            bold
          />
          <Row
            label="Laba Kontribusi Sebelum Iklan"
            value={formatRupiah(result.contributionProfit, true)}
            bold
          />
          <Row
            label="Anggaran Iklan Tunai"
            value={`-${formatRupiah(result.adBudget.cashAdBudget, true)}`}
          />
          <Row
            label="Anggaran Media (Tanpa PPN)"
            value={formatRupiah(result.adBudget.mediaAdBudget, true)}
          />
          <Row label="PPN Iklan" value={formatRupiah(result.adBudget.adVatAmount, true)} />
          <Row
            label="Laba Bersih Setelah Iklan"
            value={formatRupiah(result.netProfitAfterAds, true)}
            bold
          />
          <Row label="Margin Bersih" value={formatPercentage(result.netMarginPercent)} bold />
          <Row label="ROAS Impas / Target" value={`${formatRoas(result.roas.breakEvenRoas)} / ${formatRoas(result.roas.targetRoas)}`} />
          <Row label="ROI Iklan / Bisnis" value={`${formatPercentage(result.roi.adRoiPercent)} / ${formatPercentage(result.roi.businessRoiPercent)}`} />
        </div>
      )}
    </div>
  );
}

function Row({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <div
      className={`flex justify-between ${
        bold ? 'font-semibold text-white pt-1.5 border-t border-slate-800' : 'text-slate-400'
      }`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
