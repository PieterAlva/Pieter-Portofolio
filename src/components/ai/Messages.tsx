import Link from "next/link";
import { memo, useRef, useState } from "react";
import Markdown, { type Components } from "react-markdown";
import {
  ArrowUpRight,
  Check,
  Copy,
  RefreshCw,
  X,
  Volume2,
  Square,
} from "lucide-react";
import { AudioClip } from "./VoiceNote";
import { useAudioSession, readAnswer, silence } from "../audio/session";
import { usePreferences } from "../PreferencesProvider";
import { linkFor } from "@/lib/ai/portfolio";
import { errors, type Turn } from "./store";
import { Logo } from "./Logo";
import s from "./Chat.module.css";

function CopyButton({
  content,
  code = false,
}: {
  content: () => string;
  code?: boolean;
}) {
  const { en } = usePreferences();
  const [status, set] = useState<"ok" | "failed">();
  const label =
    status === "ok"
      ? en
        ? "Copied"
        : "Disalin"
      : status === "failed"
        ? en
          ? "Copy failed"
          : "Gagal menyalin"
        : code
          ? en
            ? "Copy code"
            : "Salin kode"
          : en
            ? "Copy message"
            : "Salin pesan";
  return (
    <button
      aria-label={label}
      title={label}
      onBlur={() => set(undefined)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(content());
          set("ok");
        } catch {
          set("failed");
        }
      }}
    >
      {status === "ok" ? <Check /> : status === "failed" ? <X /> : <Copy />}
      {code && label}
    </button>
  );
}

function CodeBlock({ children }: { children?: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  return (
    <div className={s.code}>
      <CopyButton code content={() => ref.current?.textContent || ""} />
      <pre ref={ref}>{children}</pre>
    </div>
  );
}

const components: Components = {
  pre: CodeBlock,
  img: () => null,
  a: ({ href, children }) => {
    const safe = linkFor(href, false);
    return safe ? (
      <Link href={safe.href} prefetch={false}>
        {children}
      </Link>
    ) : (
      <>{children}</>
    );
  },
  h1: "h3",
  h2: "h3",
};

export const Exchange = memo(function Exchange({
  id,
  turn,
  busy,
  retry,
  navigate,
}: {
  id: string;
  turn: Turn;
  busy: boolean;
  retry?: () => void;
  navigate?: () => void;
}) {
  const { en } = usePreferences();
  const regenerate = turn.error
    ? en
      ? "Retry"
      : "Coba lagi"
    : en
      ? "Regenerate"
      : "Buat ulang";
  return (
    <article className={s.exchange}>
      <div className={s.question}>
        {turn.voice && <AudioClip url={turn.voice} />}
        {turn.q}
      </div>
      <div className={s.answer}>
        <div className={s.source}>
          <Logo size={28} busy={busy} />
          Pieter AI
          {(turn.local || turn.source === "portfolio") &&
            (en ? " · Portfolio" : " · Portofolio")}
          {turn.source === "calculator" &&
            (en ? " · Calculator" : " · Kalkulator")}
          {turn.source === "translation" &&
            (en ? " · Translation" : " · Terjemahan")}
          {turn.source === "reference" && (en ? " · Glossary" : " · Glosarium")}
          {busy && (
            <span
              className={s.dots}
              aria-label={en ? "Responding" : "Menjawab"}
              role="status"
            >
              <i />
              <i />
              <i />
            </span>
          )}
        </div>
        {turn.a && (
          <div
            className={s.markdown}
            onClick={(event) => {
              if ((event.target as Element).closest("a")) navigate?.();
            }}
          >
            <Markdown skipHtml components={components}>
              {turn.a}
            </Markdown>
          </div>
        )}
        {turn.error && (
          <p role="alert" className={s.notice}>
            {errors[turn.error][en ? 1 : 0]}
          </p>
        )}
        {!busy && (
          <div className={s.links}>
            {turn.actions.map((path) => {
              const link = linkFor(path, en);
              return (
                link && (
                  <Link
                    href={link.href}
                    key={path}
                    onClick={navigate}
                    prefetch={false}
                  >
                    {link.label}
                    <ArrowUpRight size={15} />
                  </Link>
                )
              );
            })}
          </div>
        )}
        {!busy && (
          <div className={s.tools}>
            {turn.a && <CopyButton content={() => turn.a} />}
            {turn.a && <Speak message={turn.a} id={id} />}
            {retry && turn.error !== "disabled" && (
              <button
                aria-label={regenerate}
                title={regenerate}
                onClick={retry}
              >
                <RefreshCw />
                {turn.error && regenerate}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
});

function Speak({ message, id }: { message: string; id: string }) {
  const { en } = usePreferences();
  const { speaking, recording, preview } = useAudioSession();
  const active = speaking === id;
  const label = active
    ? en
      ? "Stop reading"
      : "Hentikan pembacaan"
    : en
      ? "Read aloud"
      : "Bacakan jawaban";
  return (
    <button
      type="button"
      disabled={recording || preview}
      aria-label={label}
      title={label}
      onClick={() => (active ? silence() : readAnswer(message, id, en))}
    >
      {active ? <Square fill="currentColor" /> : <Volume2 />}
    </button>
  );
}
