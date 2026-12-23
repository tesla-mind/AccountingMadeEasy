import Link from "next/link";
import { ArrowRight, CirclePlay, ListOrdered } from "lucide-react";
import { videoPlaceholders } from "@/data/mockData";

const lessonFocus: Record<number, string> = {
  1: "See how assets, liabilities, and equity stay in balance as a business begins trading.",
  2: "Practice the debit and credit rules using everyday transactions and account types.",
  3: "Compare common evidence sources and consider what makes evidence relevant and reliable.",
  4: "Follow a control from its purpose through its operation and audit evaluation.",
  5: "Work through the building blocks of a basic income tax computation.",
  6: "Explore the main ideas behind identifying performance obligations and recognizing revenue.",
};

export default function VideosPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-3xl">
        <span className="badge-soft mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold">Tutorial videos</span>
        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Video tutorials library</h1>
        <p className="text-base leading-relaxed text-[var(--text-muted)]">Follow short, topic-based lessons to reinforce concepts in accounting, auditing, taxation, and financial reporting. Each lesson outline includes the key idea to focus on while you study.</p>
      </header>

      <section className="surface-alt flex items-start gap-4 p-5 sm:p-6">
        <ListOrdered size={23} className="mt-1 shrink-0 text-[var(--accent-dark)]" aria-hidden="true" />
        <div><h2 className="mb-1 font-bold">A useful way to study</h2><p className="text-sm leading-relaxed text-[var(--text-muted)]">Watch a lesson once for the big picture, replay it while making notes, then pause to solve an example yourself. Finish by explaining the concept in your own words.</p></div>
      </section>

      <section aria-labelledby="library-heading">
        <h2 id="library-heading" className="sr-only">Available video lesson topics</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {videoPlaceholders.map((video) => (
            <article key={video.id} className="surface-card overflow-hidden">
              <div className="flex aspect-video flex-col items-center justify-center border-b border-[var(--border-color)] bg-[var(--bg-surface-alt)] p-5 text-center">
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]"><CirclePlay size={25} aria-hidden="true" /></span>
                <span className="text-sm font-semibold">Lesson outline</span>
                <span className="mt-1 text-xs text-[var(--text-muted)]">Video embed can be connected when available</span>
              </div>
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="badge-soft rounded-full px-2.5 py-1 text-[11px] font-semibold">{video.category}</span>
                  <span className="text-xs text-[var(--text-muted)]">{video.duration}</span>
                </div>
                <h3 className="mb-2 font-bold">{video.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{lessonFocus[video.id]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--border-color)] pt-7">
        <h2 className="mb-2 text-xl font-bold">Keep learning between lessons</h2>
        <p className="mb-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">Pair a video topic with a written tutorial and practice resource to test what you have learned.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/accounting" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Read accounting tutorials <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link href="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-dark)] hover:underline">Open free resources <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
