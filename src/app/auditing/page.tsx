import AuditChecklist from "@/components/AuditChecklist";

export default function AuditingPage() {
  return (
    <>
      <section className="border-b border-blue-100 bg-ice py-12 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Auditing Tutorials</span>
          <h1 className="font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">Auditing: Like a Referee Checking the Scoreboard</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">An auditor doesn’t run the business—they double-check receipts, bank balances, and rules to confirm the financial story is honest and fair.</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <AuditChecklist />
      </div>
    </>
  );
}
