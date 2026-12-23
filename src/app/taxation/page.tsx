import Link from "next/link";
import { ArrowRight, Building2, CircleDollarSign, ReceiptText } from "lucide-react";

const taxTypes = [
  { icon: CircleDollarSign, title: "Direct taxes", desc: "Generally charged on income or profit and paid by the person or organization on which the tax is imposed.", examples: "Personal income tax and corporate income tax." },
  { icon: ReceiptText, title: "Indirect taxes", desc: "Generally charged on transactions, goods, or services and collected through a supply chain.", examples: "Value Added Tax (VAT), sales taxes, and excise duties." },
];

const taxSteps = [
  ["Know the rules", "Identify the relevant tax authority, period, rates, thresholds, and filing obligations."],
  ["Keep reliable records", "Organize invoices, receipts, payroll records, and supporting documents."],
  ["Calculate carefully", "Determine taxable amounts and apply only deductions or reliefs permitted by local law."],
  ["File and pay on time", "Submit accurate returns and settle amounts due within the applicable deadlines."],
];

export default function TaxationPage() {
  return (
    <div className="space-y-12">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Taxation</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Taxation fundamentals</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">Learn the core ideas behind direct and indirect taxes, taxable income, record keeping, and filing in plain language.</p>
      </header>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {taxTypes.map(({ icon: Icon, title, desc, examples }) => (
          <article key={title} className="surface-card p-6 sm:p-8">
            <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]"><Icon size={22} aria-hidden="true" /></span>
            <h2 className="mb-2 text-xl font-bold">{title}</h2>
            <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">{desc}</p>
            <p className="border-t border-[var(--border-color)] pt-4 text-sm"><strong>Examples:</strong> <span className="text-[var(--text-muted)]">{examples}</span></p>
          </article>
        ))}
      </section>

      <section aria-labelledby="tax-cycle-heading">
        <h2 id="tax-cycle-heading" className="mb-5 text-2xl font-bold">A practical tax compliance cycle</h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {taxSteps.map(([title, desc], index) => (
            <li key={title} className="surface-alt flex gap-4 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--bg-surface)] font-bold text-[var(--accent-dark)]">{index + 1}</span>
              <div><h3 className="mb-1 font-bold">{title}</h3><p className="text-sm leading-relaxed text-[var(--text-muted)]">{desc}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <article className="surface-card p-6">
          <Building2 size={23} className="mb-3 text-[var(--accent-dark)]" aria-hidden="true" />
          <h2 className="mb-2 text-lg font-bold">Tax avoidance and tax evasion</h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]"><strong className="text-[var(--text-main)]">Tax avoidance</strong> generally refers to arranging affairs within the law to reduce tax. <strong className="text-[var(--text-main)]">Tax evasion</strong> involves illegal conduct such as deliberately hiding income or falsifying records.</p>
        </article>
        <article className="surface-alt p-6">
          <h2 className="mb-2 text-lg font-bold">A note on local rules</h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">Tax rates, definitions, deadlines, and reliefs differ by jurisdiction and change over time. Use these explanations as general learning material and verify decisions against current local rules or advice from a qualified tax professional.</p>
        </article>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Browse tax study resources <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Suggest a topic <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
