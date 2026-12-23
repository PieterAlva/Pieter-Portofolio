"use client";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";

export function SkillMotion({ children }: { children: React.ReactNode }) {
  const { en } = usePreferences();
  const [paused, setPaused] = useState(false);
  return (
    <section className="wrap section" id="tech-stack" data-paused={paused}>
      <div className="skills-title">
        <h2>
          {en ? "Skills" : "Keahlian"}
          <span>.</span>
        </h2>
        <button
          type="button"
          aria-controls="technology-groups"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
          {paused
            ? en
              ? "Play animation"
              : "Putar animasi"
            : en
              ? "Pause animation"
              : "Jeda animasi"}
        </button>
      </div>
      {children}
    </section>
  );
}
