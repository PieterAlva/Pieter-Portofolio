"use client";
import { ArrowUp } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
export function Footer() {
  const { en } = usePreferences();
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Pieter Alva Pradana</span>
      <a href="#main">
        {en ? "Back to top" : "Kembali ke atas"} <ArrowUp size={17} />
      </a>
    </footer>
  );
}
