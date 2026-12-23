"use client";

import { useState } from "react";
import { AlertTriangle, CheckCheck, CheckCircle2, ChevronDown, XCircle } from "lucide-react";
import { auditingLessons } from "@/data/siteData";

const checklist = [
  ["Plan the Audit", "Understand what the business sells and where mistakes could happen."],
  ["Check Internal Controls", "Confirm one person isn’t handling cash AND approving receipts alone."],
  ["Inspect Receipts (Vouching)", "Match sales and expense entries to real paper or digital receipts."],
  ["Count Physical Items", "Count actual cash in the till and bags of flour in the store."],
  ["Write the Audit Report", "Give a clear opinion (Clean, Qualified, Adverse, or Disclaimer)."],
];

export default function AuditChecklist() {
  const [checked, setChecked] = useState<boolean[]>(checklist.map(() => false));
  const done = checked.filter(Boolean).length;
  const percent = Math.round(done / checklist.length * 100);
  const [openLesson, setOpenLesson] = useState(0);

  return (
    <div className="space-y-10">
      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold text-navy dark:text-white">Interactive 5-Step Auditing Checklist</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">Check off each step as you learn the audit flow.</p>
          </div>
          <span className="self-start rounded-full bg-ice px-3 py-1 text-xs font-bold text-primary dark:bg-blue-950/60 dark:text-blue-300" aria-live="polite">{done} / 5 Done</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"><div className="h-full rounded-full bg-primary transition-all duration-300 dark:bg-blue-500" style={{ width: `${percent}%` }} /></div>
        <div className="space-y-2.5 text-sm">
          {checklist.map(([title, description], index) => (
            <label key={title} className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-3 transition-colors hover:bg-ice dark:bg-zinc-800/70 dark:hover:bg-zinc-800">
              <input type="checkbox" checked={checked[index]} onChange={(event) => setChecked((current) => current.map((value, itemIndex) => itemIndex === index ? event.target.checked : value))} className="mt-0.5 h-4 w-4 accent-primary" />
              <span><strong>Step {index + 1}: {title}</strong> — {description}</span>
            </label>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-800/60 dark:bg-rose-950/30">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-rose-700 dark:text-rose-400"><AlertTriangle className="h-5 w-5" /> Red Flags (Watch Out!)</h2>
          {["Missing receipts for large cash expenses.", "One person collects cash, records it, and keeps the keys.", "Bank statement doesn’t match the cash book."].map((item) => <p key={item} className="flex items-start gap-2 text-sm text-rose-900 dark:text-rose-200"><XCircle className="mt-0.5 h-4 w-4 shrink-0" />{item}</p>)}
        </section>
        <section className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800/60 dark:bg-emerald-950/30">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-emerald-700 dark:text-emerald-400"><CheckCheck className="h-5 w-5" /> Good Signs (Healthy!)</h2>
          {["Neat, numbered receipts filed by date.", "Duties split between two different people.", "Monthly bank reconciliations done on time."].map((item) => <p key={item} className="flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-200"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />{item}</p>)}
        </section>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-navy dark:text-white">Quick Auditing Lessons</h2>
        {auditingLessons.map(({ title, description }, index) => (
          <div key={title} className={`accordion-item overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-zinc-900 ${openLesson === index ? "open" : ""}`}>
            <button type="button" onClick={() => setOpenLesson((current) => current === index ? -1 : index)} aria-expanded={openLesson === index} className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left font-display font-bold text-navy dark:text-white">
              {index + 1}. {title}<ChevronDown className="accordion-chevron h-5 w-5 shrink-0 text-slate-400" />
            </button>
            <div className="accordion-content"><p className="border-t border-slate-100 px-6 pb-5 pt-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">{description}</p></div>
          </div>
        ))}
      </section>
    </div>
  );
}
