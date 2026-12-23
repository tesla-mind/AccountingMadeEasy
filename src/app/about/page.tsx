import Link from "next/link";
import { ArrowRight, BookOpenCheck, Lightbulb, Target } from "lucide-react";
import { aboutStats, siteInfo } from "@/data/mockData";

const principles = [
  {
    icon: Lightbulb,
    title: "Start with understanding",
    desc: "We begin with familiar situations and explain the idea behind each accounting or finance rule before introducing technical language.",
  },
  {
    icon: BookOpenCheck,
    title: "Practice with purpose",
    desc: "Examples, checklists, and practice materials help turn a new concept into a skill you can apply and review.",
  },
  {
    icon: Target,
    title: "Keep it practical",
    desc: "Lessons connect classroom theory to the records, decisions, and reports used by organizations every day.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">About us</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Making finance approachable for everyone</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">
          {siteInfo.name} was created to make accounting less intimidating. Whether you are preparing for professional exams, studying at university, or keeping a small business organized, our goal is to explain complex ideas in clear, repeatable steps.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Learning at a glance">
        {aboutStats.map((stat) => (
          <div key={stat.label} className="surface-card p-6 text-center">
            <p className="mb-1 text-3xl font-bold text-[var(--accent-dark)]">{stat.value}</p>
            <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="surface-alt p-6 sm:p-8">
        <h2 className="mb-3 text-2xl font-bold">Our teaching philosophy</h2>
        <p className="max-w-3xl leading-relaxed text-[var(--text-muted)]">
          Understanding why a rule exists is more useful than memorizing a table. We connect financial concepts to practical scenarios, then show how the underlying principles guide recording, reporting, review, and decision-making.
        </p>
      </section>

      <section aria-labelledby="principles-heading">
        <h2 id="principles-heading" className="mb-5 text-2xl font-bold">What guides every lesson</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="surface-card p-6">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link href="/accounting" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Explore accounting lessons <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Browse study resources <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
