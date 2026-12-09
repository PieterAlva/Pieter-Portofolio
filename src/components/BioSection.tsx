"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { UserCheck, ArrowRightLeft, Compass, ShieldCheck } from "lucide-react";
import { BIO_DATA } from "@/data/portfolio";

export function BioSection() {
  return (
    <section
      id="bio-data"
      className="border-b border-[#438BFF]/15 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#42D9E8]">
              BIO_DATA {"//"} PERSONAL_TELEMETRY
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
              OPERATOR PROFILE
            </h2>
          </div>
          <p className="font-mono text-xs text-[#94A3B8]">
            ORIGIN: MECHANICAL_ENG &rarr; SOFTWARE_ENG
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Profile Photograph & Core Badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="terminal-panel h-full rounded-2xl p-4">
              <div className="overflow-hidden rounded-xl border border-[#438BFF]/30 bg-[#080D18]">
                <Image
                  src="/images/operator-profile.svg"
                  alt="Pieter Alva Pradana operator profile portrait"
                  width={480}
                  height={560}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="mt-4 space-y-2 border-t border-[#438BFF]/15 pt-4 font-mono text-xs">
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>OPERATOR</span>
                  <span className="text-[#F5F7FA]">{BIO_DATA.fullName}</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>BASE</span>
                  <span className="text-[#42D9E8]">Surakarta, ID</span>
                </div>
                <div className="flex items-center justify-between text-[#94A3B8]">
                  <span>FOCUS</span>
                  <span className="text-[#F5F7FA]">Web · Mobile · Unity</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography & Engineering Transition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-6 lg:col-span-8"
          >
            {/* Journey Highlight Card */}
            <div className="terminal-panel rounded-2xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#42D9E8]">
                <ArrowRightLeft className="h-4 w-4" />
                <span>DISCIPLINE_TRANSITION // MECHANICAL_TO_SOFTWARE</span>
              </div>

              <div className="mb-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#438BFF]/25 bg-[#080D18]/80 p-4">
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    2021 — 2024 // FOUNDATION
                  </p>
                  <p className="mt-1 font-sans text-base font-semibold text-[#F5F7FA]">
                    Mechanical Engineering
                  </p>
                  <p className="text-sm text-[#438BFF]">
                    SMK Katolik Santo Mikael Surakarta
                  </p>
                </div>
                <div className="rounded-xl border border-[#42D9E8]/35 bg-[#080D18]/80 p-4">
                  <p className="font-mono text-[11px] text-[#42D9E8]">
                    2024 — PRESENT // EVOLUTION
                  </p>
                  <p className="mt-1 font-sans text-base font-semibold text-[#F5F7FA]">
                    Software Engineering
                  </p>
                  <p className="text-sm text-[#42D9E8]">
                    Universitas Pignatelli Triputra
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#F5F7FA]/90">
                {BIO_DATA.originStory}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                {BIO_DATA.transitionStory}
              </p>
            </div>

            {/* Interests & Strengths */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="terminal-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#42D9E8]">
                  <Compass className="h-4 w-4" />
                  <span>PROFESSIONAL_INTERESTS</span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  {BIO_DATA.interests.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#438BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="terminal-panel rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#42D9E8]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>CORE_STRENGTHS</span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                  {BIO_DATA.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#42D9E8]" />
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
