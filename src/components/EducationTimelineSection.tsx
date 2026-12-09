"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Briefcase, Award, MapPin } from "lucide-react";
import { TIMELINE_ENTRIES, type TimelineEntry } from "@/data/portfolio";
import { usePreferences } from "@/components/PreferencesProvider";

type TrackFilter =
  | "ALL"
  | "EDUCATION_LOG"
  | "CAREER_JOURNEY"
  | "ACHIEVEMENT_DATABASE";

const TRACKS: { id: TrackFilter; en: string; idLabel: string }[] = [
  { id: "ALL", en: "All", idLabel: "Semua" },
  { id: "EDUCATION_LOG", en: "Education", idLabel: "Pendidikan" },
  { id: "CAREER_JOURNEY", en: "Experience", idLabel: "Pengalaman" },
  {
    id: "ACHIEVEMENT_DATABASE",
    en: "Organizations & Certs",
    idLabel: "Organisasi & Sertifikat",
  },
];

function getTrackLabel(track: TimelineEntry["track"], lang: "en" | "id") {
  if (track === "EDUCATION_LOG") return lang === "id" ? "Pendidikan" : "Education";
  if (track === "CAREER_JOURNEY") return lang === "id" ? "Pengalaman" : "Experience";
  return lang === "id" ? "Organisasi & Sertifikat" : "Organizations & Certs";
}

function getTrackIcon(track: TimelineEntry["track"]) {
  if (track === "EDUCATION_LOG") return GraduationCap;
  if (track === "CAREER_JOURNEY") return Briefcase;
  return Award;
}

export function EducationTimelineSection() {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("ALL");
  const { lang } = usePreferences();

  const visibleEntries =
    activeTrack === "ALL"
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.track === activeTrack);

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              {lang === "id" ? "Riwayat & Pencapaian" : "Background"}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {lang === "id"
                ? "Pendidikan & Pengalaman"
                : "Education & Experience"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setActiveTrack(track.id)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTrack === track.id
                    ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {lang === "id" ? track.idLabel : track.en}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-gradient-to-b before:from-[var(--accent-cyan)] before:via-[var(--accent-blue)]/50 before:to-transparent sm:before:left-6">
          {visibleEntries.map((entry, idx) => {
            const Icon = getTrackIcon(entry.track);
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative pl-11 sm:pl-16"
              >
                {/* Timeline Node */}
                <span className="absolute top-5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-cyan)]/60 bg-[var(--bg-deep)] text-[var(--accent-cyan)] shadow-[0_0_16px_rgba(66,217,232,0.25)] sm:left-2">
                  <Icon className="h-4 w-4" />
                </span>

                <div className="terminal-panel terminal-panel-hover rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-[var(--accent-blue)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-cyan)]">
                        {getTrackLabel(entry.track, lang)}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {entry.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-sans text-xl font-bold text-[var(--text-primary)]">
                    {entry.title[lang]}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--accent-blue)]">
                    <span className="font-medium">{entry.organization}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3.5 w-3.5" />
                      {entry.location}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {entry.summary[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
