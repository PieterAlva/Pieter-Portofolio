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
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-cyan)]">
              SPECIAL_GAME_SHOWCASE {"//"} UNITY_2D_FEATURE
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              TINY PREDATORS — {lang === "id" ? "DUNIA BAWAH LAUT" : "UNDERWATER WORLD"}
            </h2>
          </div>
          <Link
            href="/projects/tiny-predators"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-cyan)] transition hover:text-[var(--text-primary)]"
          >
            {lang === "id" ? "BUKA DETAIL GAME" : "OPEN FULL GAME DOSSIER"}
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
          {/* Clean Unity 2D Ocean Viewport (non-AI, crisp 2D game scene) */}
          <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-b from-sky-400 via-sky-600 to-cyan-950 p-5 sm:p-8 shadow-lg">
            {/* Top Game HUD */}
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
              <div className="flex items-center gap-2 rounded-lg bg-slate-950/75 px-3 py-1.5 text-white backdrop-blur-sm">
                <Gamepad2 className="h-4 w-4 text-amber-300" />
                <span>UNITY 2D // SCENE: CORAL_REEF_01</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-amber-400 px-3 py-1.5 font-bold text-slate-950">
                  SIZE: LVL 03
                </span>
                <span className="rounded-lg bg-slate-950/75 px-3 py-1.5 text-cyan-200">
                  SCORE: 1,450
                </span>
              </div>
            </div>

            {/* 2D Fish Arena */}
            <div className="my-8 flex flex-wrap items-center justify-around gap-6 py-4">
              {/* Hero Fish */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center">
                  <div className="h-0 w-0 border-y-[16px] border-r-[22px] border-y-transparent border-r-orange-300" />
                  <div className="flex h-20 w-28 items-center justify-end rounded-full border-4 border-orange-950 bg-gradient-to-r from-orange-500 to-amber-400 pr-4 shadow-xl">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-900 bg-white">
                      <div className="h-2.5 w-2.5 rounded-full bg-slate-950" />
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-slate-950/70 px-3 py-0.5 font-mono text-[10px] text-amber-200">
                  PLAYER // HERO_FISH
                </span>
              </div>

              {/* Minnow School */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center">
                    <div className="h-0 w-0 border-y-[6px] border-r-[9px] border-y-transparent border-r-yellow-200" />
                    <div className="h-6 w-10 rounded-full border-2 border-amber-900 bg-yellow-300" />
                  </div>
                  <div className="flex items-center">
                    <div className="h-0 w-0 border-y-[5px] border-r-[8px] border-y-transparent border-r-emerald-200" />
                    <div className="h-5 w-9 rounded-full border-2 border-emerald-900 bg-emerald-400" />
                  </div>
                </div>
                <span className="rounded-full bg-slate-950/70 px-3 py-0.5 font-mono text-[10px] text-emerald-200">
                  PREY // +100 XP
                </span>
              </div>

              {/* Apex Predator */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center">
                  <div className="flex h-24 w-36 items-center justify-start rounded-full border-4 border-purple-950 bg-gradient-to-l from-purple-700 to-fuchsia-500 pl-4 shadow-2xl">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-purple-950 bg-yellow-200">
                      <div className="h-3 w-3 rounded-full bg-slate-950" />
                    </div>
                  </div>
                  <div className="h-0 w-0 border-y-[20px] border-l-[26px] border-y-transparent border-l-purple-400" />
                </div>
                <span className="rounded-full bg-rose-950/80 px-3 py-0.5 font-mono text-[10px] text-rose-200">
                  APEX_PREDATOR // DODGE!
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1 font-mono text-xs font-bold text-white shadow">
                <Fish className="h-3.5 w-3.5" />
                2D ARCADE SURVIVAL
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-950/85 px-3.5 py-1 font-mono text-xs font-semibold text-cyan-200 backdrop-blur-sm">
                <Gamepad2 className="h-3.5 w-3.5" />
                BUILT WITH UNITY + C#
              </span>
            </div>
          </div>

          {/* Gameplay + Development Process + Unity Tech */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-6 backdrop-blur-md">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span>GAMEPLAY_LOOP</span>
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
              <div className="mb-2 flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Layers className="h-4 w-4" />
                <span>DEVELOPMENT_PROCESS &amp; UNITY_TECH</span>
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
