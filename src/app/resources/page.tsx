import Link from "next/link";
import { ArrowRight, BookMarked, FileText } from "lucide-react";
import { resourcesData } from "@/data/mockData";

const resourceRoutes: Record<string, string> = {
  Accounting: "/accounting",
  Auditing: "/auditing",
  Taxation: "/taxation",
  IFRS: "/videos",
  "Financial Management": "/accounting",
};

export default function ResourcesPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Free learning resources</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Study guides, checklists, and practice packs</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">Explore practical study aids across accounting, auditing, taxation, IFRS, and financial management. Use a guide to review a topic, then work through examples to check your understanding.</p>
      </header>

      <section className="surface-alt grid grid-cols-1 gap-4 p-5 sm:grid-cols-3 sm:p-6" aria-label="Resource study tips">
        <div><BookMarked size={20} className="mb-2 text-[var(--accent-dark)]" aria-hidden="true" /><h2 className="mb-1 text-sm font-bold">Choose a topic</h2><p className="text-xs leading-relaxed text-[var(--text-muted)]">Start with the subject you are learning now.</p></div>
        <div><FileText size={20} className="mb-2 text-[var(--accent-dark)]" aria-hidden="true" /><h2 className="mb-1 text-sm font-bold">Review actively</h2><p className="text-xs leading-relaxed text-[var(--text-muted)]">Use prompts and checklists to recall ideas without notes.</p></div>
        <div><ArrowRight size={20} className="mb-2 text-[var(--accent-dark)]" aria-hidden="true" /><h2 className="mb-1 text-sm font-bold">Apply the idea</h2><p className="text-xs leading-relaxed text-[var(--text-muted)]">Follow up with a tutorial or a worked example.</p></div>
      </section>

      <section aria-labelledby="resource-list-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 id="resource-list-heading" className="text-2xl font-bold">Resource library</h2>
          <p className="text-sm text-[var(--text-muted)]">{resourcesData.length} study aids</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resourcesData.map((resource) => (
            <article key={resource.id} className="surface-card flex flex-col p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="badge-soft rounded-full px-2.5 py-1 text-[11px] font-semibold">{resource.category}</span>
                <span className="rounded-md border border-[var(--border-color)] px-2 py-1 text-[11px] font-medium text-[var(--text-muted)]">{resource.format}</span>
              </div>
              <h3 className="mb-2 text-lg font-bold">{resource.title}</h3>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">{resource.desc}</p>
              <Link href={resourceRoutes[resource.category] ?? "/"} className="inline-flex items-center gap-2 border-t border-[var(--border-color)] pt-4 text-sm font-semibold text-[var(--accent-dark)] hover:underline">
                Explore {resource.category} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <p className="rounded-lg border border-[var(--border-color)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">These resource entries describe the study materials available in this learning library. Download links can be added when the corresponding files are published.</p>
    </div>
  );
}
