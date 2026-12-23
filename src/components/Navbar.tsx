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
          className="brand"
          aria-label="Pieter Alva Pradana"
          href="/#core-sys"
          onClick={() => setOpen(false)}
        >
          <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden>
            <path fill="#c76806" d="M14 23 15 41 26 30 44 4Z" />
            <path fill="#ffb023" d="M2 18 46 3 14 25Z" />
            <path fill="#ffda82" d="M15 41 20 28 46 3 14 25Z" />
            <path fill="currentColor" d="M20 28 46 3 33 45Z" />
          </svg>
          <span>Pieter<b>.</b></span>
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
