"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X, Sun, Moon } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
const links = [
  ["core-sys", "Beranda", "Home"],
  ["bio-data", "Tentang Saya", "About"],
  ["tech-stack", "Keahlian", "Skills"],
  ["project-archive", "Proyek", "Projects"],
  ["experience", "Pengalaman", "Experience"],
  ["education", "Pendidikan", "Education"],
  ["comms", "Kontak", "Contact"],
];
export function Navbar() {
  const { en, light, toggle } = usePreferences();
  const path = usePathname();
  const SectionLink = path === "/" ? "a" : Link;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("core-sys");
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = links
      .map(([id]) => document.getElementById(id))
      .filter((s) => s !== null);
    const update = () => {
      const bottom =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 3;
      setActive(
        bottom
          ? "comms"
          : (sections
              .filter(
                (s) => s.getBoundingClientRect().top <= innerHeight * 0.32,
              )
              .at(-1)?.id ?? "core-sys"),
      );
    };
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    if (path === "/") {
      update();
      window.addEventListener("scroll", update, { passive: true });
    }
    if (open) window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, [path, open]);
  const current =
    path === "/"
      ? active
      : path.startsWith("/projects/")
        ? "project-archive"
        : "";
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a href="#main" className="skip">
        {en ? "Skip to content" : "Langsung ke konten"}
      </a>
      <div className="wrap bar">
        <SectionLink
          className="monogram"
          aria-label="Pieter Alva Pradana"
          href="/#core-sys"
          onClick={() => setOpen(false)}
        >
          <svg
            viewBox="0 0 56 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M4 36 14 5h11c14 0 9 18-3 18h-8" />
            <path d="M22 36 42 5l7 31m-20-8h18" stroke="var(--accent)" />
          </svg>
        </SectionLink>
        <nav
          id="menu"
          className={open ? "open" : ""}
          aria-label={en ? "Main" : "Utama"}
        >
          {links.map(([id, label, english]) => (
            <SectionLink
              key={id}
              href={"/#" + id}
              aria-current={current === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {en ? english : label}
            </SectionLink>
          ))}
        </nav>
        <div className="actions">
          <button
            onClick={() => toggle("lang")}
            aria-label={en ? "ID / EN · Bahasa Indonesia" : "ID / EN · English"}
          >
            <span className={!en ? "selected" : ""}>ID</span> /{" "}
            <span className={en ? "selected" : ""}>EN</span>
          </button>
          <button
            aria-label={
              en
                ? light
                  ? "Dark theme"
                  : "Light theme"
                : light
                  ? "Tema gelap"
                  : "Tema terang"
            }
            onClick={() => toggle("theme")}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <button
            ref={button}
            className="hamburger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
