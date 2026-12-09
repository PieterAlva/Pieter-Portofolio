"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, Languages } from "lucide-react";
import { usePreferences } from "@/components/PreferencesProvider";

const NAV_LINKS = [
  { id: "core-sys", en: "Home", idLabel: "Beranda", href: "/#core-sys" },
  {
    id: "project-archive",
    en: "Projects",
    idLabel: "Proyek",
    href: "/#project-archive",
  },
  { id: "tech-stack", en: "Skills", idLabel: "Keahlian", href: "/#tech-stack" },
  { id: "bio-data", en: "About", idLabel: "Tentang", href: "/#bio-data" },
  {
    id: "education",
    en: "Journey",
    idLabel: "Perjalanan",
    href: "/#education",
  },
  { id: "comms", en: "Contact", idLabel: "Kontak", href: "/#comms" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState("core-sys");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, lang, toggleTheme, toggleLang } = usePreferences();

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] backdrop-blur-md"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#core-sys"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-bold text-[var(--accent-cyan)] transition group-hover:border-[var(--accent-cyan)]">
            PA
          </span>
          <span>Pieter Alva</span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[var(--bg-surface)] text-[var(--accent-cyan)] border border-[var(--border-glow)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent"
                }`}
              >
                {lang === "id" ? item.idLabel : item.en}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch language"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)]"
          >
            <Languages className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-blue-600" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    isActive
                      ? "border-[var(--border-glow)] bg-[var(--bg-surface)] text-[var(--accent-cyan)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {lang === "id" ? item.idLabel : item.en}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
