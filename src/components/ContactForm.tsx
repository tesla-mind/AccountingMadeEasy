"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

const fieldClass = "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent dark:border-slate-700 dark:bg-black dark:text-white";

export default function ContactForm() {
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const nextErrors = {
      ...(name.length < 2 ? { name: "Please enter your full name." } : {}),
      ...(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { email: "Please enter a valid email address." } : {}),
      ...(message.length < 10 ? { message: "Please write a short message (at least 10 characters)." } : {}),
    };
    setErrors(nextErrors);
    setSubmitted(false);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      event.currentTarget.reset();
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-900 sm:p-8">
      <h2 className="mb-6 font-display text-2xl font-bold text-navy dark:text-white">Send Us a Message</h2>
      {submitted && <div role="status" className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-200"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" /><p><strong>Message sent!</strong> Thank you for reaching out. Our team will get back to you soon.</p></div>}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="mb-1 block text-xs font-bold text-navy dark:text-slate-200">Full Name</label>
          <input id="contact-name" name="name" type="text" placeholder="e.g., Amina Yusuf" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} onChange={() => setErrors((current) => ({ ...current, name: undefined }))} className={fieldClass} />
          {errors.name && <p id="contact-name-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1 block text-xs font-bold text-navy dark:text-slate-200">Email Address</label>
          <input id="contact-email" name="email" type="email" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} onChange={() => setErrors((current) => ({ ...current, email: undefined }))} className={fieldClass} />
          {errors.email && <p id="contact-email-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="contact-topic" className="mb-1 block text-xs font-bold text-navy dark:text-slate-200">Topic</label>
          <select id="contact-topic" name="topic" className={fieldClass}>
            <option>Accounting Help</option><option>Auditing Question</option><option>Taxation &amp; VAT</option><option>Resource Request</option><option>General Feedback</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1 block text-xs font-bold text-navy dark:text-slate-200">Message</label>
          <textarea id="contact-message" name="message" rows={4} placeholder="How can we help you today?" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} onChange={() => setErrors((current) => ({ ...current, message: undefined }))} className={fieldClass} />
          {errors.message && <p id="contact-message-error" className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>}
        </div>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy dark:bg-blue-600 dark:hover:bg-blue-500 sm:w-auto"><Send className="h-4 w-4" aria-hidden="true" /> Send Message</button>
      </form>
    </div>
  );
}
