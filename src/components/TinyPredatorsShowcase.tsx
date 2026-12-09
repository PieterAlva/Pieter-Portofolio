"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Gamepad2, Sparkles, Layers, ArrowRight, Fish } from "lucide-react";

export function TinyPredatorsShowcase() {
  return (
    <section
      id="tiny-predators-showcase"
      className="border-b border-[#438BFF]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#42D9E8]">
              SPECIAL_GAME_SHOWCASE {"//"} UNITY_2D_FEATURE
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              TINY PREDATORS — UNDERWATER WORLD
            </h2>
          </div>
          <Link
            href="/projects/tiny-predators"
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#42D9E8] transition hover:text-[#F5F7FA]"
          >
            OPEN FULL GAME DOSSIER
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* High-contrast colorful underwater showcase container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-cyan-300/40 bg-gradient-to-br from-sky-900 via-cyan-900 to-indigo-950 p-6 shadow-[0_24px_60px_-15px_rgba(14,165,233,0.35)] sm:p-8 lg:p-10"
        >
          {/* Hero Ocean Banner */}
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-sky-950/60 shadow-lg">
            <Image
              src="/images/tiny-predators-banner.svg"
              alt="Tiny Predators colorful 2D underwater ocean environment with 2D fish characters"
              width={1200}
              height={540}
              className="h-auto w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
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
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-6 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs text-amber-300">
                  <Sparkles className="h-4 w-4" />
                  <span>GAMEPLAY_LOOP</span>
                </div>
                <h3 className="font-sans text-xl font-bold text-white">
                  Eat Small. Dodge Big. Rule the Reef.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                  You start as a tiny reef fish in a bustling coral ecosystem.
                  Hunt smaller minnows to gain XP and grow through size tiers,
                  triggering dash bursts to escape lurking apex predators until
                  you become the largest fish in the ocean.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-slate-950/55 p-6 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <Layers className="h-4 w-4" />
                  <span>DEVELOPMENT_PROCESS &amp; UNITY_TECH</span>
                </div>
                <p className="text-sm leading-relaxed text-sky-100/85">
                  Crafted in <strong className="text-white">Unity 2D</strong>{" "}
                  with <strong className="text-white">C#</strong>, featuring
                  custom 2D Rigidbody swimming physics, wave-based enemy
                  spawners, ScriptableObject fish stats, sprite animations, and
                  reactive HUD telemetry.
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

            {/* Gameplay Screenshot Mockups */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/60 p-2.5">
                <Image
                  src="/images/tiny-predators-gameplay-1.svg"
                  alt="Tiny Predators gameplay screenshot showing feeding and XP growth"
                  width={800}
                  height={450}
                  className="h-auto w-full rounded-xl object-cover"
                />
                <p className="mt-2 px-2 font-mono text-[11px] text-cyan-200">
                  SCREEN_01 // FEEDING FRENZY &amp; SIZE PROGRESSION HUD
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950/60 p-2.5">
                <Image
                  src="/images/tiny-predators-gameplay-2.svg"
                  alt="Tiny Predators gameplay screenshot showing dash boost and predator alert"
                  width={800}
                  height={450}
                  className="h-auto w-full rounded-xl object-cover"
                />
                <p className="mt-2 px-2 font-mono text-[11px] text-amber-200">
                  SCREEN_02 // DASH BOOST &amp; APEX PREDATOR EVASION
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
