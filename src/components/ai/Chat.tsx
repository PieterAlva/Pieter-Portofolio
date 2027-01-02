"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Boxes,
  BrainCircuit,
  ChevronDown,
  CodeXml,
  Cpu,
  Languages,
  Volume2,
  VolumeX,
  Maximize2,
  Minus,
  Moon,
  PanelLeft,
  Pencil,
  Plus,
  RotateCcw,
  Square,
  Sun,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { usePreferences } from "../PreferencesProvider";
import {
  containsCredential,
  modes,
  maxPrompt,
  type AgentSettings,
  type Mode,
} from "@/lib/ai/chat";
import { Logo } from "./Logo";
import {
  choose,
  draft,
  remove,
  rename,
  send,
  stop,
  switchMode,
  useChat,
} from "./store";
import { Exchange } from "./Messages";
import { useVoiceNote } from "./VoiceNote";
import { AudioButton } from "../audio/AudioButton";
import { setSession, useAudioSession, silence } from "../audio/session";
import s from "./Chat.module.css";

const prompts = [
  [UserRound, "Siapa Pieter Alva Pradana?", "Who is Pieter Alva Pradana?"],
  [Boxes, "Apa saja proyek Pieter?", "Explore Pieter’s projects"],
  [Cpu, "Apa keahlian Pieter?", "What are Pieter’s skills?"],
  [CodeXml, "Bantu saya menulis kode", "Help me write code"],
  [
    BrainCircuit,
    "Jelaskan kecerdasan buatan",
    "Explain artificial intelligence",
  ],
  [BookOpen, "Ajari saya hal baru", "Teach me something new"],
] as const;

function Control({
  label,
  children,
  action,
  disabled = false,
}: {
  label: string;
  children: ReactNode;
  action: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={s.control}
      aria-label={label}
      title={label}
      onClick={action}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function Sidebar({ close }: { close: () => void }) {
  const { en } = usePreferences();
  const { chats, active, busy } = useChat();
  return (
    <aside
      className={s.sidebar}
      aria-label={en ? "Conversations" : "Percakapan"}
    >
      <div className={s.bar}>
        <Logo size={38} />
        <strong>Pieter AI Agent</strong>
        <Control
          label={en ? "Collapse sidebar" : "Tutup panel samping"}
          action={close}
        >
          <PanelLeft />
        </Control>
      </div>
      <button
        className={s.newChat}
        disabled={busy}
        onClick={() => {
          choose();
          closeMobile();
        }}
      >
        <Plus />
        {en ? "New chat" : "Chat baru"}
      </button>
      <h2>{en ? "History" : "Riwayat"}</h2>
      <div className={s.history}>
        {!chats.length && (
          <p>{en ? "No conversations yet" : "Belum ada percakapan"}</p>
        )}
        {chats.map((c) => (
          <div key={c.id} className={s.row} data-current={active === c.id}>
            <button
              disabled={busy}
              aria-current={active === c.id}
              title={c.title}
              onClick={() => {
                choose(c.id);
                closeMobile();
              }}
            >
              <b>{c.title}</b>
              <time dateTime={new Date(c.updated).toISOString()}>
                {new Date(c.updated).toLocaleString(en ? "en-US" : "id-ID", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </time>
            </button>
            <Control
              disabled={busy}
              label={en ? "Rename" : "Ganti nama"}
              action={() => {
                const name = prompt(
                  en ? "Conversation name" : "Nama percakapan",
                  c.title,
                );
                if (name) rename(c.id, name);
              }}
            >
              <Pencil />
            </Control>
            <Control
              disabled={busy}
              label={en ? "Delete" : "Hapus"}
              action={() => {
                if (
                  confirm(
                    en ? "Delete this conversation?" : "Hapus percakapan ini?",
                  )
                )
                  remove(c.id);
              }}
            >
              <Trash2 />
            </Control>
          </div>
        ))}
      </div>
      <button
        className={s.clear}
        onClick={() => {
          if (
            confirm(
              en
                ? "Delete all conversations from this device?"
                : "Hapus semua percakapan dari perangkat ini?",
            )
          )
            remove();
        }}
        disabled={busy || !chats.length}
      >
        <RotateCcw />
        {en ? "Clear history" : "Hapus riwayat"}
      </button>
      <Link className={s.back} href="/">
        <ArrowLeft />
        {en ? "Back to portfolio" : "Kembali ke portofolio"}
      </Link>
    </aside>
  );
  function closeMobile() {
    if (matchMedia("(max-width: 800px)").matches) close();
  }
}

export default function Chat({
  settings,
  minimize,
}: {
  settings: AgentSettings;
  minimize?: () => void;
}) {
  const { en, light, toggle } = usePreferences();
  const chat = useChat();
  const { current, mode, busy } = chat;
  const voice = useVoiceNote(chat.active, en, chat.draft);
  const { reading } = useAudioSession();
  const readLabel = en
    ? "Read answers automatically"
    : "Bacakan jawaban otomatis";
  const [side, setSide] = useState<boolean>();
  const [down, setDown] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const pin = useRef(true);
  const input = useRef<HTMLTextAreaElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const panel = !!minimize;
  const Heading = panel ? "h2" : "h1";
  const sensitive = containsCredential(chat.draft);
  const disabled = !settings.enabled && mode === "general";

  useEffect(() => {
    if (panel) input.current?.focus({ preventScroll: true });
    const viewport = window.visualViewport;
    function resize() {
      if (viewport && root.current) {
        root.current.style.setProperty("--view", viewport.height + "px");
        root.current.style.setProperty(
          "--offset",
          Math.max(0, innerHeight - viewport.height - viewport.offsetTop) +
            "px",
        );
      }
    }
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
    };
  }, [panel]);
  useEffect(() => {
    const area = input.current;
    if (area) {
      area.style.height = "auto";
      area.style.height = area.scrollHeight + "px";
    }
  }, [chat.draft]);
  useEffect(() => {
    pin.current = true;
  }, [chat.active]);
  useEffect(() => {
    if (pin.current && log.current)
      log.current.scrollTop = log.current.scrollHeight;
  }, [current]);
  function submit(value: string, retry = false, fromComposer = false) {
    if (
      disabled ||
      busy ||
      voice.busy ||
      !value.trim() ||
      containsCredential(value)
    )
      return;
    pin.current = true;
    setDown(false);
    void send(
      value,
      en,
      settings,
      retry,
      fromComposer ? voice.take() : undefined,
      reading,
    );
    input.current?.focus({ preventScroll: true });
  }
  const newLabel = en ? "New chat" : "Chat baru";
  const ask = en ? "Ask Pieter AI" : "Tanya Pieter AI";
  const openSide = en ? "Open sidebar" : "Buka panel samping";
  function fresh() {
    voice.clear(false);
    choose();
    input.current?.focus({ preventScroll: true });
  }
  return (
    <div
      id="pieter-chat"
      className={panel ? s.panel : s.workspace}
      data-side={side === undefined ? "auto" : side ? "show" : "hide"}
      role={panel ? "dialog" : undefined}
      aria-label="Pieter AI Agent"
      ref={root}
      onKeyDown={(e) => {
        if (!panel && e.key === "Escape") setSide(false);
      }}
    >
      {!panel && <Sidebar close={() => setSide(false)} />}
      <div className={s.main}>
        <div className={s.top}>
          {!panel && (
            <div className={s.openSide}>
              <Control label={openSide} action={() => setSide(true)}>
                <PanelLeft />
              </Control>
            </div>
          )}
          {panel && <Logo size={38} busy={busy} />}
          <div className={s.name}>
            <strong>Pieter AI Agent</strong>
            {busy && (
              <span role="status">{en ? "Responding…" : "Menjawab…"}</span>
            )}
          </div>
          {!panel && <AudioButton compact />}
          <Control label={newLabel} action={fresh} disabled={busy}>
            <Plus />
          </Control>
          {panel ? (
            <>
              <Link
                className={s.control}
                href="/ai"
                prefetch={false}
                title={en ? "Expand" : "Perluas"}
                aria-label={en ? "Expand" : "Perluas"}
              >
                <Maximize2 />
              </Link>
              <Control label={en ? "Minimize" : "Minimalkan"} action={minimize}>
                <Minus />
              </Control>
              <Control
                label={en ? "Close" : "Tutup"}
                action={() => {
                  if (busy) stop();
                  minimize();
                }}
              >
                <X />
              </Control>
            </>
          ) : (
            <>
              <Control
                label={en ? "Bahasa Indonesia" : "English"}
                action={() => toggle("lang")}
              >
                <Languages />
                <b>{en ? "EN" : "ID"}</b>
              </Control>
              <Control
                label={
                  light
                    ? en
                      ? "Dark theme"
                      : "Tema gelap"
                    : en
                      ? "Light theme"
                      : "Tema terang"
                }
                action={() => toggle("theme")}
              >
                {light ? <Moon /> : <Sun />}
              </Control>
            </>
          )}
        </div>
        <div
          className={s.log}
          ref={log}
          onScroll={(e) => {
            const el = e.currentTarget;
            pin.current = el.scrollHeight - el.clientHeight - el.scrollTop < 56;
            setDown(!pin.current);
          }}
        >
          {!current ? (
            <div className={s.welcome}>
              <Logo size={panel ? 58 : 82} />
              <Heading>
                {en ? "Hello! I’m " : "Halo! Saya "}
                <span>Pieter AI Agent.</span>
              </Heading>
              <p>
                {settings.enabled
                  ? en
                    ? "I can introduce you to Pieter Alva Pradana or help with other questions."
                    : "Saya dapat membantu Anda mengenal Pieter Alva Pradana atau menjawab berbagai pertanyaan lainnya."
                  : en
                    ? "Explore Pieter Alva Pradana’s projects, experience and skills."
                    : "Jelajahi proyek, pengalaman, dan keahlian Pieter Alva Pradana."}
              </p>
              <div className={s.prompts}>
                {prompts.map(([Icon, id, english], i) => {
                  if (
                    i < 3
                      ? mode === "general"
                      : mode === "portfolio" || !settings.enabled
                  )
                    return null;
                  const q = en ? english : id;
                  return (
                    <button key={id} onClick={() => submit(q)}>
                      <Icon size={19} />
                      {q}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div
              className={s.thread}
              role="log"
              aria-live="polite"
              aria-label={en ? "Messages" : "Pesan"}
            >
              {current.turns.map((turn, i) => {
                const last = i === current.turns.length - 1;
                return (
                  <Exchange
                    key={current.id + "-" + i}
                    id={current.id + "-" + i}
                    busy={busy && last}
                    turn={turn}
                    navigate={minimize}
                    retry={
                      last && !busy && !disabled
                        ? () => submit(turn.q, true)
                        : undefined
                    }
                  />
                );
              })}
            </div>
          )}
        </div>
        <div className={s.bottom}>
          {down && current && (
            <button
              className={s.down}
              aria-label={en ? "Latest message" : "Pesan terbaru"}
              onClick={() => {
                if (log.current)
                  log.current.scrollTop = log.current.scrollHeight;
              }}
            >
              <ArrowDown size={18} />
            </button>
          )}
          <form
            className={s.composer}
            onSubmit={(e) => {
              e.preventDefault();
              submit(chat.draft, false, true);
            }}
          >
            {voice.panel}
            <textarea
              ref={input}
              rows={1}
              aria-label={ask}
              placeholder={
                disabled
                  ? en
                    ? "General AI is currently unavailable"
                    : "AI umum sedang tidak tersedia"
                  : ask + "…"
              }
              maxLength={maxPrompt}
              disabled={disabled || voice.busy}
              value={chat.draft}
              onChange={(e) => draft(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing &&
                  e.keyCode !== 229
                ) {
                  e.preventDefault();
                  submit(chat.draft, false, true);
                }
              }}
            />
            <div className={s.controls}>
              <div className={s.mode}>
                <select
                  aria-label={en ? "Answer mode" : "Mode jawaban"}
                  value={mode}
                  disabled={busy || voice.busy}
                  onChange={(e) => switchMode(e.target.value as Mode)}
                >
                  {modes.map((m, i) => (
                    <option key={m} value={m}>
                      {
                        (en
                          ? ["Auto", "Portfolio", "General AI"]
                          : ["Otomatis", "Portofolio", "AI umum"])[i]
                      }
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </div>
              <span
                className={s.count}
                data-limit={chat.draft.length > maxPrompt - 100}
              >
                {chat.draft.length} / {maxPrompt}
              </span>
              <button
                className={s.control}
                type="button"
                aria-pressed={reading}
                aria-label={readLabel}
                title={readLabel}
                onClick={() => {
                  if (reading) silence();
                  setSession({ reading: !reading });
                }}
              >
                {reading ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              {!busy && !disabled && voice.button}
              {busy ? (
                <button
                  key="stop"
                  type="button"
                  aria-label={en ? "Stop generating" : "Hentikan jawaban"}
                  className={s.send}
                  onClick={stop}
                >
                  <Square size={16} fill="currentColor" />
                </button>
              ) : (
                <button
                  key="send"
                  type="submit"
                  aria-label={en ? "Send" : "Kirim"}
                  className={s.send}
                  disabled={
                    !chat.draft.trim() || disabled || sensitive || voice.busy
                  }
                >
                  <ArrowUp size={20} />
                </button>
              )}
            </div>
          </form>
          {sensitive ? (
            <p className={s.privacy} role="alert">
              {en
                ? "Remove passwords and API keys before sending."
                : "Hapus kata sandi dan kunci API sebelum mengirim."}
            </p>
          ) : (
            <p className={s.privacy}>
              {chat.unsaved
                ? en
                  ? "Unable to save history."
                  : "Riwayat gagal disimpan."
                : en
                  ? "History on this device."
                  : "Riwayat di perangkat ini."}{" "}
              {settings.selfHosted
                ? en
                  ? "Qwen3 runs on this server. Check important answers."
                  : "Qwen3 berjalan di server ini. Periksa jawaban penting."
                : settings.enabled
                  ? en
                    ? "AI providers may process messages. Avoid sensitive data."
                    : "Pesan dapat diproses penyedia AI. Hindari data sensitif."
                  : en
                    ? "General AI is currently unavailable."
                    : "AI umum sedang tidak tersedia."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
