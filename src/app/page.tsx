import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Calculator, Globe, Receipt, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { coreSubjects, homeHighlights, siteInfo } from "@/data/mockData";

const subjectIcons: Record<string, LucideIcon> = {
  calculator: Calculator,
  "shield-check": ShieldCheck,
  receipt: Receipt,
  globe: Globe,
  "trending-up": TrendingUp,
};

export default function HomePage() {
  return (
    <div className="space-y-14">
      <section className="surface-alt overflow-hidden p-6 sm:p-10 lg:p-14">
        <div className="max-w-3xl">
          <span className="badge-soft mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold">
            <Sparkles size={14} aria-hidden="true" /> Free, simple & practical learning
          </span>
          <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Master accounting without the jargon</h1>
          <p className="mb-7 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">{siteInfo.description}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/accounting" className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-text)] transition hover:bg-[var(--accent-hover)]">
              Start learning <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/videos" className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-dark)] transition hover:bg-[var(--bg-accent-soft)]">
              Explore tutorial videos
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="subjects-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-semibold text-[var(--accent-dark)]">Build a strong foundation</p>
            <h2 id="subjects-heading" className="text-2xl font-bold">Core subjects covered</h2>
          </div>
          <Link href="/resources" className="text-sm font-semibold text-[var(--accent-dark)] hover:underline">Browse free resources <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {coreSubjects.map((subject) => {
            const Icon = subjectIcons[subject.icon];
            return (
              <Link key={subject.title} href={subject.href} className="surface-card group flex min-h-44 flex-col p-5 transition hover:-translate-y-1">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mb-1 font-bold">{subject.title}</h3>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{subject.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3" aria-label="What makes learning simple">
        {homeHighlights.map((item, index) => (
          <article key={item.title} className="surface-card p-6">
            <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-sm font-bold text-[var(--accent-dark)]">0{index + 1}</span>
            <h2 className="mb-2 text-lg font-bold">{item.title}</h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.desc}</p>
          </article>
        ))}
      </section>

      <section className="surface-alt flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="mb-2 text-xl font-bold">Learn one concept at a time</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">Start with the accounting equation, strengthen your understanding of controls and evidence, then explore tax and reporting standards with practical study aids.</p>
        </div>
        <Link href="/about" className="shrink-0 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Our learning approach <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}
