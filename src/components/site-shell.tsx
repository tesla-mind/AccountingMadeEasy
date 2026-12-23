"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { siteInfo } from "@/data/mockData";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/accounting", label: "Accounting" },
  { href: "/auditing", label: "Auditing" },
  { href: "/taxation", label: "Taxation" },
  { href: "/videos", label: "Tutorial Videos" },
  { href: "/resources", label: "Free Resources" },
  { href: "/contact", label: "Contact Us" },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Accounting Made Simple home">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ backgroundColor: "var(--bg-accent-soft)", color: "var(--accent-dark)" }}>
        <BookOpen size={20} aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-sm font-bold tracking-tight sm:text-base">{siteInfo.name}</span>
        {!compact && <span className="hidden text-[11px] text-[var(--text-muted)] xl:block">{siteInfo.tagline}</span>}
      </span>
    </Link>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDrawerOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);

  return (
    <>
      <div className="w-full border-b bg-[var(--bg-surface-alt)]" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-2">
          <ThemeToggle />
        </div>
      </div>

      <header className="sticky top-0 z-40 w-full border-b bg-[var(--bg-surface)]/95 backdrop-blur-md" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex h-16 items-center justify-between gap-3">
            <Brand />
            <nav className="hidden flex-1 items-center justify-between pl-2 text-[11px] font-medium lg:pl-5 lg:text-xs md:flex" aria-label="Primary navigation">
              {navigation.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`nav-link whitespace-nowrap py-1 ${pathname === href ? "active" : ""}`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center justify-center rounded-lg border p-2 md:hidden"
              style={{ borderColor: "var(--border-color)", color: "var(--text-main)" }}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label="Open navigation menu"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-backdrop fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] md:hidden ${drawerOpen ? "open" : ""}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={`mobile-drawer fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col border-r shadow-2xl md:hidden ${drawerOpen ? "open" : ""}`}
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-color)" }}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b px-4" style={{ borderColor: "var(--border-color)" }}>
          <Brand compact />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg border p-2"
            style={{ borderColor: "var(--border-color)", color: "var(--text-main)" }}
            aria-label="Close navigation menu"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Mobile primary navigation">
          {navigation.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[var(--bg-accent-soft)]"
              onClick={() => setDrawerOpen(false)}
            >
              {label === "Accounting" ? "Accounting Tutorials" : label === "Auditing" ? "Auditing Tutorials" : label === "Free Resources" ? "Free Learning Resources" : label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 py-8 sm:py-12">{children}</main>

      <footer className="mt-12 w-full border-t bg-[var(--bg-surface-alt)]" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-8 py-10 md:grid-cols-3">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--bg-accent-soft)", color: "var(--accent-dark)" }}>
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
