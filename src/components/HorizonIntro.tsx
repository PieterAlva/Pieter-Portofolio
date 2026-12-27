"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { PapPaths } from "./PapPaths";
import s from "./HorizonIntro.module.css";

// A fixed sky keeps the first server frame and the hydrated scene identical.
function Sky() {
  return (
    <div className={s.sky}>
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" fill="#ffcf79">
        <defs>
          <g id="pap-stars" stroke="#ffda92" strokeLinecap="round">
            <path d="M36 22h.1M69 194h.1M46 137h.1M134 93h.1M126 243h.1M208 156h.1M259 31h.1M174 51h.1M271 280h.1M338 181h.1M368 77h.1M346 97h.1M452 204h.1M470 256h.1M439 102h.1M481 52h.1M544 121h.1M568 24h.1M535 310h.1M342 13h.1M584 89h.1M172 174h.1M242 211h.1M396 268h.1" />
            <path strokeWidth="2" d="M102 142h.1M35 231h.1M210 82h.1M307 126h.1M378 221h.1M512 74h.1M567 197h.1" />
          </g>
          <path id="pap-glint" d="M0-7Q.6-.6 6 0Q.6.6 0 7Q-.6.6-6 0Q-.6-.6 0-7" />
        </defs>
        <g opacity=".57">
          <use href="#pap-stars" />
          <use href="#pap-stars" transform="translate(1200 335) rotate(180)" />
          <g className={s.far} opacity=".52">
            <use href="#pap-stars" transform="translate(30 430) rotate(-21)" />
            <use href="#pap-stars" transform="translate(650 340) rotate(-13)" />
            <use href="#pap-stars" transform="translate(80 26) scale(1.6 .55)" />
          </g>
        </g>
        <g className={s.glints}>
          <use href="#pap-glint" x="273" y="175" />
          <use href="#pap-glint" x="872" y="82" />
          <use href="#pap-glint" x="1068" y="226" />
          <use href="#pap-glint" x="449" y="91" />
        </g>
      </svg>
      <div className={s.horizon} />
    </div>
  );
}

// A comet's halo, tapered tail and tip travel together on one projected orbit.
const orbits = [
  [330, 81, -15], [271, 92, 19], [386, 54, -5],
];

function Orrery() {
  return (
    <svg className={s.orrery} viewBox="-400 -180 800 360" fill="none">
      <defs>
        <linearGradient id="pap-wire" x2="1" y2=".22">
          <stop stopColor="#ffce70" />
          <stop offset=".27" stopColor="#e48b21" stopOpacity=".26" />
          <stop offset=".68" stopColor="#ffb435" stopOpacity=".62" />
          <stop offset="1" stopColor="#fff0bb" />
        </linearGradient>
        <radialGradient id="pap-eclipse">
          <stop stopColor="#090808" />
          <stop offset=".76" stopColor="#100c08" />
          <stop offset=".95" stopColor="#261706" />
          <stop offset="1" stopColor="#674009" />
        </radialGradient>
      </defs>
      <g className={s.converge}>
        <g className={s.tracks}>
          {orbits.map(([rx, ry, angle]) => (
            <g key={rx} transform={`rotate(${angle})`}>
              <ellipse rx={rx} ry={ry} stroke="url(#pap-wire)" opacity=".72" />
              <ellipse rx={rx - 10} ry={ry - 6} stroke="#ffbf54" opacity=".19" strokeWidth=".65" />
              <g className={s.comet} stroke="#ffb22c" strokeLinecap="round">
                <ellipse rx={rx} ry={ry} pathLength="100" strokeWidth="7" strokeDasharray="0 89 11 0" opacity=".08" />
                <ellipse rx={rx} ry={ry} pathLength="100" strokeWidth="1.8" strokeDasharray="0 89 11 0" opacity=".65" />
                <ellipse rx={rx} ry={ry} pathLength="100" strokeWidth="2" strokeDasharray="0 96 4 0" stroke="#ffec9f" />
                <ellipse rx={rx} ry={ry} pathLength="100" strokeWidth="14" strokeDasharray=".01 99.99" opacity=".22" />
                <ellipse rx={rx} ry={ry} pathLength="100" strokeWidth="5" strokeDasharray=".01 99.99" stroke="#fffbdf" />
              </g>
            </g>
          ))}
        </g>
        <g stroke="#ffb63b">
          <circle className={s.wave} r="112" />
          <circle className={s.wave} r="112" />
          <circle r="132" strokeDasharray="1 7.64" opacity=".42" strokeWidth="4" />
          <circle r="124" strokeWidth=".7" opacity=".45" />
          <circle r="114" fill="url(#pap-eclipse)" stroke="url(#pap-wire)" strokeWidth="1.5" />
          <circle r="107" strokeWidth=".6" opacity=".42" />
          <path d="M-19-123q19-3 38 0M-19 123q19 3 38 0" stroke="#ffdb81" />
        </g>
        <g fill="#ffe9a4">
          <use href="#pap-glint" transform="translate(0 -124) scale(1.55)" />
          <use href="#pap-glint" y="124" />
          <circle cx="124" r="2.4" />
          <circle cx="-124" r="2.4" />
        </g>
      </g>
      <g className={s.dust} fill="#ffcf62">
        <path d="M-163-73h.1M-118-105h.1M-84-140h.1M-208-27h.1M-151 19h.1M-174 69h.1M-108 95h.1M-226 59h.1M-267 27h.1M-41-156h.1M-27 146h.1M-130-32h.1" />
        <path transform="rotate(168)" d="M-142-79h.1M-102-97h.1M-53-133h.1M-196-27h.1M-136 42h.1M-145 91h.1M-108 118h.1M-209 72h.1M-256 27h.1M-25-138h.1M-11 142h.1M-145-38h.1" />
      </g>
    </svg>
  );
}

function Signature() {
  return (
    <svg className={s.mark} viewBox="0 0 98 40">
      <defs>
        <linearGradient id="pap-silver" x2=".18" y2="1">
          <stop stopColor="#fff9e6" />
          <stop offset=".52" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c8bdac" />
        </linearGradient>
        <linearGradient id="pap-gold" x2=".15" y2="1">
          <stop stopColor="#fff4aa" />
          <stop offset=".48" stopColor="#ffc34e" />
          <stop offset="1" stopColor="#fa9107" />
        </linearGradient>
      </defs>
      <g className={s.ink}><PapPaths /></g>
      <g className={s.sheen}><PapPaths /></g>
    </svg>
  );
}

export function HorizonIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const intro = ref.current;
    if (!intro || done) return;
    const started = Number(root.dataset.papIntro);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let cancelled = false;

    function dismiss() {
      delete root.dataset.papIntro;
      setDone(true);
    }
    function skip(e: KeyboardEvent) {
      if (e.key === "Tab" || e.key === "Escape") dismiss();
    }
    function after(ms: number, callback: () => void) {
      timers.push(window.setTimeout(callback, Math.max(0, ms)));
    }

    // The document timeout is absolute, even when hydration starts very late.
    if (!Number.isFinite(started)) {
      after(0, dismiss);
    } else {
      const light = reduced || navigator.hardwareConcurrency <= 2;
      const portal = !light && "registerProperty" in CSS &&
        CSS.supports("mask-image", "radial-gradient(black, transparent)");
      const portrait = document.querySelector<HTMLImageElement>("#core-sys .portrait img");
      const ready = Promise.allSettled([document.fonts?.ready, portrait?.decode?.()]);
      let opening = false;
      const reveal = () => {
        if (cancelled || opening) return;
        opening = true;
        intro.dataset.exit = portal ? "portal" : "fade";
        after(reduced ? 160 : portal ? 910 : 710, dismiss);
      };
      ready.then(() => {
        if (cancelled || opening) return;
        intro.dataset.ready = "";
        // The sky starts at first paint. Leave the full text still for two
        // seconds after the last line finishes entering at 2.32s.
        const clock = intro.querySelector(`.${s.sky} svg`)?.getAnimations?.()[0];
        const elapsed = Number(clock?.currentTime ?? performance.now() - started);
        after((reduced ? 200 : 4400) - elapsed, reveal);
      });
      const elapsed = performance.now() - started;
      after((reduced ? 550 : 5000) - elapsed, reveal);
      after((reduced ? 850 : 5950) - elapsed, dismiss);
      window.addEventListener("keydown", skip);
      window.addEventListener("pagehide", dismiss);
    }
    return () => {
      cancelled = true;
      timers.forEach(id => clearTimeout(id));
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pagehide", dismiss);
    };
  }, [done]);

  if (done) return null;
  return (
    <div id="pap-intro" ref={ref} className={s.intro} lang="en" aria-hidden="true" data-nosnippet="">
      <Sky />
      <div className={s.stage}>
        <Orrery />
        <div className={s.core} />
        <div className={s.signature}><Signature /></div>
      </div>
      <div className={s.copy}>
        <div className={s.kicker}><div>BEYOND THE HORIZON</div></div>
        <div className={s.title}><div>Welcome to My <span>Portfolio</span></div></div>
        <div className={s.name}><div>{profile.name}</div></div>
        <div className={s.role}><div>{profile.profession}</div></div>
      </div>
      <div className={s.hold}>Preparing your experience...</div>
    </div>
  );
}
