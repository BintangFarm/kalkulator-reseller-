'use client';

import React, { useMemo, useState } from 'react';
import Decimal from 'decimal.js';
import { ShoppingBag, Store, HelpCircle } from 'lucide-react';
import { MarketplacePlatform } from '@/types/marketplace';
import { formatRupiah } from '@/lib/formatters/currency';
import { getProfitStatus } from '@/lib/calculations/profit-status';
import { ProfitStatusBadge } from '@/components/calculator/profit-status-badge';
import { HowToUseModal, ExamplePreset } from '@/components/calculator/how-to-use-modal';

type CalcMode = 'primary' | 'find_price';

export default function HomePage() {
  const [platform, setPlatform] = useState<MarketplacePlatform>('shopee');
  const [mode, setMode] = useState<CalcMode>('primary');
  const [showGuide, setShowGuide] = useState(false);

  const handleApplyExample = (ex: ExamplePreset) => {
    setHargaFinal(ex.hargaFinal);
    setVoucherMax(ex.voucherMax);
    setAdminFeePct(ex.adminFeePct);
    setHppPcs(ex.hppPcs);
    setBiayaProses(ex.biayaProses);
    setPersenIklan(ex.persenIklan);
    setMode('primary');
  };

  // State Shopee & Tokopedia
  const [hargaFinal, setHargaFinal] = useState(100000);
  const [voucherMax, setVoucherMax] = useState(2000);
  const [adminFeePct, setAdminFeePct] = useState(25);
  const [dynamicFeePct, setDynamicFeePct] = useState(0); // Khusus Tokopedia
  const [hppPcs, setHppPcs] = useState(50000);
  const [biayaProses, setBiayaProses] = useState(1250);
  const [persenIklan, setPersenIklan] = useState(50);
  const [akselerasiOn, setAkselerasiOn] = useState(false);

  // State Mode Cari Harga
  const [roasSetInput, setRoasSetInput] = useState(14.254);
  const [targetMarginTokped, setTargetMarginTokped] = useState(15);

  const totalFeePct = platform === 'shopee' ? adminFeePct : adminFeePct + dynamicFeePct;

  // Perhitungan Mode Cari ROAS (Shopee) / Hitung ROI (Tokopedia)
  const primaryResult = useMemo(() => {
    const A = new Decimal(hargaFinal || 0);
    const B = new Decimal(voucherMax || 0);
    const C = new Decimal(totalFeePct || 0).div(100);
    const E = new Decimal(hppPcs || 0);
    const F = new Decimal(biayaProses || 0);
    const I = new Decimal(persenIklan || 0).div(100);

    const D = Decimal.max(0, A.minus(B).mul(new Decimal(1).minus(C)));
    const G = E.plus(F);
    const ratio = G.gt(0) ? A.div(G).toDecimalPlaces(1).toNumber() : 0;
    const H = D.minus(G);

    const adCash = H.gt(0) ? H.mul(I) : new Decimal(0);
    const adMedia = adCash.div(1.11);
    const roasIdeal = adMedia.gt(0) ? A.div(adMedia) : new Decimal(0);

    const netAdMedia = H.gt(0) ? H.div(1.11) : new Decimal(0);
    const netRoas = netAdMedia.gt(0) ? A.div(netAdMedia) : new Decimal(0);

    const deviasi = akselerasiOn ? new Decimal(0.7) : new Decimal(0.8);
    const roasSet = roasIdeal.div(deviasi);
    const netRoasSet = netRoas.div(deviasi);

    // Tokopedia ROI
    const netProfitAfterAds = H.minus(adCash);
    const netMarginPct = D.gt(0) ? netProfitAfterAds.div(D).mul(100) : new Decimal(0);
    const roiIklan = adCash.gt(0) ? netProfitAfterAds.div(adCash).mul(100) : new Decimal(0);
    const totalModal = G.plus(adCash);
    const roiBisnis = totalModal.gt(0) ? netProfitAfterAds.div(totalModal).mul(100) : new Decimal(0);

    return {
      omzetReal: D.toDecimalPlaces(0).toNumber(),
      hppReal: G.toDecimalPlaces(0).toNumber(),
      ratio,
      grossProfitReal: H.toDecimalPlaces(0).toNumber(),
      roasIdeal: roasIdeal.toDecimalPlaces(1).toNumber(),
      netRoas: netRoas.toDecimalPlaces(1).toNumber(),
      roasSet: roasSet.toDecimalPlaces(1).toNumber(),
      netRoasSet: netRoasSet.toDecimalPlaces(1).toNumber(),
      adCash: adCash.toDecimalPlaces(0).toNumber(),
      netProfitAfterAds: netProfitAfterAds.toDecimalPlaces(0).toNumber(),
      netMarginPct: netMarginPct.toDecimalPlaces(1).toNumber(),
      roiIklan: roiIklan.toDecimalPlaces(1).toNumber(),
      roiBisnis: roiBisnis.toDecimalPlaces(1).toNumber(),
    };
  }, [hargaFinal, voucherMax, totalFeePct, hppPcs, biayaProses, persenIklan, akselerasiOn]);

  // Perhitungan Mode Cari Harga
  const priceResult = useMemo(() => {
    const B = new Decimal(voucherMax || 0);
    const C = new Decimal(totalFeePct || 0).div(100);
    const E = new Decimal(hppPcs || 0);
    const F = new Decimal(biayaProses || 0);
    const G = E.plus(F);
    const I = new Decimal(persenIklan || 0).div(100);

    if (platform === 'shopee') {
      const A_roas = new Decimal(roasSetInput || 0);
      const deviasi = akselerasiOn ? new Decimal(0.7) : new Decimal(0.8);
      const J = A_roas.mul(deviasi);
      const denom = new Decimal(1)
        .minus(C)
        .minus(J.gt(0) && I.gt(0) ? new Decimal(1.11).div(J.mul(I)) : new Decimal(0));
      const P = denom.gt(0.01)
        ? B.mul(new Decimal(1).minus(C)).plus(G).div(denom)
        : new Decimal(0);
      const D = Decimal.max(0, P.minus(B).mul(new Decimal(1).minus(C)));
      const H = D.minus(G);
      const adCash = H.gt(0) ? H.mul(I) : new Decimal(0);
      const estNetProfit = H.minus(adCash).toDecimalPlaces(0).toNumber();
      const ratio = G.gt(0) ? P.div(G).toDecimalPlaces(1).toNumber() : 0;

      return {
        roasAktualEkspektasi: J.toDecimalPlaces(1).toNumber(),
        hppReal: G.toDecimalPlaces(0).toNumber(),
        hargaFinal: P.toDecimalPlaces(0).toNumber(),
        omzetRealEstimasi: D.toDecimalPlaces(0).toNumber(),
        grossProfitReal: H.toDecimalPlaces(0).toNumber(),
        estNetProfit,
        ratio,
      };
    } else {
      // Tokopedia Cari Harga berdasarkan Target Margin (%)
      const M = new Decimal(targetMarginTokped || 0).div(100);
      const denom = new Decimal(1).minus(C).minus(M);
      const P = denom.gt(0.01)
        ? B.mul(new Decimal(1).minus(C)).plus(G).div(denom)
        : new Decimal(0);
      const D = Decimal.max(0, P.minus(B).mul(new Decimal(1).minus(C)));
      const H = D.minus(G);
      const adCash = H.gt(0) ? H.mul(I) : new Decimal(0);
      const estNetProfit = H.minus(adCash).toDecimalPlaces(0).toNumber();
      const ratio = G.gt(0) ? P.div(G).toDecimalPlaces(1).toNumber() : 0;

      return {
        roasAktualEkspektasi: 0,
        hppReal: G.toDecimalPlaces(0).toNumber(),
        hargaFinal: P.toDecimalPlaces(0).toNumber(),
        omzetRealEstimasi: D.toDecimalPlaces(0).toNumber(),
        grossProfitReal: H.toDecimalPlaces(0).toNumber(),
        estNetProfit,
        ratio,
      };
    }
  }, [platform, roasSetInput, akselerasiOn, targetMarginTokped, voucherMax, totalFeePct, hppPcs, biayaProses, persenIklan]);

  return (
    <main className="min-h-screen bg-[#0f172a] py-6 px-4 text-slate-100">
      <div className="mx-auto w-full max-w-md space-y-3.5">
        {/* HEADER */}
        <header className="text-center space-y-1.5">
          <h1 className="text-xl font-bold text-white">
            {platform === 'shopee' ? 'Shopee ROAS Calculator' : 'Tokopedia ROI Calculator'}
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
            <span>Reseller Profit Calculator</span>
            <span>|</span>
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 cursor-pointer font-medium"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>HOW TO USE</span>
            </button>
          </div>
        </header>

        <HowToUseModal
          open={showGuide}
          onClose={() => setShowGuide(false)}
          onApplyExample={handleApplyExample}
        />

        {/* PLATFORM SELECTOR */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#1e293b] p-1 border border-slate-700/70">
          <button
            type="button"
            onClick={() => setPlatform('shopee')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              platform === 'shopee' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Shopee
          </button>
          <button
            type="button"
            onClick={() => setPlatform('tokopedia')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              platform === 'tokopedia' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Store className="h-3.5 w-3.5" />
            Tokopedia
          </button>
        </div>

        {/* MODE SELECTOR */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#1e293b] p-1 border border-slate-700/70">
          <button
            type="button"
            onClick={() => setMode('primary')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'primary' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {platform === 'shopee' ? 'Find ROAS' : 'Calculate ROI'}
          </button>
          <button
            type="button"
            onClick={() => setMode('find_price')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'find_price' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Find Price
          </button>
        </div>

        {mode === 'primary' ? (
          <>
            {/* BARIS A, B, C */}
            <div className="grid grid-cols-3 gap-2">
              <InputBox badge="A" label="Final Price" value={hargaFinal} onChange={setHargaFinal} />
              <InputBox badge="B" label="Max Voucher (Rp)" value={voucherMax} onChange={setVoucherMax} />
              <InputBox
                badge="C"
                label={platform === 'shopee' ? 'Admin Fee (%)' : 'Commission (%)'}
                value={adminFeePct}
                step="0.1"
                onChange={setAdminFeePct}
              />
            </div>

            {platform === 'tokopedia' && (
              <InputBox
                badge="C2"
                label="Tokopedia Dynamic Commission (%)"
                value={dynamicFeePct}
                step="0.1"
                onChange={setDynamicFeePct}
              />
            )}

            {/* D: REAL REVENUE */}
            <div className="flex items-center justify-between rounded-xl bg-[#1e293b] border border-slate-700/70 px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <LetterBadge letter="D" />
                <span className="text-xs font-semibold text-slate-200">REAL REVENUE</span>
                <FormulaBadge text="(A-B)×(1-C%)" />
              </div>
              <span className="text-sm font-bold text-white">
                {primaryResult.omzetReal.toLocaleString('id-ID')}
              </span>
            </div>

            {/* E & F */}
            <div className="grid grid-cols-2 gap-2.5">
              <InputBox badge="E" label="COGS / pcs" value={hppPcs} onChange={setHppPcs} />
              <InputBox badge="F" label="Order Processing Fee" value={biayaProses} onChange={setBiayaProses} />
            </div>

            {/* G & H */}
            <div className="rounded-xl bg-[#1e293b] border border-slate-700/70 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LetterBadge letter="G" />
                  <span className="text-xs font-semibold text-slate-200">REAL COGS</span>
                  <FormulaBadge text="E + F" />
                </div>
                <span className="text-sm font-bold text-white">
                  {primaryResult.hppReal.toLocaleString('id-ID')}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-amber-950/40 border border-amber-700/40 px-3 py-2 text-[11px]">
                <span className="text-amber-300 font-medium">Price / COGS Ratio</span>
                <span className="font-bold text-amber-200">
                  Final Price = {primaryResult.ratio}x Real COGS
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <LetterBadge letter="H" />
                  <span className="text-xs font-semibold text-slate-200">REAL GROSS PROFIT</span>
                  <FormulaBadge text="D - G" />
                </div>
                <span
                  className={`text-sm font-bold ${
                    getProfitStatus(primaryResult.grossProfitReal, hargaFinal > 0 && hppPcs > 0).textColor
                  }`}
                >
                  {formatRupiah(primaryResult.grossProfitReal)}
                </span>
              </div>
            </div>

            {/* I, J, K, L, M */}
            <div className="rounded-xl bg-[#1e293b] border border-slate-700/70 p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <LetterBadge letter="I" />
                  <span className="text-xs text-slate-300">
                    % of gross profit for ads
                  </span>
                </div>
                <div className="flex items-center gap-1 w-24">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={persenIklan === 0 ? '' : String(persenIklan)}
                    placeholder="0"
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^0-9.]/g, '');
                      setPersenIklan(raw === '' ? 0 : Math.min(100, parseFloat(raw) || 0));
                    }}
                    className="w-full rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 text-right text-sm font-semibold text-white"
                  />
                  <span className="text-xs text-slate-400">%</span>
                </div>
              </div>

              {platform === 'shopee' ? (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <LetterBadge letter="J" />
                      <span className="text-xs font-semibold text-slate-200">MIN IDEAL ROAS</span>
                      <FormulaBadge text="A / ((H×I%)/1,11)" />
                    </div>
                    <span className="text-lg font-bold text-white">{primaryResult.roasIdeal}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <LetterBadge letter="K" />
                      <span className="text-slate-300">NET ROAS</span>
                      <span className="text-[10px] italic text-rose-400">*not recommended</span>
                    </div>
                    <span className="font-semibold text-slate-200">{primaryResult.netRoas}</span>
                  </div>

                  <label className="flex items-center justify-end gap-2 text-xs text-slate-300 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={akselerasiOn}
                      onChange={(e) => setAkselerasiOn(e.target.checked)}
                      className="rounded border-slate-600"
                    />
                    <span>Performance Acceleration ON</span>
                  </label>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-700/70">
                    <div className="flex items-center gap-2">
                      <LetterBadge letter="L" />
                      <span className="text-xs font-semibold text-slate-200">ROAS SET in Seller Center</span>
                      <FormulaBadge text={akselerasiOn ? 'J / 70%' : 'J / 80%'} />
                    </div>
                    <span className="text-lg font-bold text-indigo-400">{primaryResult.roasSet}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <LetterBadge letter="M" />
                      <span className="text-slate-300">NET ROAS SET</span>
                      <span className="text-[10px] italic text-rose-400">*not recommended</span>
                    </div>
                    <span className="font-semibold text-slate-300">{primaryResult.netRoasSet}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-700/70">
                    <span className="text-slate-300">Net Profit After Ads</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          getProfitStatus(primaryResult.netProfitAfterAds, hargaFinal > 0 && hppPcs > 0).textColor
                        }`}
                      >
                        {formatRupiah(primaryResult.netProfitAfterAds)}
                      </span>
                      <ProfitStatusBadge
                        netProfitAfterAds={primaryResult.netProfitAfterAds}
                        isDataComplete={hargaFinal > 0 && hppPcs > 0}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">Max Ad Budget / Unit</span>
                    <span className="text-sm font-bold text-white">
                      {formatRupiah(primaryResult.adCash)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">Ad ROI</span>
                    <span className="text-sm font-bold text-emerald-400">
                      {primaryResult.roiIklan}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">Business ROI</span>
                    <span className="text-sm font-bold text-indigo-400">
                      {primaryResult.roiBisnis}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-700/70">
                    <span className="text-xs font-semibold text-slate-200">Net Profit After Ads</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          getProfitStatus(primaryResult.netProfitAfterAds, hargaFinal > 0 && hppPcs > 0).textColor
                        }`}
                      >
                        {formatRupiah(primaryResult.netProfitAfterAds)} ({primaryResult.netMarginPct}%)
                      </span>
                      <ProfitStatusBadge
                        netProfitAfterAds={primaryResult.netProfitAfterAds}
                        isDataComplete={hargaFinal > 0 && hppPcs > 0}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <>
            {/* MODE CARI HARGA */}
            {platform === 'shopee' ? (
              <>
                <InputBox
                  badge="A"
                  label="ROAS SET in Seller Center"
                  value={roasSetInput}
                  step="0.1"
                  onChange={setRoasSetInput}
                />
                <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/50 p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <LetterBadge letter="J" />
                      <span className="text-xs font-semibold text-indigo-200">EXPECTED ACTUAL ROAS</span>
                      <FormulaBadge text={akselerasiOn ? 'A × 70%' : 'A × 80%'} />
                    </div>
                    <span className="text-lg font-bold text-indigo-300">
                      {priceResult.roasAktualEkspektasi}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <InputBox
                badge="M"
                label="Target Net Margin (%)"
                value={targetMarginTokped}
                step="0.5"
                onChange={setTargetMarginTokped}
              />
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <InputBox badge="B" label="Max Voucher (Rp)" value={voucherMax} onChange={setVoucherMax} />
              <InputBox badge="C" label="Admin / Commission (%)" value={adminFeePct} step="0.1" onChange={setAdminFeePct} />
              <InputBox badge="E" label="COGS / pcs" value={hppPcs} onChange={setHppPcs} />
              <InputBox badge="F" label="Order Processing Fee" value={biayaProses} onChange={setBiayaProses} />
            </div>

            {/* CARD UNGU HARGA FINAL */}
            <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-lg space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-xs font-bold text-indigo-700">
                    P
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white uppercase">FINAL PRICE</div>
                    <span className="inline-block rounded bg-amber-300 px-1.5 py-0.5 text-[10px] font-semibold text-slate-900">
                      {platform === 'shopee' ? 'Target ROAS → Final Price' : 'Target Margin → Final Price'}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-white">
                    {formatRupiah(priceResult.hargaFinal)}
                  </div>
                  <ProfitStatusBadge
                    netProfitAfterAds={priceResult.estNetProfit}
                    isDataComplete={hppPcs > 0 && priceResult.hargaFinal > 0}
                  />
                </div>
              </div>
            </div>

            {/* SIMULASI DARI HARGA FINAL */}
            <div className="rounded-xl bg-[#1e293b] border border-slate-700/70 p-3.5 space-y-2 text-xs">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Simulation From Final Price
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Estimated Real Revenue</span>
                <span className="font-bold text-white">
                  {formatRupiah(priceResult.omzetRealEstimasi)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Real Gross Profit</span>
                <span
                  className={`font-bold ${
                    getProfitStatus(priceResult.grossProfitReal, hppPcs > 0 && priceResult.hargaFinal > 0).textColor
                  }`}
                >
                  {formatRupiah(priceResult.grossProfitReal)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Estimated Profit After Ads</span>
                <span
                  className={`font-bold ${
                    getProfitStatus(priceResult.estNetProfit, hppPcs > 0 && priceResult.hargaFinal > 0).textColor
                  }`}
                >
                  {formatRupiah(priceResult.estNetProfit)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-amber-950/40 border border-amber-700/40 px-3 py-1.5 text-[11px]">
                <span className="text-amber-300">Ratio</span>
                <span className="font-bold text-amber-200">
                  Final Price = {priceResult.ratio}x Real COGS
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function LetterBadge({ letter }: { letter: string }) {
  return (
    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-700 text-[10px] font-bold text-slate-200">
      {letter}
    </span>
  );
}

function FormulaBadge({ text }: { text: string }) {
  return (
    <span className="rounded bg-amber-500/20 border border-amber-500/40 px-1.5 py-0.5 text-[10px] font-mono text-amber-300">
      {text}
    </span>
  );
}

function InputBox({
  badge,
  label,
  value,
  onChange,
}: {
  badge: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: string;
}) {
  return (
    <div className="rounded-xl bg-[#1e293b] border border-slate-700/70 p-2.5 space-y-1.5">
      <div className="flex items-center gap-1.5">
        <LetterBadge letter={badge} />
        <label className="text-[11px] font-medium text-slate-300 truncate">{label}</label>
      </div>
      <input
        type="text"
        inputMode="decimal"
        placeholder="0"
        value={value === 0 ? '' : String(value)}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^0-9.]/g, '');
          onChange(raw === '' ? 0 : Math.max(0, parseFloat(raw) || 0));
        }}
        className="w-full rounded-lg bg-slate-800/90 border border-slate-600/70 px-2.5 py-1.5 text-sm font-semibold text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
      />
    </div>
  );
}
