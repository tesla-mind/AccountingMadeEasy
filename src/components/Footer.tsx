import Link from "next/link";
import { Calculator } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/accounting", label: "Accounting Tutorials" },
  { href: "/auditing", label: "Auditing Tutorials" },
];

const moreLinks = [
  { href: "/taxation", label: "Taxation" },
  { href: "/resources", label: "Free Learning Resources" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-transparent bg-[#0F2A4A] text-blue-100 dark:border-slate-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-extrabold text-white">Accounting Made Simple</span>
            </div>
            <p className="text-sm leading-relaxed text-blue-200/90">Free, plain-English education for accounting, auditing, taxation, IFRS, and financial management.</p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => <li key={link.href}><Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">More Pages</h2>
            <ul className="space-y-2 text-sm">
              {moreLinks.map((link) => <li key={link.href}><Link className="transition-colors hover:text-white" href={link.href}>{link.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-white">Topics</h2>
            <ul className="space-y-2 text-sm text-blue-200/90">
              <li>Double-Entry &amp; Balance Sheet</li>
              <li>Auditing &amp; Internal Controls</li>
              <li>VAT, PIT &amp; Company Tax</li>
              <li>IFRS &amp; Financial Management</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-blue-200/80 sm:flex-row">
          <span>© 2026 Accounting Made Simple. All rights reserved.</span>
          <span>Made for learners, students &amp; small business owners.</span>
        </div>
      </div>
    </footer>
  );
}
