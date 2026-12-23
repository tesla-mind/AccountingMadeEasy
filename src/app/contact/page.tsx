import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";

const contactDetails = [
  { icon: Mail, title: "Email Us", value: "hello@accountingmadesimple.edu" },
  { icon: Phone, title: "WhatsApp / Phone", value: "+234 (0) 800 123 4567" },
  { icon: Clock3, title: "Office Hours", value: "Monday – Friday, 9:00 AM – 5:00 PM (WAT)" },
  { icon: MapPin, title: "Location", value: "Abuja, Nigeria (Online Worldwide)" },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-blue-100 bg-ice py-12 dark:border-slate-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-accent dark:text-blue-400">Contact Us</span>
          <h1 className="font-display text-3xl font-extrabold text-navy dark:text-white sm:text-4xl">Have a Question? Say Hello!</h1>
          <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">Whether you’re stuck on a journal entry or want to suggest a new tutorial, we’d love to hear from you.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <section className="space-y-4 lg:col-span-5" aria-label="Contact information">
          {contactDetails.map(({ icon: Icon, title, value }) => <article key={title} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-900"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice text-primary dark:bg-blue-950/60 dark:text-blue-300"><Icon className="h-5 w-5" /></span><div><h2 className="font-display font-bold text-navy dark:text-white">{title}</h2><p className="text-sm text-slate-600 dark:text-slate-400">{value}</p></div></article>)}
          <p className="rounded-2xl border border-blue-100 bg-ice p-5 text-sm text-navy dark:border-blue-800/60 dark:bg-blue-950/40 dark:text-blue-100"><strong>Friendly Note:</strong> We reply to all student and small business messages within 1 business day.</p>
        </section>
        <div className="lg:col-span-7"><ContactForm /></div>
      </div>
    </>
  );
}
