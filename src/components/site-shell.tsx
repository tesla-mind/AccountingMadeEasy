import Link from "next/link";
import { BookOpen } from "lucide-react";
import { siteInfo } from "@/data/mockData";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 py-8 sm:py-12">{children}</main>

      <footer className="mt-12 w-full border-t bg-[var(--bg-surface-alt)]" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-8 py-10 md:grid-cols-3">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-accent-soft)] text-[var(--accent-dark)]">
                  <BookOpen size={16} aria-hidden="true" />
                </span>
                <span className="text-base font-bold">{siteInfo.name}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{siteInfo.description}</p>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold">Quick Links</h2>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                <li><Link className="hover:underline" href="/accounting">Accounting Tutorials</Link></li>
                <li><Link className="hover:underline" href="/auditing">Auditing Tutorials</Link></li>
                <li><Link className="hover:underline" href="/taxation">Taxation</Link></li>
                <li><Link className="hover:underline" href="/videos">Tutorial Videos</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold">Explore More</h2>
              <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                <li><Link className="hover:underline" href="/about">About Us</Link></li>
                <li><Link className="hover:underline" href="/resources">Free Learning Resources</Link></li>
                <li><Link className="hover:underline" href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t py-4 text-center text-xs text-[var(--text-muted)]" style={{ borderColor: "var(--border-color)" }}>
            &copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
