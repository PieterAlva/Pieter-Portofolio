"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Terminal,
  Radio,
  Cpu,
  Code2,
  FolderGit2,
  CheckCircle2,
} from "lucide-react";
import { COMMS_LINKS, OPERATOR_METADATA, PROJECTS } from "@/data/portfolio";
import { usePreferences } from "@/components/PreferencesProvider";

export function HeroSection() {
  const { lang } = usePreferences();

  return (
    <section
      id="core-sys"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Identity & Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-glow)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs tracking-wider text-[var(--accent-cyan)]">
            <Cpu className="h-3.5 w-3.5" />
            <span>CORE_SYS // DESIGN. DEVELOP. INNOVATE.</span>
          </div>

          <h1 className="font-sans text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            <span className="block text-[var(--accent-blue)]">PIETER {"//"}</span>
            <span className="mt-1 block">ALVA PRADANA</span>
          </h1>

          <p className="mt-3 font-mono text-sm font-semibold tracking-[0.18em] text-[var(--accent-cyan)] sm:text-base">
            DESIGN &amp; DEVELOP.
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {lang === "id"
              ? "Mahasiswa Rekayasa Perangkat Lunak yang mengeksplorasi titik temu antara teknologi, kreativitas, dan inovasi digital. Membangun solusi bermakna melalui pengembangan web, aplikasi mobile, dan game interaktif."
              : "Software Engineering student exploring the intersection of technology, creativity, and digital innovation. Building meaningful experiences through web development, mobile applications, and interactive games."}
          </p>

          {/* Technical Metadata Terminal Block */}
          <div className="terminal-panel mt-7 rounded-xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span className="flex items-center gap-2 text-[var(--accent-cyan)]">
                <Terminal className="h-3.5 w-3.5" />
                SYSTEM_TELEMETRY
              </span>
              <span>NODE: SURAKARTA_ID</span>
            </div>
            <dl className="grid gap-2 font-mono text-xs sm:grid-cols-2 sm:gap-x-6">
              {OPERATOR_METADATA.map((item) => (
                <div
                  key={item.key}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] py-1 last:border-b-0 sm:last:border-b"
                >
                  <dt className="text-[var(--text-muted)]">{item.key}:</dt>
                  <dd
                    className={
                      item.highlight
                        ? "inline-flex items-center gap-1.5 font-semibold text-emerald-500"
                        : "font-medium text-[var(--text-primary)]"
                    }
                  >
                    {item.highlight && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    )}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#project-archive"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-slate-950 shadow-[0_0_24px_-4px_rgba(66,217,232,0.45)] transition hover:brightness-110"
            >
              {lang === "id" ? "BUKA ARSIP PROYEK" : "ACCESS PROJECT ARCHIVE"}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#comms"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
            >
              <Radio className="h-4 w-4 text-[var(--accent-cyan)]" />
              {lang === "id" ? "HUBUNGI SAYA" : "ESTABLISH COMMS"}
            </Link>

            <a
              href={COMMS_LINKS.cvUrl}
              download="CV-Pieter-Alva-Pradana.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-transparent px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--text-muted)] transition hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            >
              <Download className="h-4 w-4" />
              {lang === "id" ? "UNDUH CV (PDF)" : "DOWNLOAD CV"}
            </a>
          </div>
        </motion.div>

        {/* Right Column: Authentic Developer Workbench & Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="terminal-panel overflow-hidden rounded-2xl">
            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  operator.config.ts
                </span>
              </div>
              <span className="font-mono text-[10px] text-[var(--accent-cyan)]">
                UPITRA // SE
              </span>
            </div>

            <div className="space-y-4 p-5">
              {/* Real Profile Row */}
              <div className="flex items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--accent-cyan)]/50">
                  <Image
                    src="/images/pieter-profile.jpg"
                    alt="Pieter Alva Pradana"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-sans text-base font-bold text-[var(--text-primary)]">
                    Pieter Alva Pradana
                  </p>
                  <p className="truncate font-mono text-xs text-[var(--accent-cyan)]">
                    Software Engineering · UPITRA
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-500">
                    <CheckCircle2 className="h-3 w-3" />
                    {lang === "id"
                      ? "Siap Berkolaborasi & Magang"
                      : "Available for Projects & Internships"}
                  </p>
                </div>
              </div>

              {/* Realistic Code Snapshot */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-200">
                <p className="text-slate-500">
                  {"//"} pieter-alva-pradana/architecture
                </p>
                <p className="mt-1">
                  <span className="text-sky-400">const</span>{" "}
                  <span className="text-cyan-300">architect</span> = &#123;
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">focus:</span>{" "}
                  <span className="text-amber-300">
                    [&quot;Web&quot;, &quot;Mobile&quot;, &quot;Unity 2D&quot;]
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">stack:</span>{" "}
                  <span className="text-emerald-300">
                    [&quot;Next.js&quot;, &quot;Laravel&quot;, &quot;Flutter&quot;]
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">shippedProjects:</span>{" "}
                  <span className="text-purple-300">{PROJECTS.length}</span>,
                </p>
                <p>&#125;;</p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
                    <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                    <span>{lang === "id" ? "ARSIP PROYEK" : "ARCHIVE"}</span>
                  </div>
                  <p className="mt-1 font-sans text-lg font-bold text-[var(--text-primary)]">
                    {PROJECTS.length} {lang === "id" ? "Proyek" : "Projects"}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3">
                  <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
                    <Code2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    <span>{lang === "id" ? "DOMAINS" : "DOMAINS"}</span>
                  </div>
                  <p className="mt-1 font-sans text-lg font-bold text-[var(--text-primary)]">
                    Web · App · 2D
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
