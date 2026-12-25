"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Navbar } from "../Navbar";
import { Footer } from "../Footer";
import { usePreferences } from "../PreferencesProvider";
import type { AgentSettings } from "@/lib/ai/chat";
import { Logo } from "./Logo";
import s from "./Launcher.module.css";

const Panel = dynamic(() => import("./Chat"), { ssr: false });

export function SiteShell({
  children,
  settings,
}: {
  children: ReactNode;
  settings: AgentSettings;
}) {
  const path = usePathname();
  if (path === "/ai") return children;
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <Launcher key={path} settings={settings} />
    </>
  );
}

function Launcher({ settings }: { settings: AgentSettings }) {
  const { en } = usePreferences();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const label = open
    ? en
      ? "Minimize"
      : "Minimalkan"
    : en
      ? "Ask Pieter AI"
      : "Tanya Pieter AI";
  function close() {
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return (
    <>
      <button
        className={s.launcher}
        ref={button}
        aria-expanded={open}
        aria-controls={open ? "pieter-chat" : undefined}
        aria-label={label}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Logo size={54} />
        {!open && (
          <span className={s.tip} aria-hidden>
            {label}
          </span>
        )}
      </button>
      {open && <Panel settings={settings} minimize={close} />}
    </>
  );
}
