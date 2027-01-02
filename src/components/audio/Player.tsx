"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  AudioLines,
  Check,
  ChevronDown,
  Disc3,
  FilePlus2,
  Mic,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePreferences } from "../PreferencesProvider";
import { command, matches, timeLabel, type Track } from "@/lib/audio/commands";
import { metadata } from "@/lib/audio/library";
import { useAssistant } from "./useAssistant";
import type { AgentSettings } from "@/lib/ai/chat";
import {
  notify,
  preview,
  setSession,
  silence,
  useAudioSession,
} from "./session";
import s from "./Audio.module.css";

const catalog: Track[] = [
  { title: "Orbit", artist: "PAP / Sound", url: "/audio/orbit.mp3" },
  { title: "Senja", artist: "PAP / Sound", url: "/audio/senja.mp3" },
];
function IconButton({
  label,
  children,
  onClick,
  primary = false,
}: {
  label: string;
  children: ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={primary ? s.play : s.icon}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
export default function Player({ settings }: { settings: AgentSettings }) {
  const { en } = usePreferences();
  const {
    view,
    wake,
    playing,
    speaking,
    recording,
    preview: reviewing,
  } = useAudioSession();
  const path = usePathname();
  const [tracks, setTracks] = useState(catalog);
  const [index, setIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [volume, setVolume] = useState(0.65);
  const [muted, setMuted] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [deviceVolume, setDeviceVolume] = useState(false);
  const media = useRef<HTMLAudioElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const local = useRef(new Set<string>());
  const selected = useRef(0);
  const request = useRef(0);
  const current = tracks[index];
  const mini = view === "mini";
  const enabled = wake !== "off";
  const filtered = tracks
    .map((track, i) => ({ track, i }))
    .filter(({ track }) => matches(track, query));
  const suspended = useAssistant(en, execute);
  const fallback = en ? "On this device" : "Di perangkat ini";
  const unavailable = en
    ? "Unable to play this audio. Try another file."
    : "Audio tidak bisa diputar. Coba berkas lain.";
  const label = en ? "Music & voice assistant" : "Musik & asisten suara";

  function changeVolume(level: number) {
    const v = Math.min(1, Math.max(0, level));
    setMuted(false);
    setVolume(v);
    if (deviceVolume)
      notify(
        en
          ? "Use your device volume keys."
          : "Gunakan tombol volume perangkat.",
      );
  }
  function pause() {
    ++request.current;
    media.current?.pause();
    setLoading(false);
  }
  async function play(i = selected.current) {
    const audio = media.current;
    if (!audio) return;
    if (recording) {
      notify(en ? "Finish recording first." : "Selesaikan rekaman dahulu.");
      return;
    }
    preview();
    silence();
    const attempt = ++request.current;
    if (i !== selected.current || !audio.getAttribute("src") || audio.error) {
      audio.src = tracks[i].url;
      selected.current = i;
      setIndex(i);
      setPosition(0);
      setDuration(0);
    }
    setLoading(true);
    try {
      await audio.play();
    } catch (error) {
      if (request.current !== attempt) return;
      if (error instanceof Error && error.name === "NotAllowedError") {
        setSession({ view: "full" });
        notify(
          en
            ? "Press Play to allow browser audio."
            : "Tekan Putar untuk mengizinkan audio browser.",
        );
      } else notify(unavailable, true);
    } finally {
      if (request.current === attempt) setLoading(false);
    }
  }
  function step(delta: number) {
    void play((selected.current + tracks.length + delta) % tracks.length);
  }
  async function add(files: File[]) {
    const valid = files.filter(
      (f) =>
        f.size > 0 &&
        f.size <= 100 * 1024 * 1024 &&
        (f.type
          ? !!media.current?.canPlayType(f.type)
          : /\.(mp3|m4a|wav|ogg|opus|flac|aac)$/i.test(f.name)),
    );
    const batch = valid.slice(0, Math.max(0, 50 - local.current.size));
    if (batch.length !== files.length)
      notify(
        en
          ? "Some files skipped. Up to 50 playable files, 100 MB each."
          : "Sebagian dilewati. Maks. 50 audio yang didukung, 100 MB per berkas.",
        true,
      );
    if (!batch.length) return;
    try {
      const added: Track[] = [];
      for (const file of batch) {
        const tags = await metadata(file);
        if (!media.current || local.current.size >= 50) break;
        const url = URL.createObjectURL(file);
        local.current.add(url);
        added.push({ ...tags, url });
      }
      setQuery("");
      setTracks((prev) => [...prev, ...added]);
      if (batch.length === files.length)
        notify(
          en
            ? "Added to this tab. Nothing uploaded."
            : "Ditambahkan ke tab ini tanpa unggahan.",
        );
    } catch {
      notify(unavailable, true);
    }
  }
  function close(focus = true) {
    setSession({ view: "closed" });
    if (focus)
      document
        .querySelector<HTMLButtonElement>("[data-music-trigger]")
        ?.focus({ preventScroll: true });
  }
  function toggleWake() {
    setSession({ wake: enabled ? "off" : "starting" });
    if (enabled)
      notify(en ? "Voice assistant off." : "Asisten suara nonaktif.");
  }
  async function execute(raw: string) {
    const action = command(raw);
    switch (action.kind) {
      case "off":
        toggleWake();
        return;
      case "open":
        setSession({ view: "full" });
        return;
      case "play":
      case "search": {
        const match = tracks.findIndex((t) => matches(t, action.query));
        setQuery(action.query);
        if (action.kind === "search" || match < 0) {
          setSession({ view: "full" });
          if (match < 0)
            notify(
              en
                ? "Song not found in your library."
                : "Lagu tidak ditemukan di koleksi.",
            );
        } else {
          if (view === "closed") setSession({ view: "mini" });
          void play(action.query ? match : selected.current);
        }
        return;
      }
      case "pause":
        pause();
        notify(en ? "Music paused" : "Musik dijeda");
        return;
      case "prev":
        step(-1);
        return;
      case "next":
        step(1);
        return;
      case "mute":
        setMuted(action.value);
        notify(
          action.value
            ? en
              ? "Muted"
              : "Suara mati"
            : en
              ? "Sound on"
              : "Suara aktif",
        );
        return;
      case "volume": {
        const v = action.value ?? volume + (action.delta ?? 0);
        changeVolume(v);
        if (!deviceVolume)
          notify(
            "Volume " + Math.round(Math.max(0, Math.min(1, v)) * 100) + "%",
          );
        return;
      }
      case "ask": {
        close(false);
        setSession({ notice: undefined });
        window.dispatchEvent(new Event("pap:ask"));
        try {
          const { askByVoice } = await import("../ai/store");
          if (!askByVoice(action.text, en, settings))
            notify(
              en
                ? "Check the open chat and draft before asking again."
                : "Periksa mode chat dan draf sebelum bertanya lagi.",
            );
        } catch {
          notify(en ? "Could not open chat." : "Chat gagal dibuka.", true);
        }
      }
    }
  }

  useEffect(() => {
    const urls = local.current;
    const audio = media.current!;
    const hide = () => {
      if (document.hidden) {
        silence();
        preview();
        setSession({ wake: "off" });
      }
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      audio.pause();
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
      silence();
      setSession({ wake: "off", playing: false });
    };
  }, []);
  useEffect(() => {
    const a = media.current!;
    const target =
      speaking || recording || reviewing || wake === "listening"
        ? volume * 0.14
        : volume;
    try {
      a.volume = target;
    } catch {}
    const fixed = Math.abs(a.volume - target) > 0.01;
    a.muted = muted || recording || reviewing || (fixed && !!speaking);
    const t = window.setTimeout(() => setDeviceVolume(fixed), 0);
    return () => clearTimeout(t);
  }, [speaking, recording, reviewing, wake, volume, muted]);
  useEffect(() => {
    if (view === "closed") return;
    const outside = (e: Event) => {
      if (
        e.target instanceof Element &&
        !dialog.current?.contains(e.target) &&
        !e.target.closest("[data-audio-toast]") &&
        !e.target.closest("[data-music-trigger]") &&
        !mini
      )
        close(false);
    };
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    }
    document.addEventListener("keydown", escape, true);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    dialog.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", escape, true);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [view, mini]);
  useEffect(() => {
    setSession({ view: "closed" });
  }, [path]);

  const togglePlay = (
    <IconButton
      label={
        playing || loading ? (en ? "Pause" : "Jeda") : en ? "Play" : "Putar"
      }
      primary
      onClick={() => (playing || loading ? pause() : void play())}
    >
      {playing || loading ? (
        <Pause fill="currentColor" size={19} />
      ) : (
        <Play fill="currentColor" size={19} />
      )}
    </IconButton>
  );
  const skip = (
    <IconButton
      label={en ? "Next song" : "Lagu berikutnya"}
      onClick={() => step(1)}
    >
      <SkipForward fill="currentColor" size={17} />
    </IconButton>
  );
  const dismiss = (
    <IconButton
      label={en ? "Close player" : "Tutup pemutar"}
      onClick={() => close()}
    >
      <X size={18} />
    </IconButton>
  );
  const info = (
    <>
      <span className={s.cover} data-track={index % 3}>
        <Disc3 size={mini ? 20 : 32} />
      </span>
      <span className={s.info}>
        <b>{current.title}</b>
        <span>
          {loading ? (en ? "Loading…" : "Memuat…") : current.artist || fallback}
        </span>
      </span>
    </>
  );
  return (
    <>
      <audio
        ref={media}
        preload="none"
        data-pap-player=""
        onPlaying={() => {
          setSession({ playing: true });
          setLoading(false);
          if (view === "closed")
            notify(
              (en ? "Playing · " : "Memutar · ") +
                tracks[selected.current].title,
            );
        }}
        onPause={() => setSession({ playing: false })}
        onEnded={() => step(1)}
        onError={() => {
          setLoading(false);
          setSession({ playing: false });
          notify(unavailable, true);
        }}
        onTimeUpdate={(e) => {
          if (view === "full") setPosition(e.currentTarget.currentTime);
        }}
        onDurationChange={(e) =>
          setDuration(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0,
          )
        }
      />
      {view !== "closed" && (
        <div
          id="pap-audio"
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          ref={dialog}
          data-mini={mini}
          data-ai={path === "/ai"}
          className={s.deck}
        >
          {mini ? (
            <div className={s.line}>
              <button
                className={s.expand}
                type="button"
                aria-label={en ? "Expand player" : "Perluas pemutar"}
                onClick={() => setSession({ view: "full" })}
              >
                {info}
              </button>
              {togglePlay}
              {skip}
              {dismiss}
            </div>
          ) : (
            <>
              <div className={s.heading}>
                <AudioLines size={18} />
                <strong>{en ? "Now playing" : "Pemutar musik"}</strong>
                <IconButton
                  label={en ? "Mini player" : "Pemutar mini"}
                  onClick={() => setSession({ view: "mini" })}
                >
                  <ChevronDown size={19} />
                </IconButton>
                {dismiss}
              </div>
              <div className={s.line}>
                {info}
                <IconButton
                  label={en ? "Previous song" : "Lagu sebelumnya"}
                  onClick={() => step(-1)}
                >
                  <SkipBack fill="currentColor" size={17} />
                </IconButton>
                {togglePlay}
                {skip}
              </div>
              <div className={s.timeline}>
                <time>{timeLabel(position)}</time>
                <input
                  type="range"
                  aria-label={en ? "Playback position" : "Posisi lagu"}
                  aria-valuetext={timeLabel(position)}
                  min={0}
                  max={duration || 1}
                  step=".1"
                  value={Math.min(duration, position)}
                  disabled={!duration}
                  onChange={(e) => {
                    media.current!.currentTime = Number(e.target.value);
                    setPosition(Number(e.target.value));
                  }}
                />
                <time>{duration ? timeLabel(duration) : "–:––"}</time>
              </div>
              <div className={s.line}>
                <IconButton
                  label={
                    muted
                      ? en
                        ? "Unmute"
                        : "Aktifkan suara"
                      : en
                        ? "Mute"
                        : "Bisukan"
                  }
                  onClick={() => setMuted(!muted)}
                >
                  {muted || !volume ? (
                    <VolumeX size={18} />
                  ) : (
                    <Volume2 size={18} />
                  )}
                </IconButton>
                {deviceVolume ? (
                  <span className={s.device}>
                    {en ? "Device volume" : "Volume perangkat"}
                  </span>
                ) : (
                  <input
                    type="range"
                    aria-label="Volume"
                    min="0"
                    max="100"
                    value={muted ? 0 : Math.round(volume * 100)}
                    onChange={(e) => changeVolume(Number(e.target.value) / 100)}
                  />
                )}
                <button
                  type="button"
                  className={s.add}
                  onClick={() => input.current?.click()}
                >
                  <FilePlus2 size={16} />
                  {en ? "Add music" : "Tambah lagu"}
                </button>
                <input
                  type="file"
                  hidden
                  multiple
                  accept="audio/*"
                  ref={input}
                  onChange={(e) => {
                    void add(Array.from(e.target.files || []));
                    e.target.value = "";
                  }}
                />
              </div>
              <label className={s.search}>
                <Search size={16} />
                <input
                  type="search"
                  aria-label={en ? "Title or artist" : "Judul atau penyanyi"}
                  placeholder={
                    en ? "Search title or artist" : "Cari judul atau penyanyi"
                  }
                  value={query}
                  maxLength={120}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <div className={s.results}>
                {filtered.map(({ track, i }) => (
                  <button
                    type="button"
                    key={track.url}
                    aria-current={i === index}
                    onClick={() => void play(i)}
                  >
                    <span>{track.title}</span>
                    <small>{track.artist || fallback}</small>
                    {i === index && playing ? (
                      <AudioLines size={16} />
                    ) : i === index ? (
                      <Check size={16} />
                    ) : (
                      <Play size={14} />
                    )}
                  </button>
                ))}
                {!filtered.length && (
                  <p>
                    {en
                      ? "No match. Add a song from your device."
                      : "Tidak ditemukan. Tambah lagu dari perangkat."}
                  </p>
                )}
              </div>
              <div className={s.wake}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={toggleWake}
                >
                  <Mic size={17} />
                  Oke Pieter{" "}
                  <span>
                    {!enabled
                      ? en
                        ? "Off"
                        : "Mati"
                      : suspended
                        ? en
                          ? "Paused"
                          : "Dijeda"
                        : wake === "starting"
                          ? "…"
                          : wake === "listening"
                            ? en
                              ? "Listening"
                              : "Mendengar"
                            : en
                              ? "On"
                              : "Aktif"}
                  </span>
                  <i />
                </button>
                <p>
                  {enabled
                    ? en
                      ? "Try “Oke Pieter, play Orbit” or “Oke Pieter, who is Pieter?”"
                      : "Coba “Oke Pieter, putar Senja” atau “Oke Pieter, siapa Pieter?”"
                    : en
                      ? "Your browser may process audio online while listening. Turns off when you leave this tab."
                      : "Saat aktif, browser bisa memproses suara secara daring. Asisten mati saat tab ditinggalkan."}
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
