import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, Lightbulb, MessageCircle } from "lucide-react";

const reasons = [
  { icon: CircleHelp, title: "Ask about a concept", desc: "Name the topic and the step that is unclear, such as a journal entry, audit procedure, or tax term." },
  { icon: Lightbulb, title: "Suggest a lesson", desc: "Tell us which subject and practical example would make a useful addition to the tutorial library." },
  { icon: BookOpen, title: "Share a resource idea", desc: "Suggest a checklist, worked example, or revision aid that would help learners practice." },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Contact us</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Questions, feedback, and lesson ideas</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">We want these lessons to be clear and useful. Use the guidance on this page to find a topic, frame a question, or identify the kind of resource that would help you next.</p>
      </header>

      <section className="grid grid-cols-1 gap-5 md:grid-cols-3" aria-labelledby="contact-reasons-heading">
        <h2 id="contact-reasons-heading" className="sr-only">Ways to get help and share feedback</h2>
        {reasons.map(({ icon: Icon, title, desc }) => (
          <article key={title} className="surface-card p-6">
            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]"><Icon size={20} aria-hidden="true" /></span>
            <h3 className="mb-2 font-bold">{title}</h3>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">{desc}</p>
          </article>
        ))}
      </section>

      <section className="surface-alt grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-2">
        <div>
          <div className="mb-3 flex items-center gap-2"><MessageCircle size={20} className="text-[var(--accent-dark)]" aria-hidden="true" /><h2 className="text-xl font-bold">Make a question easy to answer</h2></div>
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">For a useful reply, include the subject, the example or rule you are working with, what you have tried, and the exact point where you got stuck. Avoid sharing private financial records or personal tax information.</p>
          <ul className="list-inside list-disc space-y-2 text-sm text-[var(--text-muted)]">
            <li>Which topic or lesson is this about?</li>
            <li>What result did you expect, and what happened instead?</li>
            <li>Is there a general example we could use to explain it?</li>
          </ul>
        </div>
        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5">
          <h2 className="mb-2 text-lg font-bold">Find an answer while you study</h2>
          <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)]">A direct support email or message destination has not been configured for this project, so we have not added a non-working submission form. You can continue with the available tutorials and learning materials below.</p>
          <div className="space-y-3">
            <Link href="/accounting" className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-color)] px-4 py-3 text-sm font-semibold hover:bg-[var(--bg-accent-soft)]">Accounting tutorials <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/auditing" className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-color)] px-4 py-3 text-sm font-semibold hover:bg-[var(--bg-accent-soft)]">Auditing tutorials <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/resources" className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-color)] px-4 py-3 text-sm font-semibold hover:bg-[var(--bg-accent-soft)]">Free learning resources <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
