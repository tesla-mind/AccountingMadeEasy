import TaxCalculator from "@/components/TaxCalculator";

const taxes = [
  { tag: "Personal", title: "Personal Income Tax (PIT)", description: "Tax paid by individuals from salaries or side-business income—usually deducted monthly by your employer (PAYE)." },
  { tag: "Business", title: "Company Income Tax (CIT)", description: "Tax paid by registered companies on their profit (sales minus allowed expenses), not on their total sales." },
  { tag: "Consumption", title: "VAT / Sales Tax", description: "A small percentage (e.g., 7.5%) added when you buy taxable goods or services. The seller collects it and remits it to the government." },
  { tag: "Advance Tax", title: "Withholding Tax (WHT)", description: "An advance slice of tax held back when a company pays a contractor or landlord, which counts as a credit later." },
];

export default function TaxationPage() {
  return (
    <>
      <section className="border-b border-blue-100 bg-ice py-12 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-5xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Taxation</span>
          <h1 className="font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">Taxes Explained Without the Headache</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">Learn the 4 main types of tax and test real numbers with our live Tax / VAT Estimator.</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <section className="grid gap-6 sm:grid-cols-2" aria-label="Tax types">
          {taxes.map(({ tag, title, description }) => <article key={title} className="space-y-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900"><span className="rounded-full bg-ice px-2.5 py-1 text-xs font-bold text-primary dark:bg-blue-950/60 dark:text-blue-300">{tag}</span><h2 className="font-display text-lg font-bold text-navy dark:text-white">{title}</h2><p className="text-sm text-slate-600 dark:text-slate-400">{description}</p></article>)}
        </section>
        <TaxCalculator />
      </div>
    </>
  );
}
