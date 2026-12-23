'use client';

import React, { useState } from 'react';
import { Calculator, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export function CalculatorHeader() {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <header className="mb-6 text-center space-y-2">
      <div className="inline-flex items-center justify-center gap-2.5 rounded-full bg-slate-800/80 border border-slate-700/80 px-4 py-1.5">
        <Calculator className="h-4 w-4 text-purple-400" />
        <span className="text-xs font-semibold tracking-wide text-purple-300 uppercase">
          Calculator Only
        </span>
      </div>

      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
        Reseller Profit Calculator
      </h1>
      <p className="text-sm text-slate-400 max-w-lg mx-auto">
        Hitung harga jual rekomendasi, maksimal anggaran iklan, ROAS/ROI, dan laba bersih sebenarnya untuk Shopee & Tokopedia secara real-time.
      </p>

      <div>
        <button
          type="button"
          onClick={() => setShowGuide(!showGuide)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-400 hover:text-purple-300 cursor-pointer"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Cara Menggunakan</span>
          {showGuide ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {showGuide && (
        <div className="mt-3 rounded-xl border border-slate-700/80 bg-slate-900/90 p-4 text-left text-xs text-slate-300 space-y-1.5">
          <p>1. Pilih platform (<strong>Shopee</strong> atau <strong>Tokopedia</strong>).</p>
          <p>2. Pilih mode: <strong>Cari ROAS / Hitung ROI</strong> (jika sudah punya harga jual) atau <strong>Cari Harga</strong> (jika ingin mencari harga jual ideal).</p>
          <p>3. Masukkan HPP, voucher, biaya marketplace, dan target margin/iklan. Hasil langsung dihitung otomatis tanpa perlu tombol submit.</p>
          <p>4. Buka <strong>Rincian Perhitungan</strong> di bagian bawah untuk memeriksa seluruh potongan.</p>
        </div>
      )}
    </header>
  );
}
