import Link from "next/link";
import { ArrowRight, BookOpen, Scale } from "lucide-react";
import { accountingFaq } from "@/data/mockData";

const accountTypes = [
  { name: "Assets", description: "Resources the business controls that can provide future benefit.", examples: "Cash, equipment, inventory, and amounts owed by customers." },
  { name: "Liabilities", description: "Present obligations the business will need to settle.", examples: "Supplier balances, loans, and unpaid expenses." },
  { name: "Equity", description: "The owner's residual interest after liabilities are deducted from assets.", examples: "Owner contributions and accumulated profits." },
];

const accountingSteps = [
  ["1", "Identify", "Read the source document and identify the accounts affected."],
  ["2", "Analyze", "Decide whether each account increases or decreases."],
  ["3", "Record", "Enter equal debit and credit amounts in the journal."],
  ["4", "Summarize", "Post entries to ledgers and prepare a trial balance."],
  ["5", "Report", "Use adjusted balances to prepare financial statements."],
];

export default function AccountingPage() {
  return (
    <div className="space-y-12">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Accounting tutorials</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Accounting basics made easy</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">Build a confident foundation in the accounting equation, double-entry bookkeeping, journals, trial balances, and financial statements.</p>
      </header>

      <section className="surface-alt grid grid-cols-1 items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)]"><Scale size={17} aria-hidden="true" /> The foundation</span>
          <h2 className="mb-2 text-2xl font-bold">The accounting equation</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">Everything a business owns is financed either by amounts it owes to others or by the owners' interest in the business.</p>
        </div>
        <p className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-4 text-center text-lg font-bold text-[var(--accent-dark)] sm:text-xl">Assets = Liabilities + Equity</p>
      </section>

      <section aria-labelledby="accounts-heading">
        <div className="mb-5 flex items-center gap-3">
          <BookOpen className="text-[var(--accent-dark)]" size={22} aria-hidden="true" />
          <h2 id="accounts-heading" className="text-2xl font-bold">Three parts of the equation</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {accountTypes.map((account) => (
            <article key={account.name} className="surface-card p-6">
              <h3 className="mb-2 text-lg font-bold">{account.name}</h3>
              <p className="mb-3 text-sm leading-relaxed text-[var(--text-muted)]">{account.description}</p>
              <p className="border-t border-[var(--border-color)] pt-3 text-xs leading-relaxed"><span className="font-semibold">Examples:</span> {account.examples}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="double-entry-heading">
        <h2 id="double-entry-heading" className="mb-3 text-2xl font-bold">How double-entry bookkeeping works</h2>
        <p className="mb-5 max-w-3xl leading-relaxed text-[var(--text-muted)]">Each transaction affects at least two accounts. The total debit amount must equal the total credit amount, keeping the accounting equation balanced. A debit or credit describes a side of an entry; it does not automatically mean increase or decrease for every account type.</p>
        <div className="surface-card overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-[var(--bg-surface-alt)]">
              <tr><th className="px-5 py-3 font-semibold">Account type</th><th className="px-5 py-3 font-semibold">Typical increase</th><th className="px-5 py-3 font-semibold">Typical balance</th></tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              <tr><td className="px-5 py-3">Assets and expenses</td><td className="px-5 py-3">Debit</td><td className="px-5 py-3">Debit</td></tr>
              <tr><td className="px-5 py-3">Liabilities and equity</td><td className="px-5 py-3">Credit</td><td className="px-5 py-3">Credit</td></tr>
              <tr><td className="px-5 py-3">Revenue</td><td className="px-5 py-3">Credit</td><td className="px-5 py-3">Credit</td></tr>
            </tbody>
          </table>
        </div>
        <div className="surface-alt mt-5 p-5 text-sm leading-relaxed text-[var(--text-muted)]">
          <strong className="text-[var(--text-main)]">Example:</strong> A business buys equipment for cash. Equipment (an asset) increases with a debit, while cash (also an asset) decreases with a credit. The two sides are equal.
        </div>
      </section>

      <section aria-labelledby="cycle-heading">
        <h2 id="cycle-heading" className="mb-5 text-2xl font-bold">From transaction to financial report</h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {accountingSteps.map(([number, title, description]) => (
            <li key={number} className="surface-card p-5">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-accent-soft)] text-sm font-bold text-[var(--accent-dark)]">{number}</span>
              <h3 className="mb-1 font-bold">{title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-5 text-2xl font-bold">Quick questions</h2>
        <div className="space-y-3">
          {accountingFaq.map(({ q, a }) => (
            <details key={q} className="surface-card group p-5">
              <summary className="cursor-pointer list-none pr-6 font-semibold marker:hidden">{q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <Link href="/auditing" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Continue to auditing tutorials <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  );
}
