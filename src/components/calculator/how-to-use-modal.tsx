'use client';

import React, { useEffect, useState } from 'react';
import {
  X,
  BookOpen,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export interface ExamplePreset {
  hargaFinal: number;
  voucherMax: number;
  adminFeePct: number;
  hppPcs: number;
  biayaProses: number;
  persenIklan: number;
}

interface HowToUseModalProps {
  open: boolean;
  onClose: () => void;
  onApplyExample: (example: ExamplePreset) => void;
}

const EXAMPLE_DATA: ExamplePreset = {
  hargaFinal: 100000,
  voucherMax: 2000,
  adminFeePct: 25,
  hppPcs: 50000,
  biayaProses: 1250,
  persenIklan: 50,
};

const SECTIONS = [
  { id: 1, title: '1. Overview' },
  { id: 2, title: '2. Preparation' },
  { id: 3, title: '3. Find ROAS' },
  { id: 4, title: '4. Find Price' },
  { id: 5, title: '5. Profit Status' },
  { id: 6, title: '6. Simulations' },
  { id: 7, title: '7. Glossary' },
  { id: 8, title: '8. Practical Tips' },
] as const;

const GLOSSARY_ITEMS = [
  { term: 'COGS (HPP)', def: 'Cost of Goods Sold, the purchase price per unit from your supplier.' },
  { term: 'Real COGS', def: 'Total actual cost per unit: Supplier COGS plus Order Processing Fee (E + F).' },
  { term: 'Real Revenue', def: 'Net revenue entering your store after Seller Voucher and Admin Fee: (A - B) × (1 - C%).' },
  { term: 'Gross Profit', def: 'Gross profit before deducting advertising costs: Real Revenue - Real COGS (D - G).' },
  { term: 'Net Profit', def: 'Actual net profit you keep after deducting advertising costs.' },
  { term: 'ROAS', def: 'Return on Ad Spend, the ratio of ad-attributed revenue to ad spend.' },
  { term: 'Break-Even ROAS', def: 'The ROAS threshold where all gross profit goes to ads (net profit = Rp0).' },
  { term: 'Target ROAS', def: 'The minimum ROAS required to keep your remaining profit healthy based on ad allocation.' },
  { term: 'ROI', def: 'Return on Investment, the percentage of net profit relative to total capital or ad spend.' },
  { term: 'Net Profit Margin', def: 'Percentage of net profit after ads divided by Real Revenue.' },
  { term: 'Seller Voucher', def: 'Store discount or voucher whose cost is borne by the seller.' },
  { term: 'Admin Fee', def: 'Total percentage deduction for marketplace service and commission fees.' },
  { term: 'Ad Allocation', def: 'Percentage of Real Gross Profit you allocate toward advertising.' },
];

export function HowToUseModal({ open, onClose, onApplyExample }: HowToUseModalProps) {
  const [step, setStep] = useState(1);
  const [confirmApply, setConfirmApply] = useState(false);
  const [openGlossary, setOpenGlossary] = useState<string | null>('COGS (HPP)');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-use-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-700 bg-[#0f172a] text-slate-100 shadow-2xl">
        {/* HEADER */}
        <div className="flex items-start justify-between border-b border-slate-800 p-4 sm:p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 id="how-to-use-title" className="text-base sm:text-lg font-bold text-white">
                Calculator User Guide
              </h2>
              <p className="text-xs text-slate-400">
                Interactive educational guide for beginner resellers & dropshippers.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* SECTION TABS */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-800 bg-slate-900/60 px-4 py-2.5">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStep(s.id)}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                step === s.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800/70 text-slate-400 hover:text-white'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs leading-relaxed text-slate-300">
          {step === 1 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 1 – Understanding the Calculator</h3>
              <p>
                This calculator is designed to help <strong>resellers</strong> and <strong>dropshippers</strong> calculate real profit before and after ads on Shopee and Tokopedia.
              </p>
              <div className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-3.5 space-y-1.5">
                <div className="font-semibold text-white">What can you calculate?</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-300">
                  <li>Real Revenue after marketplace admin fees & seller vouchers.</li>
                  <li>Real COGS (product cost + order processing fee).</li>
                  <li>Gross Profit & Net Profit (profit after ads).</li>
                  <li>Safe ad budget limits, Break-Even ROAS, Seller Center Target ROAS, and ROI.</li>
                  <li>Ideal selling price based on target ROAS or target margin.</li>
                </ul>
              </div>
              <p className="text-slate-400">
                Every store has different business conditions (suppliers, admin categories, and ad strategies). Therefore, calculation results depend entirely on the data you enter.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 2 – Preparation Before Starting</h3>
              <p>Prepare the following numbers from your supplier invoices and Seller Center:</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <InfoCard title="Supplier COGS" desc="Purchase price per unit from your supplier." />
                <InfoCard title="Order Processing Fee" desc="Fixed fee per order from marketplace or packing." />
                <InfoCard title="Marketplace Admin Fee" desc="Total % category admin fee + promo programs." />
                <InfoCard title="Seller Voucher" desc="Store voucher amount borne by the seller." />
                <InfoCard title="Ad Allocation (%)" desc="% of gross profit you are willing to spend on ads." />
                <InfoCard title="Target Margin" desc="Net profit margin percentage you want to keep." />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 3 – How to Use Find ROAS</h3>
              <div className="space-y-2">
                <InputGuide badge="A" name="Final Price" desc="Selling price to buyers. Example: Rp100.000. Higher = higher profit; lower = lower profit." />
                <InputGuide badge="B" name="Max Voucher" desc="Store discount borne by seller. Example: Rp2.000. Higher = lower real revenue." />
                <InputGuide badge="C" name="Admin Fee (%)" desc="Total marketplace % deduction. Example: 25%. Higher = lower real revenue." />
                <InputGuide badge="E" name="COGS / pcs" desc="Product modal cost. Example: Rp50.000. Higher = lower gross profit." />
                <InputGuide badge="F" name="Order Processing Fee" desc="Fixed fee per order. Example: Rp1.250." />
                <InputGuide badge="I" name="Ad Allocation (%)" desc="% of gross profit for ads. Example: 50%. Higher = larger ad budget, lower net profit." />
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-3.5 space-y-1">
                <div className="font-semibold text-white">Example Simulation Results</div>
                <p>Real Revenue: <strong>Rp73.500</strong> • Real COGS: <strong>Rp51.250</strong> • Real Gross Profit: <strong>Rp22.250</strong></p>
                <p>Ad Allocation (50%): <strong>Rp11.125</strong> • Ideal ROAS: <strong>10</strong> • Seller Center ROAS (70%): <strong>14,3</strong> • Net Profit After Ads: <strong>Rp11.125</strong>.</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 4 – How to Use Find Price</h3>
              <p>
                Use <strong>Find Price</strong> when you haven&apos;t set a selling price yet and want to know a safe price based on your target ROAS (Shopee) or target margin (Tokopedia).
              </p>
              <div className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-3.5 space-y-1.5">
                <div className="font-semibold text-white">Types of Prices</div>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Break-Even Price:</strong> Minimum price to avoid loss (profit = Rp0).</li>
                  <li><strong>Target Margin Price:</strong> Price to achieve a specific margin before ads.</li>
                  <li><strong>Target ROAS Price:</strong> Price that accounts for ad spend, 11% ad VAT, and performance deviation (70% or 80%).</li>
                </ul>
              </div>
              <p className="text-slate-400">
                Resellers with different COGS or admin fees will get different recommended selling prices.
              </p>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 5 – Understanding Profit Status</h3>
              <p>
                Profit status is determined by <strong>Net Profit After Ads</strong>, not by how high or low the selling price is.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <div>
                    <div className="font-bold text-emerald-400">GREEN – PROFIT</div>
                    <div>Net profit after ads is greater than Rp0.</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                  <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
                  <div>
                    <div className="font-bold text-amber-400">YELLOW – BREAK-EVEN</div>
                    <div>Net profit equals Rp0 (rounding tolerance up to Rp1).</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3">
                  <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                  <div>
                    <div className="font-bold text-rose-400">RED – LOSS</div>
                    <div>Net profit after ads is less than Rp0.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 6 – 3 Fictional Reseller Simulations</h3>
              <div className="space-y-2.5">
                <SimCard
                  title="1. Low-Price Product (Accessories)"
                  detail="Price Rp25.000 • Voucher Rp0 • Admin 15% → Real Revenue Rp21.250 • Real COGS Rp13.250 → Gross Profit Rp8.000. 40% ad allocation (Rp3.200) → Net Profit Rp4.800 (PROFIT)."
                />
                <SimCard
                  title="2. Mid-Price Product (Fashion)"
                  detail="Price Rp100.000 • Voucher Rp2.000 • Admin 25% → Real Revenue Rp73.500 • Real COGS Rp51.250 → Gross Profit Rp22.250. 50% ad allocation (Rp11.125) → Net Profit Rp11.125 (PROFIT)."
                />
                <SimCard
                  title="3. High-Price Product (Electronics/Skincare Bundle)"
                  detail="Price Rp250.000 • Voucher Rp10.000 • Admin 12% → Real Revenue Rp211.200 • Real COGS Rp151.250 → Gross Profit Rp59.950. 30% ad allocation (Rp17.985) → Net Profit Rp41.965 (PROFIT)."
                />
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-white">Part 7 – Glossary</h3>
              <div className="space-y-1.5">
                {GLOSSARY_ITEMS.map((item) => {
                  const isOpen = openGlossary === item.term;
                  return (
                    <div
                      key={item.term}
                      className="rounded-xl border border-slate-800 bg-[#1e293b]/70 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenGlossary(isOpen ? null : item.term)}
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left font-semibold text-white cursor-pointer"
                      >
                        <span>{item.term}</span>
                        {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-800 px-3.5 py-2 text-slate-300">
                          {item.def}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 8 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Part 8 – Practical Tips</h3>
              <ul className="list-disc pl-4 space-y-1.5 text-slate-300">
                <li>Ensure COGS matches your latest supplier prices (including inbound shipping).</li>
                <li>Check active marketplace admin fees & promo programs in your Seller Center.</li>
                <li>Always include Seller Vouchers so revenue isn&apos;t overestimated.</li>
                <li>Account for operational and order processing fees.</li>
                <li>Don&apos;t just chase high revenue; focus on <strong>Net Profit After Ads</strong>.</li>
                <li>Evaluate your target ROAS regularly based on actual ad dashboard performance.</li>
              </ul>
            </div>
          )}

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-[11px] text-amber-200">
            All numbers in this guide are simulation examples to help you understand the calculator. Adjust each input to match your own store and product conditions.
          </div>
        </div>

        {/* FOOTER NAVIGATION */}
        <div className="border-t border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </button>
              <button
                type="button"
                disabled={step === SECTIONS.length}
                onClick={() => setStep((s) => Math.min(SECTIONS.length, s + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Start
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!confirmApply ? (
                <button
                  type="button"
                  onClick={() => setConfirmApply(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Try Example Numbers
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyExample(EXAMPLE_DATA);
                      setConfirmApply(false);
                      onClose();
                    }}
                    className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                  >
                    Apply Example
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmApply(false)}
                    className="rounded-lg bg-slate-700 px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-3">
      <div className="font-semibold text-white">{title}</div>
      <div className="text-slate-400 mt-0.5">{desc}</div>
    </div>
  );
}

function InputGuide({ badge, name, desc }: { badge: string; name: string; desc: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#1e293b]/60 p-2.5 flex items-start gap-2.5">
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-700 text-[10px] font-bold text-white">
        {badge}
      </span>
      <div>
        <div className="font-semibold text-white">{name}</div>
        <div className="text-slate-400">{desc}</div>
      </div>
    </div>
  );
}

function SimCard({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-3 space-y-1">
      <div className="font-semibold text-indigo-300">{title}</div>
      <div className="text-slate-300">{detail}</div>
    </div>
  );
}
