"use client";
import { useSyncExternalStore } from "react";
import { spokenText } from "@/lib/audio/commands";

type Session = {
  view: "closed" | "mini" | "full";
  wake: "off" | "starting" | "waiting" | "listening";
  recording: boolean;
  speaking: string;
  reading: boolean;
  preview: boolean;
  playing: boolean;
  notice?: { message: string; error: boolean };
};
const initial: Session = {
  view: "closed",
  wake: "off",
  recording: false,
  speaking: "",
  reading: false,
  preview: false,
  playing: false,
};
let state = initial;
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function useAudioSession() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initial,
  );
}
export function setSession(change: Partial<Session>) {
  state = { ...state, ...change };
  listeners.forEach((fn) => fn());
}
export function notify(message: string, error = false) {
  if (state.notice?.message !== message)
    setSession({ notice: { message, error } });
}

type RecognitionResult = {
  results: SpeechRecognitionResultList;
  resultIndex: number;
};
export type Recognizer = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(track?: MediaStreamTrack): void;
  stop(): void;
  abort(): void;
  onstart: (() => void) | null;
  onresult: ((e: RecognitionResult) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};
type Engine = new () => Recognizer;
export function recognition(en: boolean) {
  const w = window as Window & {
    SpeechRecognition?: Engine;
    webkitSpeechRecognition?: Engine;
  };
  const Engine = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Engine) return;
  const recognizer = new Engine();
  recognizer.lang = en ? "en-US" : "id-ID";
  recognizer.continuous = true;
  recognizer.interimResults = true;
  return recognizer;
}
export function release(r?: Recognizer) {
  if (!r) return;
  r.onstart = r.onresult = r.onend = r.onerror = null;
  try {
    r.abort();
  } catch {}
}
export function speechError(code: string, en: boolean) {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
    case "NotAllowedError":
    case "SecurityError":
      return en
        ? "Allow microphone and speech access in site settings."
        : "Izinkan mikrofon dan pengenalan suara di pengaturan situs.";
    case "network":
      return en
        ? "Speech service unreachable. Check your connection."
        : "Layanan suara tidak terjangkau. Periksa koneksi.";
    case "unsupported":
      return en
        ? "Speech recognition unavailable here. Try Chrome or type instead."
        : "Pengenalan suara tidak tersedia. Gunakan Chrome atau ketik pesan.";
    case "no-speech":
      return en
        ? "No speech detected. Try again."
        : "Suara tidak terdeteksi. Coba lagi.";
    default:
      return en
        ? "Microphone or speech service unavailable."
        : "Mikrofon atau layanan suara tidak tersedia.";
  }
}

let current: SpeechSynthesisUtterance | undefined;
export function silence() {
  if (current) {
    current = undefined;
    window.speechSynthesis?.cancel();
  }
  if (state.speaking) setSession({ speaking: "" });
}
export function readAnswer(text: string, id: string, en: boolean) {
  silence();
  if (state.recording || state.preview || document.hidden) return;
  const clean = spokenText(text);
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance || !clean) {
    notify(
      en
        ? "This response cannot be read aloud here."
        : "Jawaban tidak dapat dibacakan di sini.",
      true,
    );
    return;
  }
  const lang = en ? "en-US" : "id-ID";
  const voices = synth
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  const voice = voices.find((v) => v.localService) ?? voices[0];
  const chunks = clean.match(/.{1,175}(?:[.!?]\s|\s|$)|.{1,175}/gu) ?? [];
  setSession({ speaking: id });
  function next() {
    const line = chunks.shift();
    if (!line) {
      current = undefined;
      setSession({ speaking: "" });
      return;
    }
    const speech = new SpeechSynthesisUtterance(line);
    current = speech;
    speech.lang = lang;
    if (voice) speech.voice = voice;
    speech.onend = () => {
      if (current === speech) next();
    };
    function failed() {
      if (current !== speech) return;
      silence();
      notify(
        en
          ? "Unable to speak. Check installed voices."
          : "Gagal membaca. Periksa suara di perangkat.",
        true,
      );
    }
    speech.onerror = failed;
    try {
      synth.speak(speech);
    } catch {
      failed();
    }
  }
  next();
}

let clip: HTMLAudioElement | undefined;
export function preview(element?: HTMLAudioElement) {
  if (clip && clip !== element) clip.pause();
  clip = element;
  if (element) silence();
  setSession({ preview: !!element });
}
export function finishPreview(element: HTMLAudioElement) {
  if (clip === element) preview();
}
