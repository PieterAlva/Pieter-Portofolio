"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { UserCheck, ArrowRightLeft, Compass, ShieldCheck } from "lucide-react";
import { BIO_DATA } from "@/data/portfolio";
import { usePreferences } from "@/components/PreferencesProvider";

export function BioSection({
  aboutImage = "/images/pieter-profile.jpg",
}: {
  aboutImage?: string;
}) {
  const { lang } = usePreferences();

  return (
    <section
      id="bio-data"
      className="border-b border-[var(--border-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-cyan)]">
              {lang === "id" ? "Tentang Saya" : "About Me"}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {lang === "id"
                ? "Mengenal Pieter Lebih Dekat"
                : "Background & Story"}
            </h2>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            {lang === "id"
              ? "Dari Teknik Mesin ke Rekayasa Perangkat Lunak"
              : "From Mechanical Engineering to Software Engineering"}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="terminal-panel h-full rounded-2xl p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)]">
                <Image
                  src={aboutImage}
                  alt="Pieter Alva Pradana"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs">
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>{lang === "id" ? "Nama" : "Name"}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {BIO_DATA.fullName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>{lang === "id" ? "Kota" : "City"}</span>
                  <span className="font-medium text-[var(--accent-cyan)]">
                    Surakarta, Indonesia
                  </span>
                </div>
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <span>{lang === "id" ? "Bidang" : "Focus"}</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    Web · Mobile · Unity
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography & Transition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-8"
          >
            <div className="terminal-panel rounded-2xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                <ArrowRightLeft className="h-4 w-4" />
                <span>
                  {lang === "id"
                    ? "Perjalanan Lintas Disiplin"
                    : "Cross-Discipline Journey"}
                </span>
              </div>

              <div className="mb-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-4">
                  <p className="text-xs text-[var(--text-muted)]">
                    2021 — 2024 · {lang === "id" ? "Fondasi" : "Foundation"}
                  </p>
                  <p className="mt-1 font-sans text-base font-semibold text-[var(--text-primary)]">
                    {lang === "id" ? "Teknik Mesin" : "Mechanical Engineering"}
                  </p>
                  <p className="text-sm text-[var(--accent-blue)]">
                    SMK Katolik Santo Mikael Surakarta
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-glow)] bg-[var(--bg-card-inner)] p-4">
                  <p className="text-xs text-[var(--accent-cyan)]">
                    2024 — {lang === "id" ? "Sekarang" : "Present"} ·{" "}
                    {lang === "id" ? "Saat Ini" : "Current"}
                  </p>
                  <p className="mt-1 font-sans text-base font-semibold text-[var(--text-primary)]">
                    {lang === "id"
                      ? "Rekayasa Perangkat Lunak"
                      : "Software Engineering"}
                  </p>
                  <p className="text-sm text-[var(--accent-cyan)]">
                    Universitas Pignatelli Triputra
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[var(--text-primary)]">
                {BIO_DATA.originStory[lang]}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                {BIO_DATA.transitionStory[lang]}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="terminal-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  <Compass className="h-4 w-4" />
                  <span>
                    {lang === "id" ? "Minat Utama" : "Interests"}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                  {BIO_DATA.interests[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="terminal-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-cyan)]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {lang === "id" ? "Nilai & Kekuatan" : "Strengths"}
                  </span>
                </div>
                <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                  {BIO_DATA.strengths[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
