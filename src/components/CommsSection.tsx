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
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/BrandIcons";
import { COMMS_LINKS } from "@/data/portfolio";
import { usePreferences } from "@/components/PreferencesProvider";

export function CommsSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { lang } = usePreferences();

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
          <p className="font-mono text-xs tracking-[0.2em] text-[var(--accent-cyan)]">
            COMMS {"//"} UPLINK_TERMINAL
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            ESTABLISH COMMS
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)]">
            {lang === "id"
              ? "Punya proyek, peluang kolaborasi, atau ide menarik? Mari terhubung dan bangun sesuatu yang berdampak."
              : "Have a project, collaboration opportunity, or interesting idea? Let's connect and build something meaningful."}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-3.5 lg:col-span-5"
          >
            <a
              href={`mailto:${COMMS_LINKS.email}`}
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--accent-cyan)]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    DIRECT_EMAIL
                  </p>
                  <p className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {COMMS_LINKS.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>

            <a
              href={COMMS_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--accent-cyan)]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    WHATSAPP_DIRECT
                  </p>
                  <p className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {COMMS_LINKS.whatsappDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>

            <a
              href={COMMS_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--accent-cyan)]">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    INSTAGRAM
                  </p>
                  <p className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    {COMMS_LINKS.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>

            <a
              href={COMMS_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--accent-cyan)]">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    GITHUB_REPOSITORY
                  </p>
                  <p className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    github.com/PieterAlva
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>

            <a
              href={COMMS_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="terminal-panel terminal-panel-hover flex items-center justify-between rounded-2xl p-4"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] text-[var(--accent-cyan)]">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    LINKEDIN_NETWORK
                  </p>
                  <p className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                    Pieter Alva Pradana
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-cyan)]" />
            </a>
          </motion.div>

          {/* Terminal-Inspired Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="terminal-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 font-mono text-xs">
              <span className="flex items-center gap-2 text-[var(--accent-cyan)]">
                <Terminal className="h-4 w-4" />
                TRANSMISSION_FORM.SH
              </span>
              <span className="text-[var(--text-muted)]">
                ENCRYPTED_CHANNEL
              </span>
            </div>

            {submitted ? (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-6 font-mono text-sm">
                <div className="flex items-center gap-2.5 text-emerald-500">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-semibold">
                    {lang === "id"
                      ? "PESAN_SIAP // SIAP DIKIRIM"
                      : "TRANSMISSION_QUEUED // MESSAGE READY"}
                  </span>
                </div>
                <p className="mt-3 font-sans text-sm text-[var(--text-primary)]">
                  {lang === "id" ? (
                    <>
                      Terima kasih,{" "}
                      <span className="font-semibold">{name}</span>. Pesan Anda
                      sudah disiapkan. Silakan lanjutkan pengiriman melalui
                      aplikasi email Anda di bawah ini.
                    </>
                  ) : (
                    <>
                      Thank you, <span className="font-semibold">{name}</span>.
                      Your message has been formatted for Pieter Alva Pradana.
                      You can also send it directly via your email client below.
                    </>
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${COMMS_LINKS.email}?subject=${encodeURIComponent(
                      subject || `Portfolio Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `From: ${name} (${email})\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#42D9E8] px-4 py-2 font-mono text-xs font-semibold text-slate-950"
                  >
                    {lang === "id"
                      ? "BUKA APLIKASI EMAIL"
                      : "OPEN IN EMAIL CLIENT"}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-2 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    {lang === "id" ? "BUAT_PESAN_BARU" : "NEW_TRANSMISSION"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="comms-name"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)]"
                    >
                      {lang === "id" ? "NAMA_PENGIRIM *" : "SENDER_NAME *"}
                    </label>
                    <input
                      id="comms-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="comms-email"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)]"
                    >
                      {lang === "id"
                        ? "ALAMAT_EMAIL *"
                        : "RETURN_ADDRESS (EMAIL) *"}
                    </label>
                    <input
                      id="comms-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 focus:border-[var(--accent-cyan)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="comms-subject"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)]"
                  >
                    {lang === "id" ? "SUBJEK_PESAN" : "SUBJECT_HEADER"}
                  </label>
                  <input
                    id="comms-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Kolaborasi Web / Mobile / Game"
                        : "Web / Mobile / Game Collaboration"
                    }
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="comms-message"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[var(--text-muted)]"
                  >
                    {lang === "id" ? "ISI_PESAN *" : "PAYLOAD_MESSAGE *"}
                  </label>
                  <textarea
                    id="comms-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Ceritakan proyek, jadwal, atau ide kolaborasi Anda..."
                        : "Describe your project, timeline, or collaboration idea..."
                    }
                    className="w-full resize-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/50 focus:border-[var(--accent-cyan)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#438BFF] to-[#42D9E8] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-slate-950 shadow-[0_0_24px_-6px_rgba(66,217,232,0.55)] transition hover:brightness-110 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {lang === "id" ? "KIRIM_PESAN" : "TRANSMIT_MESSAGE"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
