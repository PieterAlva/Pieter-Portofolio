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
import { Notice } from "../audio/Notice";
import { setSession, silence } from "../audio/session";

const Panel = dynamic(() => import("./Chat"), { ssr: false });
const Player = dynamic(() => import("../audio/Player"), { ssr: false });

export function SiteShell({
  children,
  settings,
  buildYear,
}: {
  children: ReactNode;
  settings: AgentSettings;
  buildYear: number;
}) {
  const path = usePathname();
  return (
    <>
      <Player settings={settings} />
      <Notice />
      {path === "/ai" ? (
        children
      ) : (
        <>
          <Navbar />
          {children}
          <Footer buildYear={buildYear} />
          <Launcher key={path} settings={settings} />
        </>
      )}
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
    silence();
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    function show() {
      setOpen(true);
    }
    window.addEventListener("pap:ask", show);
    return () => window.removeEventListener("pap:ask", show);
  }, []);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented) close();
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
        onClick={() => {
          setSession({ view: "closed" });
          if (open) close();
          else setOpen(true);
        }}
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
