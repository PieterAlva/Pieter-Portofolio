"use client";
import { useEffect, useEffectEvent } from "react";
import { wakeCommand } from "@/lib/audio/commands";
import {
  recognition,
  release,
  notify,
  setSession,
  speechError,
  useAudioSession,
  type Recognizer,
} from "./session";

export function useAssistant(en: boolean, dispatch: (value: string) => void) {
  const { wake, speaking, recording, preview } = useAudioSession();
  const enabled = wake !== "off";
  const suspended = !!speaking || recording || preview;
  const run = useEffectEvent(dispatch);
  useEffect(() => {
    if (!enabled || suspended) return;
    let disposed = false,
      armed = false;
    let engine: Recognizer | undefined;
    let stream: MediaStream | undefined;
    let timeout = 0,
      restart = 0,
      attempts = 0;
    function clear() {
      window.clearTimeout(timeout);
      window.clearTimeout(restart);
      release(engine);
      engine = undefined;
      stream?.getTracks().forEach((track) => track.stop());
      stream = undefined;
    }
    function disable(code?: string) {
      disposed = true;
      clear();
      setSession({ wake: "off" });
      if (code) notify(speechError(code, en), true);
    }
    async function start() {
      if (disposed || document.hidden) return;
      try {
        const r = recognition(en);
        if (!r) {
          disable("unsupported");
          return;
        }
        if (!stream) {
          const mic = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true },
          });
          if (disposed || document.hidden) {
            mic.getTracks().forEach((track) => track.stop());
            return;
          }
          stream = mic;
          stream.getAudioTracks()[0].onended = () => disable("audio-capture");
        }
        engine = r;
        let started = performance.now();
        r.onstart = () => {
          started = performance.now();
          setSession({ wake: armed ? "listening" : "waiting" });
        };
        r.onresult = (e) => {
          if (disposed || engine !== r) return;
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const result = e.results[i];
            if (!result.isFinal) continue;
            const text = wakeCommand(result[0].transcript, armed);
            if (text === null) continue;
            window.clearTimeout(timeout);
            if (!text) {
              armed = true;
              setSession({ wake: "listening" });
              notify(
                en ? "Listening for a command…" : "Silakan beri perintah…",
              );
              timeout = window.setTimeout(() => {
                armed = false;
                setSession({ wake: "waiting" });
              }, 8000);
              continue;
            }
            armed = false;
            setSession({ wake: "waiting" });
            run(text);
            break;
          }
        };
        r.onerror = (e) => {
          if (e.error !== "no-speech") disable(e.error);
        };
        r.onend = () => {
          if (disposed || engine !== r) return;
          engine = undefined;
          attempts = performance.now() - started < 1500 ? attempts + 1 : 0;
          if (attempts > 2) {
            disable("no-speech");
            return;
          }
          restart = window.setTimeout(start, 450 + attempts * 500);
        };
        r.start(stream.getAudioTracks()[0]);
      } catch (error) {
        if (!disposed)
          disable(error instanceof Error ? error.name : "unavailable");
      }
    }
    void start();
    return () => {
      disposed = true;
      clear();
    };
  }, [enabled, en, suspended]);
  return suspended;
}
