"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Scale } from "lucide-react";

const fieldClass = "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-700 dark:bg-black dark:text-white";

function formatNumber(value: number) {
  return value.toLocaleString("en-US");
}

export default function AccountingEquationTool() {
  const [assets, setAssets] = useState("500000");
  const [liabilities, setLiabilities] = useState("150000");
  const [equity, setEquity] = useState("350000");
  const assetValue = Number(assets) || 0;
  const liabilityValue = Number(liabilities) || 0;
  const equityValue = Number(equity) || 0;
  const balanced = Math.abs(assetValue - liabilityValue - equityValue) < 0.01;
  const resultClass = balanced
    ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300"
    : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300";

  return (
    <section aria-labelledby="equation-heading" className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-blue-950/5 dark:border-slate-800 dark:bg-zinc-900 dark:shadow-none sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-accent dark:text-blue-400">Live Interactive Tool</span>
          <h2 id="equation-heading" className="font-display text-lg font-bold text-navy dark:text-white">Accounting Equation Quick-Check</h2>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ice text-primary dark:bg-blue-950/60 dark:text-blue-300">
          <Scale className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">Edit the numbers below to check if <strong>Assets = Liabilities + Equity</strong>.</p>
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-navy dark:text-slate-200">
          Assets (What you own) — ₦
          <input type="number" value={assets} onChange={(event) => setAssets(event.target.value)} className={`${fieldClass} mt-1`} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-semibold text-navy dark:text-slate-200">
            Liabilities (You owe)
            <input type="number" value={liabilities} onChange={(event) => setLiabilities(event.target.value)} className={`${fieldClass} mt-1`} />
          </label>
          <label className="block text-xs font-semibold text-navy dark:text-slate-200">
            Equity (Yours)
            <input type="number" value={equity} onChange={(event) => setEquity(event.target.value)} className={`${fieldClass} mt-1`} />
          </label>
        </div>
      </div>
      <div aria-live="polite" className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${resultClass}`}>
        <div>
          <div className="text-sm font-bold">{balanced ? "Balanced!" : `Not Balanced (Off by ₦${formatNumber(Math.abs(assetValue - liabilityValue - equityValue))})`}</div>
          <div className="mt-0.5 text-xs font-medium">
            ₦{formatNumber(assetValue)} {balanced ? "=" : "≠"} ₦{formatNumber(liabilityValue)} + ₦{formatNumber(equityValue)}
          </div>
        </div>
        {balanced ? <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" /> : <AlertCircle className="h-6 w-6 shrink-0" aria-hidden="true" />}
      </div>
    </section>
  );
}
