"use client";
import { ArrowUp } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
import { publicName } from "@/data/identity";
import { profile } from "@/data/portfolio";
export function Footer() {
  const { en } = usePreferences();
  return (
    <footer className="wrap">
      <a
        href={profile.url}
        aria-label={`${en ? "Official portfolio" : "Portofolio resmi"} ${publicName}`}
      >
        © {new Date().getFullYear()} {publicName}
      </a>
      <a href="#main">
        {en ? "Back to top" : "Kembali ke atas"} <ArrowUp size={17} />
      </a>
    </footer>
  );
}
