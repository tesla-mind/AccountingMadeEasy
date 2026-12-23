import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AccountingLessonTracker from "@/components/AccountingLessonTracker";
import JournalCheatTable from "@/components/JournalCheatTable";

export default function AccountingPage() {
  return (
    <>
      <section className="border-b border-blue-100 bg-ice py-12 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Accounting Tutorials</span>
          <h1 className="font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">8 Plain-English Accounting Lessons</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">Tick off each lesson as you read it to track your progress.</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <AccountingLessonTracker />
        <JournalCheatTable />
        <Link href="/auditing" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline dark:text-blue-400">Continue to Auditing Tutorials <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </>
  );
}
