"use client";

import { useMemo, useState } from "react";

type TaxMode = "exclusive" | "inclusive";
type Currency = "₦" | "$";
const controlClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-bold text-navy focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-700 dark:bg-black dark:text-white";
const numberFormat = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function TaxCalculator() {
  const [amount, setAmount] = useState("100000");
  const [rate, setRate] = useState(7.5);
  const [currency, setCurrency] = useState<Currency>("₦");
  const [mode, setMode] = useState<TaxMode>("exclusive");
  const amountValue = Math.max(0, Number(amount) || 0);
  const values = useMemo(() => {
    if (mode === "exclusive") {
      const tax = amountValue * rate / 100;
      return { net: amountValue, tax, total: amountValue + tax };
    }
    const net = amountValue / (1 + rate / 100);
    return { net, tax: amountValue - net, total: amountValue };
  }, [amountValue, mode, rate]);
  const money = (value: number) => `${currency}${numberFormat.format(value)}`;

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-zinc-900 sm:p-8" aria-labelledby="tax-tool-heading">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-accent dark:text-blue-400">Interactive Tool</span>
          <h2 id="tax-tool-heading" className="font-display text-2xl font-extrabold text-navy dark:text-white">Live Tax / VAT Estimator</h2>
        </div>
        <div className="inline-flex self-start rounded-xl bg-slate-100 p-1 dark:bg-zinc-800">
          {(["₦", "$"] as const).map((symbol) => (
            <button key={symbol} type="button" onClick={() => setCurrency(symbol)} aria-pressed={currency === symbol} className={`rounded-lg px-3 py-1 text-xs font-bold ${currency === symbol ? "bg-white text-navy shadow-sm dark:bg-zinc-950 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}>
              {symbol} {symbol === "₦" ? "NGN" : "USD"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label htmlFor="tax-amount" className="mb-1.5 block text-xs font-bold text-navy dark:text-slate-200">Enter Amount ({currency})</label>
            <input id="tax-amount" type="number" min="0" value={amount} onChange={(event) => setAmount(event.target.value)} className={controlClass} />
            <div className="mt-2.5 flex flex-wrap gap-2">
              {[10000, 50000, 100000, 500000].map((value) => (
                <button key={value} type="button" onClick={() => setAmount(String(value))} className="rounded-lg bg-ice px-3 py-1 text-xs font-semibold text-primary hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60">{value.toLocaleString("en-US")}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="tax-rate" className="text-xs font-bold text-navy dark:text-slate-200">Tax Rate (%)</label>
              <span className="text-sm font-extrabold text-accent dark:text-blue-400">{rate}%</span>
            </div>
            <input id="tax-rate" type="range" min="0" max="30" step="0.5" value={rate} onChange={(event) => setRate(Number(event.target.value))} className="w-full cursor-pointer accent-accent" />
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-zinc-800">
            <button type="button" aria-pressed={mode === "exclusive"} onClick={() => setMode("exclusive")} className={`rounded-lg px-3 py-2.5 text-xs font-bold ${mode === "exclusive" ? "bg-primary text-white" : "text-slate-600 dark:text-slate-300"}`}>Tax Exclusive (Add Tax)</button>
            <button type="button" aria-pressed={mode === "inclusive"} onClick={() => setMode("inclusive")} className={`rounded-lg px-3 py-2.5 text-xs font-bold ${mode === "inclusive" ? "bg-primary text-white" : "text-slate-600 dark:text-slate-300"}`}>Tax Inclusive (Extract)</button>
          </div>
        </div>
        <div aria-live="polite" className="space-y-4 rounded-2xl border border-blue-200 bg-ice p-6 dark:border-slate-700 dark:bg-zinc-800/70">
          <div className="flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300"><span>Net Amount (Before Tax)</span><strong className="font-display text-lg text-navy dark:text-white">{money(values.net)}</strong></div>
          <div className="flex items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300"><span>Tax Amount ({rate}%)</span><strong className="font-display text-lg text-accent dark:text-blue-400">{money(values.tax)}</strong></div>
          <div className="flex items-center justify-between gap-3 border-t border-blue-200 pt-4 dark:border-slate-700"><span className="font-bold text-navy dark:text-white">Total Amount</span><strong className="font-display text-2xl font-extrabold text-navy dark:text-white">{money(values.total)}</strong></div>
          <p className="rounded-xl border border-blue-100 bg-white/80 p-3 text-xs text-slate-600 dark:border-slate-700 dark:bg-zinc-900 dark:text-slate-300">
            {mode === "exclusive" ? `Adding ${rate}% tax on top of ${money(amountValue)}.` : `Extracting ${rate}% tax already included inside ${money(amountValue)}.`}
          </p>
        </div>
      </div>
    </section>
  );
}
