import Link from "next/link";
import { ArrowRight, ClipboardCheck, FileCheck2, SearchCheck } from "lucide-react";
import { auditRisks } from "@/data/mockData";

const auditStages = [
  { title: "Plan the engagement", desc: "Understand the entity and its environment, agree the scope, and identify areas that may need focused attention." },
  { title: "Assess risk and controls", desc: "Consider where material misstatements could occur and whether relevant controls are designed and operating effectively." },
  { title: "Gather evidence", desc: "Perform procedures such as inspection, observation, confirmation, recalculation, and analytical review." },
  { title: "Conclude and report", desc: "Evaluate the findings, resolve outstanding matters, and form an opinion based on sufficient appropriate evidence." },
];

const evidenceExamples = [
  ["Inspection", "Examine records, contracts, invoices, or physical assets."],
  ["Confirmation", "Obtain information directly from an independent third party."],
  ["Recalculation", "Check the mathematical accuracy of a record or calculation."],
  ["Observation", "Watch a process or control being performed at a point in time."],
];

export default function AuditingPage() {
  return (
    <div className="space-y-12">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Auditing tutorials</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Auditing and assurance</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">Understand how an independent auditor assesses risk, evaluates relevant controls, gathers evidence, and reports a conclusion on financial statements.</p>
      </header>

      <section aria-labelledby="risk-heading">
        <h2 id="risk-heading" className="mb-5 text-2xl font-bold">The audit risk model</h2>
        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">Auditors consider the risk that a material misstatement exists and the chance their procedures will not detect it. Risk assessment helps shape the nature, timing, and extent of audit work.</p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {auditRisks.map((risk, index) => (
            <article key={risk.title} className="surface-card p-6">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-accent-soft)] text-sm font-bold text-[var(--accent-dark)]">{index + 1}</span>
              <h3 className="mb-2 text-lg font-bold">{risk.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{risk.desc}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 rounded-lg border border-[var(--border-color)] px-4 py-3 text-sm font-semibold">Audit risk = Risk of material misstatement × Detection risk</p>
      </section>

      <section aria-labelledby="stages-heading">
        <h2 id="stages-heading" className="mb-5 text-2xl font-bold">The audit process at a glance</h2>
        <ol className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {auditStages.map((stage, index) => (
            <li key={stage.title} className="surface-alt flex gap-4 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white">{index + 1}</span>
              <div><h3 className="mb-1 font-bold">{stage.title}</h3><p className="text-sm leading-relaxed text-[var(--text-muted)]">{stage.desc}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-2"><SearchCheck size={21} className="text-[var(--accent-dark)]" aria-hidden="true" /><h2 className="text-2xl font-bold">Evidence should support the assertion</h2></div>
          <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">Audit evidence is the information used to reach conclusions. Its sufficiency relates to quantity; its appropriateness relates to relevance and reliability.</p>
          <ul className="space-y-3">
            {evidenceExamples.map(([name, desc]) => <li key={name} className="surface-card p-4"><strong className="text-sm">{name}</strong><p className="mt-1 text-sm text-[var(--text-muted)]">{desc}</p></li>)}
          </ul>
        </div>
        <div className="surface-alt p-6 sm:p-8">
          <ClipboardCheck size={25} className="mb-4 text-[var(--accent-dark)]" aria-hidden="true" />
          <h2 className="mb-3 text-2xl font-bold">What an audit opinion means</h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">The auditor's report communicates whether the financial statements are prepared, in all material respects, in accordance with the applicable reporting framework.</p>
          <div className="flex items-start gap-3 border-t border-[var(--border-color)] pt-4">
            <FileCheck2 size={19} className="mt-0.5 shrink-0 text-[var(--accent-dark)]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">An unmodified opinion is not a guarantee that every transaction is correct; an audit provides reasonable, not absolute, assurance.</p>
          </div>
        </div>
      </section>

      <Link href="/taxation" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Explore taxation basics <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  );
}
