"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Terminal } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState("core-sys");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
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
    <header className="sticky top-0 z-40 border-b border-[#438BFF]/20 bg-[#080D18]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/#core-sys"
          className="group flex items-center gap-2.5 font-mono text-xs sm:text-sm tracking-wider text-[#F5F7FA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#438BFF]/40 bg-[#101827] text-[#42D9E8] transition group-hover:border-[#42D9E8]">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-semibold">
            PIETER <span className="text-[#438BFF]">{"//"}</span>{" "}
            <span className="text-[#42D9E8]">ARCHITECT</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative rounded-md px-3 py-1.5 font-mono text-xs tracking-wider transition ${
                  isActive
                    ? "bg-[#101827] text-[#42D9E8] border border-[#42D9E8]/40"
                    : "text-[#94A3B8] hover:text-[#F5F7FA] border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 font-mono text-[11px] text-[#94A3B8] lg:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>SYS_ONLINE</span>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#438BFF]/30 bg-[#101827] text-[#F5F7FA] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#438BFF]/20 bg-[#080D18]/95 px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md border px-3 py-2 font-mono text-xs tracking-wider transition ${
                    isActive
                      ? "border-[#42D9E8]/50 bg-[#101827] text-[#42D9E8]"
                      : "border-[#438BFF]/20 bg-[#101827]/50 text-[#94A3B8] hover:text-[#F5F7FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
