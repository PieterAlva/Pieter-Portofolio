"use client";
import { useEffect, useState } from "react";
import { CircleAlert, AudioLines, X } from "lucide-react";
import { setSession, useAudioSession } from "./session";
import { usePreferences } from "../PreferencesProvider";
import s from "./Audio.module.css";

export function Notice() {
  const { notice, view } = useAudioSession();
  const { en } = usePreferences();
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!notice || hold) return;
    const timer = window.setTimeout(
      () => setSession({ notice: undefined }),
      notice.error ? 6500 : 3400,
    );
    return () => clearTimeout(timer);
  }, [notice, hold]);
  return (
    <div
      className={s.notifications}
      data-over-player={view !== "closed"}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {notice && (
        <div
          key={notice.message}
          data-audio-toast=""
          className={s.toast}
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          {notice.error ? <CircleAlert size={19} /> : <AudioLines size={19} />}
          <span>{notice.message}</span>
          <button
            type="button"
            onClick={() => {
              setHold(false);
              setSession({ notice: undefined });
            }}
            aria-label={en ? "Dismiss" : "Tutup notifikasi"}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
