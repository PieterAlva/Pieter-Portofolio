"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowRight,
  Download,
  Mail,
  Globe,
  Smartphone,
  Gamepad2,
  CheckCircle2,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { COMMS_LINKS, PROJECTS } from "@/data/portfolio";
import { usePreferences } from "@/components/PreferencesProvider";

export function HeroSection({
  profileImage = "/images/pieter-profile.jpg",
}: {
  profileImage?: string;
}) {
  const { lang } = usePreferences();

  return (
    <section
      id="core-sys"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-glow)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-cyan)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>
              {lang === "id"
                ? "Terbuka untuk Magang & Kolaborasi Proyek"
                : "Open for Internships & Project Collaborations"}
            </span>
          </div>

          <h1 className="font-sans text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            <span className="block text-[var(--text-muted)] text-xl sm:text-2xl font-medium mb-2">
              {lang === "id" ? "Halo, saya" : "Hi, I’m"}
            </span>
            Pieter Alva Pradana
          </h1>

          <p className="mt-3 text-lg font-semibold text-[var(--accent-cyan)] sm:text-xl">
            {lang === "id"
              ? "Web, Mobile & Game Developer · Mahasiswa S1 RPL"
              : "Web, Mobile & 2D Game Developer · Software Engineering"}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            {lang === "id"
              ? "Saya mahasiswa Rekayasa Perangkat Lunak di Universitas Pignatelli Triputra yang senang merancang dan membangun aplikasi web, aplikasi mobile, serta game 2D yang rapi dan bermanfaat."
              : "I’m a Software Engineering student at Universitas Pignatelli Triputra who enjoys designing and building clean web platforms, practical mobile apps, and playful 2D games."}
          </p>

          {/* Clean Human Info Cards */}
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="terminal-panel rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                <span>{lang === "id" ? "Kampus" : "University"}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                UPITRA Surakarta
              </p>
            </div>

            <div className="terminal-panel rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                <span>{lang === "id" ? "Domisili" : "Based in"}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                Surakarta, Indonesia
              </p>
            </div>

            <div className="terminal-panel rounded-xl p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                <span>{lang === "id" ? "Fokus Utama" : "Main Focus"}</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                Web · Mobile · Unity
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#project-archive"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_-6px_rgba(66,217,232,0.45)] transition hover:brightness-110"
            >
              {lang === "id" ? "Lihat Karya Saya" : "Explore My Projects"}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#comms"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
            >
              <Mail className="h-4 w-4 text-[var(--accent-cyan)]" />
              {lang === "id" ? "Hubungi Saya" : "Get in Touch"}
            </Link>

            <a
              href={COMMS_LINKS.cvUrl}
              download="CV-Pieter-Alva-Pradana.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
            >
              <Download className="h-4 w-4" />
              {lang === "id" ? "Unduh CV (PDF)" : "Download CV"}
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean Editorial Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="terminal-panel overflow-hidden rounded-3xl p-6">
            <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[var(--accent-cyan)]/60 shadow-lg">
                <Image
                  src={profileImage}
                  alt="Pieter Alva Pradana"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-sans text-lg font-bold text-[var(--text-primary)]">
                  Pieter Alva Pradana
                </p>
                <p className="text-sm font-medium text-[var(--accent-cyan)]">
                  {lang === "id"
                    ? "S1 Rekayasa Perangkat Lunak"
                    : "B.Sc. Software Engineering"}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  SMK Santo Mikael &rarr; UPITRA
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-[var(--accent-blue)]">
                  <Globe className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {lang === "id"
                      ? "Pengembangan Web"
                      : "Web Development"}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Next.js, Laravel, TypeScript &amp; MySQL
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-[var(--accent-cyan)]">
                  <Smartphone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {lang === "id"
                      ? "Aplikasi Mobile"
                      : "Mobile App Development"}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Flutter, Dart &amp; Firebase
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Gamepad2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {lang === "id" ? "Game 2D Interaktif" : "2D Game Development"}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Unity Engine &amp; C#
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-4 text-center">
              <div className="rounded-xl bg-[var(--bg-card-inner)] p-3">
                <p className="font-sans text-2xl font-bold text-[var(--text-primary)]">
                  {PROJECTS.length}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {lang === "id" ? "Proyek Portofolio" : "Portfolio Projects"}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-card-inner)] p-3">
                <p className="font-sans text-2xl font-bold text-[var(--accent-cyan)]">
                  2026
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {lang === "id" ? "Aktif Berkarya" : "Active Builder"}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
