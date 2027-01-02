"use client";
import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { usePreferences } from "./PreferencesProvider";
import { publicName } from "@/data/identity";
import { profile } from "@/data/portfolio";
const subscribe = () => () => {};
export function Footer({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  const { en } = usePreferences();
  return (
    <footer className="wrap">
      <a
        href={profile.url}
        title={en ? "Official portfolio" : "Portofolio resmi"}
      >
        © {year} {publicName}
      </a>
      <a href="#main">
        {en ? "Back to top" : "Kembali ke atas"} <ArrowUp size={17} />
      </a>
    </footer>
  );
}
