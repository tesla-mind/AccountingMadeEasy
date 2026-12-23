import { faqItems } from "@/data/siteData";

const teachingSteps = [
  ["Start with a Story", "We begin with everyday scenes like buying flour, selling bread, or paying rent."],
  ["Explain the Word", "We translate terms like “Asset” or “Depreciation” into one short, friendly sentence."],
  ["Show the Numbers", "We walk through clean, small numbers so you can check the math in your head."],
  ["Practice Safely", "Try our live calculators, checklists, and cheat sheets with zero pressure."],
];

const educators = [
  { initials: "AO", name: "Adewale Okafor", role: "Lead Accounting Tutor", description: "Has spent 10 years turning intimidating ledger books into simple stories for university students and shop owners." },
  { initials: "ZB", name: "Zainab Bello", role: "Audit & Tax Specialist", description: "Loves breaking down VAT, tax deadlines, and internal controls so beginners feel confident instead of stressed." },
  { initials: "CE", name: "Chidi Eze", role: "IFRS & Finance Guide", description: "Turns 100-page global accounting standards into crisp one-page cheat sheets anyone can read on a phone." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16 text-white dark:border-b dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl space-y-4 px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-200">About Us</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Making Money Rules Easy for Everyone</h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">Accounting Made Simple was built because too many students and small business owners get scared away by big words. Our promise is simple: if a 12-year-old can’t understand the explanation, we rewrite it.</p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        <section>
          <div className="mx-auto mb-12 max-w-2xl text-center"><span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Our Method</span><h2 className="mt-2 font-display text-3xl font-extrabold text-navy dark:text-white">How We Teach in 4 Simple Steps</h2></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teachingSteps.map(([title, description], index) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900"><span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-ice font-display text-lg font-extrabold text-primary dark:bg-blue-950/60 dark:text-blue-300">{index + 1}</span><h3 className="font-display text-lg font-bold text-navy dark:text-white">{title}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description}</p></article>)}
          </div>
        </section>
        <section>
          <div className="mx-auto mb-12 max-w-2xl text-center"><span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Our Team</span><h2 className="mt-2 font-display text-3xl font-extrabold text-navy dark:text-white">Meet the Educators</h2></div>
          <div className="grid gap-6 md:grid-cols-3">
            {educators.map(({ initials, name, role, description }, index) => <article key={name} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm dark:border-slate-800 dark:bg-zinc-900"><span className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${index === 1 ? "from-primary to-sky-600" : "from-navy to-accent"} font-display text-xl font-bold text-white`}>{initials}</span><div><h3 className="font-display text-lg font-bold text-navy dark:text-white">{name}</h3><p className="text-xs font-semibold text-accent dark:text-blue-400">{role}</p></div><p className="text-sm text-slate-600 dark:text-slate-400">{description}</p></article>)}
          </div>
        </section>
        <section className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-navy dark:text-white">Beginner FAQ</h2>
          <div className="space-y-3">
            {faqItems.map(({ question, answer }, index) => <details key={question} open={index === 0} className="rounded-2xl border border-slate-200 bg-white open:pb-5 dark:border-slate-800 dark:bg-zinc-900"><summary className="cursor-pointer px-6 py-4 font-display font-bold text-navy dark:text-white">{question}</summary><p className="border-t border-slate-100 px-6 pt-3 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">{answer}</p></details>)}
          </div>
        </section>
      </div>
    </>
  );
}
