"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Download, Eye, Search, X } from "lucide-react";
import { resources, type Resource } from "@/data/siteData";

const categories = ["All", "Cheat Sheets", "Templates", "Guides", "Checklists"] as const;
type Category = typeof categories[number];

export default function ResourceLibrary() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Resource | null>(null);
  const [toast, setToast] = useState(false);
  const filtered = useMemo(() => resources.filter((resource) => {
    const matchesCategory = category === "All" || resource.category === category;
    const searchText = `${resource.title} ${resource.description} ${resource.category}`.toLowerCase();
    return matchesCategory && searchText.includes(query.toLowerCase().trim());
  }), [category, query]);

  useEffect(() => {
    if (!selected) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(false), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function startDownload() {
    setSelected(null);
    setToast(true);
  }

  return (
    <>
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row">
          <label className="relative w-full max-w-md">
            <span className="sr-only">Search resources</span>
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources (e.g., VAT, Bakery, Budget)..." className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-700 dark:bg-zinc-900 dark:text-white" />
          </label>
          <div className="flex flex-wrap gap-2" aria-label="Filter resources">
            {categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${category === item ? "bg-primary text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-zinc-800 dark:text-slate-300 dark:hover:bg-zinc-700"}`}>{item}</button>)}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((resource) => (
            <article key={resource.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-300 dark:border-slate-800 dark:bg-zinc-900 dark:hover:border-blue-600">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-ice px-2.5 py-1 text-[11px] font-bold text-primary dark:bg-blue-950/60 dark:text-blue-300">{resource.category}</span>
                <span className="text-[11px] font-medium text-slate-400">{resource.format}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-navy dark:text-white">{resource.title}</h2>
              <p className="mt-1.5 flex-grow text-sm text-slate-600 dark:text-slate-400">{resource.description}</p>
              <button type="button" onClick={() => setSelected(resource)} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ice py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-600 dark:hover:text-white">
                <Eye className="h-4 w-4" aria-hidden="true" /> Preview
              </button>
            </article>
          ))}
          {filtered.length === 0 && <p className="col-span-full py-12 text-center text-sm text-slate-500 dark:text-slate-400">No resources match your search. Try another word!</p>}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="resource-modal-title" className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between gap-4 bg-navy px-6 py-4 text-white dark:bg-zinc-950">
              <div><span className="text-[11px] font-bold uppercase tracking-wider text-blue-200">{selected.category} • {selected.format}</span><h2 id="resource-modal-title" className="font-display text-lg font-bold">{selected.title}</h2></div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close preview" className="rounded-lg p-1.5 transition-colors hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4 p-6">
              <p className="text-sm text-slate-600 dark:text-slate-400">{selected.description}</p>
              <pre className="whitespace-pre-wrap rounded-xl border border-blue-200 bg-ice p-4 font-mono text-xs leading-relaxed text-navy dark:border-slate-800 dark:bg-black dark:text-blue-100 sm:text-sm">{selected.preview}</pre>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setSelected(null)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-zinc-800">Close</button>
                <button type="button" onClick={startDownload} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy dark:bg-blue-600 dark:hover:bg-blue-500"><Download className="h-4 w-4" aria-hidden="true" /> Download Free Copy</button>
              </div>
            </div>
          </section>
        </div>
      )}

      {toast && <div role="status" className="fixed bottom-6 right-6 z-[70] flex items-center gap-2.5 rounded-xl bg-navy px-5 py-3.5 text-sm font-medium text-white shadow-xl dark:border dark:border-slate-700 dark:bg-zinc-900"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />Simulated download started — saved to your device!</div>}
    </>
  );
}
