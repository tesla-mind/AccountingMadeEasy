"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import Switch from "@mui/material/Switch";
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

const STORAGE_KEY = "ams_color_mode";

function Brand() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-1.5 sm:gap-2" aria-label="Accounting Made Simple home">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-accent-soft)] text-[var(--accent-dark)] sm:h-9 sm:w-9">
        <BookOpen size={20} aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-[11px] font-bold tracking-tight sm:text-sm lg:text-base">{siteInfo.name}</span>
        <span className="hidden text-[11px] text-[var(--text-muted)] xl:block">{siteInfo.tagline}</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [mode, setMode] = useState("light");
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    const initialMode = savedMode === "dark" ? "dark" : "light";
    setMode(initialMode);
    document.body.setAttribute("data-mode", initialMode);
    document.documentElement.setAttribute("data-mode", initialMode);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;

    function closeOnEscape(event) {
      if (event.key === "Escape") setDrawerOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);

  function toggleMode() {
    const nextMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    document.body.setAttribute("data-mode", nextMode);
    document.documentElement.setAttribute("data-mode", nextMode);
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-[var(--bg-surface)]/95 backdrop-blur-md" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex h-16 items-center justify-between gap-2 sm:gap-3">
            <Brand />
            <nav className="hidden min-w-0 flex-1 items-center justify-between pl-2 text-[10px] font-medium md:flex lg:pl-4 lg:text-xs" aria-label="Primary navigation">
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
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <label
                htmlFor="color-mode-switch"
                className="mui-mode-toggle inline-flex cursor-pointer items-center gap-1 px-1.5 py-1 text-[10px] font-medium sm:gap-1.5 sm:px-2 sm:text-xs"
                title="Switch Light / Dark Mode"
              >
                {mode === "light" ? (
                  <LightModeIcon aria-hidden="true" sx={{ color: "var(--accent-dark)", fontSize: 18 }} />
                ) : (
                  <DarkModeIcon aria-hidden="true" sx={{ color: "var(--accent-dark)", fontSize: 18 }} />
                )}
                <Switch
                  id="color-mode-switch"
                  checked={mode === "dark"}
                  onChange={toggleMode}
                  inputProps={{ "aria-label": "Toggle light and dark mode" }}
                  size="small"
                  sx={{
                    width: 38,
                    height: 24,
                    padding: "3px",
                    "& .MuiSwitch-switchBase": {
                      padding: "3px",
                      "&.Mui-checked": {
                        transform: "translateX(14px)",
                        color: "var(--accent-text)",
                        "& + .MuiSwitch-track": {
                          backgroundColor: "var(--accent)",
                          opacity: 1,
                        },
                      },
                    },
                    "& .MuiSwitch-thumb": { width: 18, height: 18 },
                    "& .MuiSwitch-track": {
                      borderRadius: 12,
                      backgroundColor: "var(--border-color)",
                      opacity: 1,
                    },
                  }}
                />
                <span>{mode === "light" ? "Light" : "Dark"}</span>
              </label>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center justify-center rounded-lg border p-2 text-[var(--text-main)] md:hidden"
                style={{ borderColor: "var(--border-color)" }}
                aria-expanded={drawerOpen}
                aria-controls="mobile-drawer"
                aria-label="Open navigation menu"
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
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
          <Brand />
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg border p-2 text-[var(--text-main)]"
            style={{ borderColor: "var(--border-color)" }}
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
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[var(--bg-accent-soft)] ${pathname === href ? "text-[var(--accent-dark)]" : ""}`}
              onClick={() => setDrawerOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
