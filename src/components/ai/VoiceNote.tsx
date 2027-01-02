"use client";
import { useEffect, useRef, useState } from "react";
import { CircleStop, Mic, Trash2, X } from "lucide-react";
import { maxPrompt } from "@/lib/ai/chat";
import { timeLabel } from "@/lib/audio/commands";
import { usePreferences } from "../PreferencesProvider";
import {
  notify,
  preview,
  finishPreview,
  recognition,
  release,
  silence,
  setSession,
  speechError,
  type Recognizer,
} from "../audio/session";
import { draft } from "./store";
import s from "./Chat.module.css";

export function AudioClip({ url }: { url: string }) {
  const { en } = usePreferences();
  const el = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const node = el.current;
    return () => {
      if (node) finishPreview(node);
    };
  }, [url]);
  return (
    <audio
      ref={el}
      aria-label={en ? "Voice note" : "Pesan suara"}
      controls
      preload="metadata"
      src={url}
      onPlay={(e) => preview(e.currentTarget)}
      onPause={(e) => finishPreview(e.currentTarget)}
      onEnded={(e) => finishPreview(e.currentTarget)}
    />
  );
}

type Capture = {
  stream?: MediaStream;
  recorder?: MediaRecorder;
  recognition?: Recognizer;
  clock?: number;
  finish?: number;
  context?: AudioContext;
  original: string;
  result: string;
  started: number;
  stopped: boolean;
};

function dispose(c: Capture) {
  window.clearInterval(c.clock);
  window.clearTimeout(c.finish);
  release(c.recognition);
  if (c.recorder) {
    c.recorder.onstop = c.recorder.ondataavailable = c.recorder.onerror = null;
    if (c.recorder.state !== "inactive") c.recorder.stop();
  }
  c.stream?.getTracks().forEach((t) => t.stop());
  void c.context?.close().catch(() => {});
  setSession({ recording: false });
}
export function useVoiceNote(active: string, en: boolean, value: string) {
  const [phase, setPhase] = useState<
    "idle" | "consent" | "request" | "record" | "finishing" | "ready"
  >("idle");
  const ref = useRef<Capture | null>(null);
  const clip = useRef<string>("");
  const [url, setUrl] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [level, setLevel] = useState(0);
  const [hint, setHint] = useState("");
  const busy =
    phase === "record" || phase === "request" || phase === "finishing";
  function clear(restore: boolean) {
    const c = ref.current;
    ref.current = null;
    if (c) {
      dispose(c);
      if (restore) draft(c.original);
    }
    if (clip.current) URL.revokeObjectURL(clip.current);
    clip.current = "";
    setUrl("");
    setHint("");
    setPhase("idle");
  }
  function take() {
    const note = clip.current;
    clip.current = "";
    clear(false);
    return note || undefined;
  }
  useEffect(() => {
    const hide = () => {
      if (document.hidden && ref.current && !ref.current.stopped) clear(true);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      if (ref.current) dispose(ref.current);
      ref.current = null;
      if (clip.current) URL.revokeObjectURL(clip.current);
      clip.current = "";
    };
  }, []);
  // A conversation switch must never carry an audio attachment to a different chat.
  useEffect(() => {
    const reset = window.setTimeout(() => clear(false), 0);
    return () => clearTimeout(reset);
  }, [active]);

  function stop() {
    const c = ref.current;
    if (!c || c.stopped || !c.recorder) return;
    c.stopped = true;
    window.clearInterval(c.clock);
    setPhase("finishing");
    try {
      c.recognition?.stop();
    } catch {}
    if (c.recorder.state !== "inactive") c.recorder.stop();
    c.stream?.getTracks().forEach((t) => t.stop());
  }
  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      notify(
        en
          ? "Recording requires a supported browser and HTTPS."
          : "Perekaman memerlukan browser yang mendukung dan HTTPS.",
        true,
      );
      return;
    }
    preview();
    silence();
    const c: Capture = {
      original: value,
      result: "",
      started: 0,
      stopped: false,
    };
    ref.current = c;
    setSession({ recording: true });
    setSeconds(0);
    setPhase("request");
    setLevel(0);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
      if (ref.current !== c) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      c.stream = stream;
      const rec = new MediaRecorder(stream, { audioBitsPerSecond: 64000 });
      c.recorder = rec;
      const parts: Blob[] = [];
      rec.ondataavailable = (e) => {
        if (e.data.size) parts.push(e.data);
      };
      rec.onerror = () => {
        if (ref.current === c) {
          clear(true);
          notify(en ? "Recording failed." : "Rekaman gagal.", true);
        }
      };
      rec.onstop = () => {
        if (ref.current !== c) return;
        const finalize = () => {
          if (ref.current !== c) return;
          dispose(c);
          if (!parts.length) {
            clear(true);
            notify(en ? "Empty recording." : "Rekaman kosong.", true);
            return;
          }
          clip.current = URL.createObjectURL(
            new Blob(parts, { type: rec.mimeType || parts[0].type }),
          );
          setUrl(clip.current);
          setPhase("ready");
          if (!c.result.trim())
            setHint(
              (error) =>
                error ||
                (en
                  ? "No transcript. Type your message before sending."
                  : "Belum ada transkrip. Ketik pesan sebelum mengirim."),
            );
        };
        if (c.recognition) {
          c.finish = window.setTimeout(finalize, 2000);
          c.recognition.onend = finalize;
        } else finalize();
      };
      rec.start();
      setPhase("record");
      c.started = performance.now();
      stream.getAudioTracks()[0].onended = stop;
      let analyser: AnalyserNode | undefined;
      const data = new Uint8Array(256);
      try {
        c.context = new AudioContext();
        analyser = c.context.createAnalyser();
        analyser.fftSize = 256;
        c.context.createMediaStreamSource(stream).connect(analyser);
      } catch {
        /* Recording can work without a level meter. */
      }
      c.clock = window.setInterval(() => {
        const elapsed = Math.floor((performance.now() - c.started) / 1000);
        setSeconds(Math.min(60, elapsed));
        if (analyser) {
          analyser.getByteTimeDomainData(data);
          setLevel(
            Math.min(1, Math.max(...data.map((n) => Math.abs(n - 128))) / 65),
          );
        }
        if (elapsed >= 60) stop();
      }, 125);
      try {
        const r = recognition(en);
        if (!r) {
          setHint(speechError("unsupported", en));
          return;
        }
        c.recognition = r;
        r.onresult = (e) => {
          if (ref.current !== c) return;
          c.result = Array.from(e.results, (x) => x[0].transcript.trim()).join(
            " ",
          );
          const text = [c.original, c.result].filter(Boolean).join(" ");
          draft(text);
          if (text.length > maxPrompt) stop();
        };
        r.onerror = (e) => {
          if (ref.current === c) setHint(speechError(e.error, en));
        };
        r.onend = () => {
          if (!c.stopped) {
            setHint(
              (error) =>
                error ||
                (en
                  ? "Dictation ended. Recording continues."
                  : "Dikte berakhir. Rekaman tetap berjalan."),
            );
          }
          c.recognition = undefined;
        };
        // Browsers with the audioTrack overload can reuse our granted stream.
        r.start(stream.getAudioTracks()[0]);
      } catch {
        setHint(speechError("unsupported", en));
      }
    } catch (err) {
      if (ref.current === c) {
        clear(true);
        notify(speechError(err instanceof Error ? err.name : "", en), true);
      }
    }
  }
  const label = en ? "Voice note" : "Pesan suara";
  const button = (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-expanded={phase !== "idle"}
      className={s.control}
      onClick={() => setPhase("consent")}
    >
      <Mic size={18} />
    </button>
  );
  const panel = phase !== "idle" && (
    <div className={s.note}>
      {phase === "consent" && (
        <small>
          {en
            ? "Record up to 60s. Your browser may process speech online. Only text goes to Pieter AI. Audio lasts for this tab."
            : "Rekam hingga 60 detik. Browser dapat memproses suara secara daring. Pieter AI hanya menerima teks. Audio tersimpan sementara di tab ini."}
        </small>
      )}
      <div>
        {phase === "consent" ? (
          <button type="button" className={s.record} onClick={start}>
            <Mic size={17} />
            {en ? "Start recording" : "Mulai rekam"}
          </button>
        ) : phase === "ready" ? (
          <AudioClip url={url} />
        ) : phase === "record" ? (
          <>
            <time>{timeLabel(seconds)} / 1:00</time>
            <meter
              min="0"
              max="1"
              value={level}
              aria-label={en ? "Microphone level" : "Level mikrofon"}
            />
            <button type="button" className={s.record} onClick={stop}>
              <CircleStop size={18} />
              {en ? "Stop" : "Selesai"}
            </button>
          </>
        ) : (
          <span role="status">
            {phase === "request"
              ? en
                ? "Waiting for microphone…"
                : "Menunggu mikrofon…"
              : en
                ? "Processing…"
                : "Memproses…"}
          </span>
        )}
        <button
          type="button"
          className={s.control}
          aria-label={en ? "Discard voice note" : "Batalkan rekaman"}
          onClick={() => clear(true)}
        >
          {url ? <Trash2 size={17} /> : <X size={17} />}
        </button>
      </div>
      {hint && <small role="status">{hint}</small>}
      {phase === "ready" && !hint && (
        <small>
          {en
            ? "Review the transcript before sending."
            : "Periksa transkrip sebelum mengirim."}
        </small>
      )}
    </div>
  );
  return { take, panel, busy, button: phase === "idle" ? button : null, clear };
}
