"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, Menu, Moon, Sun, X } from "lucide-react";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/accounting", label: "Accounting Tutorials" },
  { href: "/auditing", label: "Auditing Tutorials" },
  { href: "/taxation", label: "Taxation" },
  { href: "/resources", label: "Free Learning Resources" },
  { href: "/contact", label: "Contact Us" },
];

const storageKey = "ams-theme";

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedMode = window.localStorage.getItem(storageKey);
    const isDark = savedMode === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    setDark(isDark);
    setReady(true);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function toggleTheme() {
    const nextDark = !dark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem(storageKey, nextDark ? "dark" : "light");
    setDark(nextDark);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur transition-colors duration-200 dark:border-slate-800 dark:bg-black/90">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Accounting Made Simple home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-accent text-white shadow-sm">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap font-display text-base font-extrabold tracking-tight text-navy dark:text-white lg:text-lg">
              Accounting <span className="text-accent dark:text-blue-400">Made Simple</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 items-center justify-end gap-0.5 md:flex lg:gap-1">
            {navigation.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[10px] font-semibold transition-colors lg:px-2 lg:text-xs ${
                    active
                      ? "bg-ice text-primary dark:bg-blue-950/60 dark:text-blue-300"
                      : "text-slate-600 hover:bg-slate-100 hover:text-primary dark:text-slate-300 dark:hover:bg-zinc-800 dark:hover:text-blue-300"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={ready ? `Switch to ${dark ? "light" : "dark"} mode` : "Toggle light and dark mode"}
              title="Toggle Light / Dark Mode"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-navy transition-colors hover:bg-ice dark:border-slate-700 dark:bg-zinc-900 dark:text-amber-300 dark:hover:bg-zinc-800"
            >
              {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-navy transition-colors hover:bg-ice dark:border-slate-700 dark:text-slate-100 dark:hover:bg-zinc-800 md:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="border-t border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-black md:hidden">
          <div className="space-y-1 px-4 py-3">
            {navigation.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${active ? "bg-ice text-primary dark:bg-blue-950/60 dark:text-blue-300" : "text-slate-700 dark:text-slate-300"}`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
