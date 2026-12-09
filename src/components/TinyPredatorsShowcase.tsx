"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Gamepad2, Sparkles, Layers, ArrowRight, Fish } from "lucide-react";
import { usePreferences } from "@/components/PreferencesProvider";

export function TinyPredatorsShowcase() {
  const { lang } = usePreferences();

  return (
    <section
      id="tiny-predators-showcase"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              {lang === "id" ? "Sorotan Game Unity 2D" : "Featured 2D Game"}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Tiny Predators —{" "}
              {lang === "id" ? "Petualangan Bawah Laut" : "Underwater Survival"}
            </h2>
          </div>
          <Link
            href="/projects/tiny-predators"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--text-primary)]"
          >
            {lang === "id" ? "Lihat Detail Game" : "View Game Details"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* High-contrast colorful underwater showcase container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-sky-700 via-cyan-800 to-indigo-950 p-6 shadow-[0_24px_60px_-15px_rgba(14,165,233,0.35)] sm:p-8 lg:p-10"
        >
          {/* Clean Unity 2D Ocean Viewport */}
          <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-b from-sky-400 via-sky-600 to-cyan-950 p-5 shadow-lg sm:p-8">
            {/* Top Game HUD */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
              <div className="flex items-center gap-2 rounded-lg bg-slate-950/70 px-3 py-1.5 text-white backdrop-blur-sm">
                <Gamepad2 className="h-4 w-4 text-amber-300" />
                <span>Tiny Predators · Coral Reef Arena</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-amber-400 px-3 py-1.5 font-bold text-slate-950">
                  Level 03
                </span>
                <span className="rounded-lg bg-slate-950/70 px-3 py-1.5 text-cyan-200">
                  Skor: 1.450
                </span>
              </div>
            </div>

            {/* Clean Vector Underwater Scene */}
            <div className="my-6 flex items-center justify-center">
              <svg
                viewBox="0 0 720 220"
                className="h-auto w-full max-w-2xl"
                aria-label="Tiny Predators 2D gameplay scene"
              >
                {/* Sunbeams */}
                <polygon points="120,0 210,0 260,220 70,220" fill="#E0F2FE" fillOpacity="0.14" />
                <polygon points="400,0 500,0 560,220 350,220" fill="#E0F2FE" fillOpacity="0.12" />

                {/* Reef Floor */}
                <path
                  d="M0 185 Q180 155 360 185 T720 175 L720 220 L0 220 Z"
                  fill="#082F49"
                  fillOpacity="0.65"
                />
                <path d="M70 205 C62 170 78 150 86 175 C94 152 108 165 102 205 Z" fill="#FB7185" />
                <path d="M610 205 C602 170 618 150 626 175 C634 152 648 165 642 205 Z" fill="#34D399" />

                {/* Hero Fish */}
                <g transform="translate(185 110)">
                  <path d="M-48 0 L-78 -24 L-78 24 Z" fill="#FDBA74" />
                  <ellipse cx="0" cy="0" rx="52" ry="34" fill="#F97316" />
                  <path d="M-12 -32 C-4 -10 -4 10 -12 32" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="24" cy="-8" r="9" fill="#FFFFFF" />
                  <circle cx="27" cy="-8" r="4.5" fill="#0F172A" />
                </g>

                {/* Small Target Fish */}
                <g transform="translate(360 85)">
                  <path d="M-14 0 L-25 -9 L-25 9 Z" fill="#FEF08A" />
                  <ellipse cx="0" cy="0" rx="16" ry="9" fill="#FACC15" />
                </g>
                <g transform="translate(395 125)">
                  <path d="M-12 0 L-22 -8 L-22 8 Z" fill="#86EFAC" />
                  <ellipse cx="0" cy="0" rx="14" ry="8" fill="#4ADE80" />
                </g>

                {/* Apex Predator */}
                <g transform="translate(545 105)">
                  <path d="M58 0 L92 -28 L92 28 Z" fill="#C084FC" />
                  <ellipse cx="0" cy="0" rx="64" ry="42" fill="#9333EA" />
                  <circle cx="-28" cy="-10" r="11" fill="#FEF08A" />
                  <circle cx="-31" cy="-10" r="5" fill="#0F172A" />
                </g>

                {/* Bubbles */}
                <circle cx="260" cy="65" r="6" fill="#E0F2FE" fillOpacity="0.45" />
                <circle cx="278" cy="45" r="4" fill="#E0F2FE" fillOpacity="0.45" />
                <circle cx="465" cy="60" r="5" fill="#E0F2FE" fillOpacity="0.45" />
              </svg>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1 text-xs font-bold text-white shadow">
                <Fish className="h-3.5 w-3.5" />
                2D Arcade Survival
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-950/85 px-3.5 py-1 text-xs font-semibold text-cyan-200 backdrop-blur-sm">
                <Gamepad2 className="h-3.5 w-3.5" />
                Built with Unity &amp; C#
              </span>
            </div>
          </div>

          {/* Gameplay + Development Process + Unity Tech */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-6 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span>{lang === "id" ? "Cara Bermain" : "Gameplay"}</span>
              </div>
              <h3 className="font-sans text-xl font-bold text-white">
                {lang === "id"
                  ? "Makan Ikan Kecil. Hindari Predator. Kuasai Terumbu Karang."
                  : "Eat Small. Dodge Big. Rule the Reef."}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                {lang === "id"
                  ? "Anda memulai sebagai ikan karang kecil di ekosistem laut yang dinamis. Buru ikan-ikan kecil untuk meraih XP dan naik tingkat ukuran, serta gunakan dash cepat untuk menghindar dari predator besar hingga menjadi penguasa lautan."
                  : "You start as a tiny reef fish in a bustling coral ecosystem. Hunt smaller minnows to gain XP and grow through size tiers, triggering dash bursts to escape lurking apex predators until you become the largest fish in the ocean."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-6 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Layers className="h-4 w-4" />
                <span>
                  {lang === "id"
                    ? "Proses Pembuatan & Unity"
                    : "How It Was Built"}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-sky-100/85">
                {lang === "id" ? (
                  <>
                    Dikembangkan menggunakan{" "}
                    <strong className="text-white">Unity 2D</strong> dan{" "}
                    <strong className="text-white">C#</strong>, dilengkapi fisika
                    berenang Rigidbody 2D, spawner gelombang musuh, ScriptableObject
                    untuk profil ikan, animasi sprite, serta HUD skor real-time.
                  </>
                ) : (
                  <>
                    Crafted in <strong className="text-white">Unity 2D</strong>{" "}
                    with <strong className="text-white">C#</strong>, featuring
                    custom 2D Rigidbody swimming physics, wave-based enemy
                    spawners, ScriptableObject fish stats, sprite animations, and
                    reactive HUD telemetry.
                  </>
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Unity 2D",
                  "C# Scripting",
                  "2D Colliders & Physics",
                  "Predator AI States",
                  "Particle Bubbles",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-cyan-300/30 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] text-cyan-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
