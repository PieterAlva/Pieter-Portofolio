"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Send,
  Terminal,
  CheckCircle2,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/BrandIcons";
import { COMMS_LINKS } from "@/data/portfolio";

export function CommsSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
  };

  return (
    <section id="comms" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs tracking-[0.2em] text-[#42D9E8]">
            COMMS {"//"} UPLINK_TERMINAL
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
            ESTABLISH COMMS
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
            Have a project, collaboration opportunity, or interesting idea?
            Let&apos;s connect and build something meaningful.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${COMMS_LINKS.email}`}
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#438BFF]/35 bg-[#080D18] text-[#42D9E8]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    DIRECT_EMAIL
                  </p>
                  <p className="font-sans text-base font-semibold text-[#F5F7FA]">
                    {COMMS_LINKS.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#42D9E8]" />
            </a>

            <a
              href={COMMS_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#438BFF]/35 bg-[#080D18] text-[#42D9E8]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    WHATSAPP_DIRECT
                  </p>
                  <p className="font-sans text-base font-semibold text-[#F5F7FA]">
                    {COMMS_LINKS.whatsappDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#42D9E8]" />
            </a>

            <a
              href={COMMS_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#438BFF]/35 bg-[#080D18] text-[#42D9E8]">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    INSTAGRAM
                  </p>
                  <p className="font-sans text-base font-semibold text-[#F5F7FA]">
                    {COMMS_LINKS.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#42D9E8]" />
            </a>

            <a
              href={COMMS_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#438BFF]/35 bg-[#080D18] text-[#42D9E8]">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    GITHUB_REPOSITORY
                  </p>
                  <p className="font-sans text-base font-semibold text-[#F5F7FA]">
                    github.com/PieterAlva
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#42D9E8]" />
            </a>

            <a
              href={COMMS_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-5"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#438BFF]/35 bg-[#080D18] text-[#42D9E8]">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[#94A3B8]">
                    LINKEDIN_NETWORK
                  </p>
                  <p className="font-sans text-base font-semibold text-[#F5F7FA]">
                    Pieter Alva Pradana
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#42D9E8]" />
            </a>

            <div className="terminal-panel rounded-2xl p-5 font-mono text-xs text-[#94A3B8]">
              <p className="text-[#42D9E8]">STATUS // RESPONSE_WINDOW</p>
              <p className="mt-1.5 leading-relaxed">
                Available for internships, freelance web/mobile builds, and
                collaborative game or software engineering projects.
              </p>
            </div>
          </motion.div>

          {/* Terminal-Inspired Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="terminal-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#438BFF]/20 pb-3 font-mono text-xs">
              <span className="flex items-center gap-2 text-[#42D9E8]">
                <Terminal className="h-4 w-4" />
                TRANSMISSION_FORM.SH
              </span>
              <span className="text-[#94A3B8]">ENCRYPTED_CHANNEL</span>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-6 font-mono text-sm">
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">
                    TRANSMISSION_QUEUED // MESSAGE READY
                  </span>
                </div>
                <p className="mt-3 font-sans text-sm text-[#F5F7FA]/90">
                  Thank you, <span className="font-semibold">{name}</span>. Your
                  message has been formatted for Pieter Alva Pradana. You can
                  also send it directly via your email client below.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${COMMS_LINKS.email}?subject=${encodeURIComponent(
                      subject || `Portfolio Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `From: ${name} (${email})\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#42D9E8] px-4 py-2 font-mono text-xs font-semibold text-[#080D18]"
                  >
                    OPEN IN EMAIL CLIENT
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[#438BFF]/35 bg-[#080D18] px-4 py-2 font-mono text-xs text-[#94A3B8] hover:text-[#F5F7FA]"
                  >
                    NEW_TRANSMISSION
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="comms-name"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                    >
                      SENDER_NAME *
                    </label>
                    <input
                      id="comms-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-lg border border-[#438BFF]/30 bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#94A3B8]/50 focus:border-[#42D9E8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="comms-email"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                    >
                      RETURN_ADDRESS (EMAIL) *
                    </label>
                    <input
                      id="comms-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full rounded-lg border border-[#438BFF]/30 bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#94A3B8]/50 focus:border-[#42D9E8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="comms-subject"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                  >
                    SUBJECT_HEADER
                  </label>
                  <input
                    id="comms-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Web / Mobile / Game Collaboration"
                    className="w-full rounded-lg border border-[#438BFF]/30 bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#94A3B8]/50 focus:border-[#42D9E8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comms-message"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#94A3B8]"
                  >
                    PAYLOAD_MESSAGE *
                  </label>
                  <textarea
                    id="comms-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project, timeline, or collaboration idea..."
                    className="w-full resize-none rounded-lg border border-[#438BFF]/30 bg-[#080D18] px-3.5 py-2.5 text-sm text-[#F5F7FA] placeholder:text-[#94A3B8]/50 focus:border-[#42D9E8] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#080D18] shadow-[0_0_24px_-6px_rgba(66,217,232,0.55)] transition hover:brightness-110 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  TRANSMIT_MESSAGE
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
