"use client";

import { useState } from "react";
import { journalEntries, type JournalEntry } from "@/data/siteData";

const categories = ["All", "Sales", "Expenses", "Assets", "Loans"] as const;
type Filter = typeof categories[number];

export default function JournalCheatTable() {
  const [filter, setFilter] = useState<Filter>("All");
  const rows = filter === "All" ? journalEntries : journalEntries.filter((entry: JournalEntry) => entry.category === filter);

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-navy dark:text-white">Journal Entry Cheat Table</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Click a filter to see how everyday transactions are recorded.</p>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter journal entries">
          {categories.map((category) => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${filter === category ? "bg-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-700"}`}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead><tr className="bg-ice font-semibold text-navy dark:bg-zinc-800 dark:text-slate-100">
            <th className="rounded-tl-xl p-3">Everyday Transaction</th><th className="p-3">Debit (Dr)</th><th className="p-3">Credit (Cr)</th><th className="rounded-tr-xl p-3">Plain-English Reason</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {rows.map((entry) => <tr key={entry.transaction} className="hover:bg-slate-50 dark:hover:bg-zinc-800/60">
              <td className="p-3 font-medium text-navy dark:text-white">{entry.transaction}</td><td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">{entry.debit}</td><td className="p-3 font-semibold text-primary dark:text-blue-400">{entry.credit}</td><td className="p-3 text-slate-600 dark:text-slate-400">{entry.reason}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
