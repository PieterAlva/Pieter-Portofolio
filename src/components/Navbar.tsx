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
  ["certificates", "Sertifikat", "Certificates"],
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
          <svg viewBox="0 0 98 40" width="82" height="34" fill="currentColor" aria-hidden>
            <path d="M1 38 10 5H29C45 5 39 27 24 27H14L19 20H25C31 20 33 12 27 12H15L8 38Z" />
            <path fill="var(--accent)" fillRule="evenodd" d="M16 38 46 2H52L57 38H49L48 31H31L25 38ZM36 25H47L46 13Z" />
            <path d="M58 38 67 5H86C102 5 96 27 81 27H71L76 20H82C88 20 90 12 84 12H72L65 38Z" />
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
