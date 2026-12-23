import ResourceLibrary from "@/components/ResourceLibrary";

export default function ResourcesPage() {
  return (
    <>
      <section className="border-b border-blue-100 bg-ice py-12 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Free Library</span>
          <h1 className="font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">Free Learning Resources</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">Search and preview our beginner-friendly cheat sheets, templates, guides, and checklists.</p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
        <ResourceLibrary />
      </div>
    </>
  );
}
