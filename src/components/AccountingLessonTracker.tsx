"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { accountingLessons } from "@/data/siteData";

export default function AccountingLessonTracker() {
  const [completed, setCompleted] = useState<boolean[]>(accountingLessons.map((_, index) => index === 0));
  const [openLesson, setOpenLesson] = useState(0);
  const done = completed.filter(Boolean).length;
  const percent = Math.round(done / accountingLessons.length * 100);

  return (
    <div className="space-y-5">
      <section className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy dark:text-white sm:text-sm"><span>Your Accounting Progress</span><span aria-live="polite">{done} / {accountingLessons.length} Completed ({percent}%)</span></div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"><div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${percent}%` }} /></div>
      </section>
      <div className="space-y-3">
        {accountingLessons.map(({ title, description }, index) => (
          <article key={title} className={`accordion-item overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-zinc-900 ${openLesson === index ? "open" : ""}`}>
            <div className="flex items-center gap-3 px-5 py-4">
              <input type="checkbox" aria-label={`Mark ${title} complete`} checked={completed[index]} onChange={(event) => setCompleted((current) => current.map((value, itemIndex) => itemIndex === index ? event.target.checked : value))} className="h-4 w-4 shrink-0 cursor-pointer accent-accent" />
              <button type="button" onClick={() => setOpenLesson((current) => current === index ? -1 : index)} aria-expanded={openLesson === index} className="flex flex-grow items-center justify-between gap-2 text-left font-display font-bold text-navy dark:text-white">
                {index + 1}. {title}<ChevronDown className="accordion-chevron h-5 w-5 shrink-0 text-slate-400" />
              </button>
            </div>
            <div className="accordion-content"><p className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">{description}</p></div>
          </article>
        ))}
      </div>
    </div>
  );
}
