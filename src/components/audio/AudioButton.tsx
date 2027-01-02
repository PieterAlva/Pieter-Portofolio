"use client";
import { AudioLines, Mic, Music2 } from "lucide-react";
import { usePreferences } from "../PreferencesProvider";
import { setSession, useAudioSession } from "./session";
import s from "./Audio.module.css";

export function AudioButton({ compact = false }: { compact?: boolean }) {
  const { en } = usePreferences();
  const { view, wake, playing } = useAudioSession();
  const active = wake !== "off";
  const label =
    (en ? "Music & voice assistant" : "Musik & asisten suara") +
    (active ? " · Oke Pieter" : "");
  const Icon = active ? Mic : playing ? AudioLines : Music2;
  return (
    <button
      type="button"
      data-music-trigger=""
      aria-expanded={view === "full"}
      aria-controls={view === "full" ? "pap-audio" : undefined}
      className={s.trigger}
      data-compact={compact}
      data-active={active || playing}
      title={label}
      aria-label={label}
      onClick={() => setSession({ view: view === "full" ? "closed" : "full" })}
    >
      <Icon size={18} />
      <span>{active ? "Oke Pieter" : en ? "Music" : "Musik"}</span>
    </button>
  );
}
