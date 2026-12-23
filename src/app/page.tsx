import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Flame, Globe, Landmark, Package, Percent, ShieldCheck, Sparkles, TrendingUp, Wallet } from "lucide-react";
import AccountingEquationTool from "@/components/AccountingEquationTool";

const bakeryItems = [
  { icon: Package, type: "Inventory (Asset)", name: "Flour & Sugar", value: "₦80,000" },
  { icon: Flame, type: "Equipment (Asset)", name: "Bakery Oven", value: "₦320,000" },
  { icon: Wallet, type: "Cash (Asset)", name: "Cash in Till", value: "₦100,000" },
  { icon: Landmark, type: "Liability (Owed)", name: "Bank Loan", value: "₦150,000" },
  { icon: TrendingUp, type: "Monthly Profit", name: "Bread Kept", value: "₦120,000" },
];

const subjects = [
  { href: "/accounting", icon: BookOpen, title: "Accounting", description: "Record money coming in and going out so you always know if a business made a profit.", cta: "Open Lessons" },
  { href: "/auditing", icon: ShieldCheck, title: "Auditing", description: "See how auditors check receipts and records like a referee checking the scoreboard.", cta: "Explore Auditing" },
  { href: "/taxation", icon: Percent, title: "Taxation", description: "Understand VAT, Personal Income Tax, and Company Tax with a live interactive estimator.", cta: "Try Tax Calculator" },
  { href: "/accounting", icon: Globe, title: "IFRS", description: "Global accounting rules explained in plain English so every country reads the same report.", cta: "Read Intro to IFRS" },
  { href: "/accounting", icon: BarChart3, title: "Financial Management", description: "Practical habits for budgeting cash, managing bills, and choosing smart investments.", cta: "Learn Cash Basics" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-grid-bg border-b border-slate-200 transition-colors duration-200 dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-ice px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"><Sparkles className="h-3.5 w-3.5" /> Free Accounting Education</span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-navy dark:text-white sm:text-5xl lg:text-[54px]">Learn Accounting, Auditing, Tax &amp; IFRS — <span className="text-accent dark:text-blue-400">Made Simple</span></h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">No confusing jargon or heavy textbooks. We explain money, records, audits, and taxes using everyday stories like bakeries, coffee shops, and simple checklists.</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/accounting" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all hover:bg-navy dark:bg-blue-600 dark:hover:bg-blue-500">Start Learning Free <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/resources" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-ice dark:border-slate-700 dark:bg-zinc-900 dark:text-blue-300 dark:hover:bg-zinc-800"><BookOpen className="h-4 w-4" /> Explore Resources</Link>
            </div>
          </div>
          <div className="lg:col-span-5"><AccountingEquationTool /></div>
        </div>
      </section>

      <section className="border-b border-blue-100 bg-ice dark:border-slate-800 dark:bg-zinc-950" aria-label="Site statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {[["50+", "Simple Lessons"], ["100%", "Free Forever"], ["10+", "Cheat Sheets"], ["0", "Confusing Jargon"]].map(([value, label]) => <div key={label}><p className="font-display text-2xl font-extrabold text-primary dark:text-blue-400 sm:text-3xl">{value}</p><p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">{label}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900 sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><span className="mb-2 inline-block rounded-full bg-ice px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary dark:bg-blue-950/60 dark:text-blue-300">Real-Life Example</span><h2 className="font-display text-2xl font-extrabold text-navy dark:text-white sm:text-3xl">Mama Tunde’s Bakery in 1 Minute</h2><p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">See how everyday bakery items map straight to simple accounting words—no textbook required.</p></div>
            <Link href="/accounting" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:underline dark:text-blue-400">Read Full Accounting Lessons <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {bakeryItems.map(({ icon: Icon, type, name, value }, index) => <article key={name} className={`rounded-2xl border p-4 ${index === 3 ? "border-slate-200 bg-slate-50 dark:border-amber-800/50 dark:bg-amber-950/30" : index === 4 ? "col-span-2 border-emerald-200 bg-emerald-50 dark:border-emerald-800/50 dark:bg-emerald-950/30 sm:col-span-1" : "border-blue-100 bg-ice dark:border-slate-700 dark:bg-zinc-800/80"}`}>
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-primary shadow-sm dark:bg-zinc-900 dark:text-blue-400"><Icon className="h-5 w-5" /></span>
              <p className="text-[11px] font-bold uppercase text-accent dark:text-blue-400">{type}</p><h3 className="mt-0.5 font-display text-lg font-bold text-navy dark:text-white">{name}</h3><p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">{value}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-ice/60 py-16 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center"><span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Core Subjects</span><h2 className="mt-2 font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">Everything You Need, Explained Simply</h2></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map(({ href, icon: Icon, title, description, cta }) => <Link key={title} href={href} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-zinc-900 dark:hover:border-blue-600">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-blue-950/60 dark:text-blue-300"><Icon className="h-6 w-6" /></span><h3 className="font-display text-xl font-bold text-navy dark:text-white">{title}</h3><p className="mt-2 flex-grow text-sm text-slate-600 dark:text-slate-400">{description}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent dark:text-blue-400">{cta} <ArrowRight className="h-4 w-4" /></span>
            </Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
