"use client";
import Image from "next/image";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { contact } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { Socials } from "./BrandIcons";
import { OrbitBackdrop } from "./OrbitBackdrop";
import { resetPointer, trackPointer } from "./pointerMotion";

function OrbitDecorations() {
  return (
    <div className="sky" aria-hidden>
      <svg className="planet" viewBox="0 0 120 96" fill="none">
        <defs>
          <radialGradient id="sunlit" cx="29%" cy="22%" r="78%">
            <stop stopColor="#fff7ce" />
            <stop offset=".48" stopColor="#ffc250" />
            <stop offset=".82" stopColor="#ef810e" />
            <stop offset="1" stopColor="#a9440b" />
          </radialGradient>
        </defs>
        <g transform="rotate(-26 60 48)">
          <ellipse
            cx="60"
            cy="48"
            rx="54"
            ry="11"
            stroke="var(--accent)"
            strokeWidth="4"
          />
          <circle cx="60" cy="48" r="32" fill="url(#sunlit)" />
          <path
            d="M28 48Q60 58 92 48L90 60Q60 72 30 60Z"
            fill="#9c3800"
            opacity=".38"
          />
          <path d="M6 48a54 11 0 0 0 108 0" stroke="#ffce68" strokeWidth="5" />
          <path d="M10 49Q35 64 92 56" stroke="#fff4c7" strokeWidth="2" />
        </g>
      </svg>
      <svg className="comet" viewBox="0 0 140 140" fill="currentColor">
        <path d="M136 4Q114 76 42 115L32 104Q102 78 136 4Z" />
        <path
          d="M139 47Q117 95 62 121Q117 86 139 47ZM102 29Q84 71 31 88Q79 64 102 29Z"
          opacity=".65"
        />
        <path
          d="m31 77 9 19 22 3-16 15 4 21-19-10-19 10 4-21L1 99l21-3Z"
          stroke="var(--bg)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Portrait() {
  return (
    <figure className="profile">
      <div className="frame">
        <div className="portrait">
          <svg width="0" height="0" aria-hidden>
            <defs>
              {/* Remove just the blue studio background, keeping the original portrait. */}
              <filter id="studio" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 7 -7 2.7 0"
                />
                <feMorphology operator="erode" radius="1" />
                <feGaussianBlur stdDeviation=".55" result="mask" />
                <feComposite in="SourceGraphic" in2="mask" operator="in" />
              </filter>
            </defs>
          </svg>
          <Image
            src="/images/pieter-profile.jpg"
            width={432}
            height={432}
            alt="Pieter Alva Pradana"
            preload
            unoptimized
          />
        </div>
        <svg
          className="frame-marks"
          aria-hidden
          viewBox="0 0 460 460"
          fill="none"
        >
          <circle
            cx="230"
            cy="230"
            r="222"
            stroke="currentColor"
            opacity=".25"
          />
          <g
            className="sweep"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <circle
              cx="230"
              cy="230"
              r="222"
              pathLength="360"
              strokeDasharray="66 114"
              strokeDashoffset="54"
            />
            <circle className="orbit-light" cx="452" cy="230" r="5" />
            <circle className="orbit-light" cx="8" cy="230" r="5" />
          </g>
        </svg>
        <svg
          className="code-mark"
          viewBox="0 0 100 72"
          aria-hidden
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m27 18-20 18 20 18M73 18l20 18-20 18M58 7 42 65" />
        </svg>
        <svg
          className="signature-mark"
          aria-hidden
          viewBox="0 0 64 64"
          fill="currentColor"
        >
          <path d="M32 0C35 24 40 29 64 32 40 35 35 40 32 64 29 40 24 35 0 32 24 29 29 24 32 0" />
        </svg>
      </div>
      <OrbitDecorations />
      <figcaption>
        <MapPin size={17} />
        Surakarta, Indonesia
      </figcaption>
    </figure>
  );
}
export function HeroSection() {
  const { en } = usePreferences();
  return (
    <section
      id="core-sys"
      className="hero"
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
    >
      <OrbitBackdrop />
      <div className="wrap hero-layout">
        <div className="introduction">
          <p className="eyebrow">{en ? "Hi, I’m" : "Halo, saya"}</p>
          <h1>
            <span className="name-line">Pieter Alva</span>{" "}
            <span className="name-line">
              Pradana<span>.</span>
              <svg aria-hidden viewBox="0 0 320 20" fill="none">
                <path
                  d="M5 16 Q122 -4 315 10 Q172 7 79 17"
                  stroke="var(--accent)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength="1"
                />
              </svg>
            </span>
          </h1>
          <p className="profession">
            Frontend Developer <span>&amp;</span> Web Designer
          </p>
        </div>
        <Portrait />
        <div className="hero-info">
          <p className="summary">
            {en
              ? "I study Software Engineering at Universitas Pignatelli Triputra Surakarta. I enjoy designing interfaces and building web and mobile apps that make everyday tasks easier."
              : "Saya mahasiswa Rekayasa Perangkat Lunak di Universitas Pignatelli Triputra Surakarta. Saya senang merancang antarmuka dan mengembangkan aplikasi web maupun mobile yang mudah digunakan dan membantu menyelesaikan kebutuhan sehari-hari."}
          </p>
          <div className="buttons">
            <a className="btn" href="#project-archive">
              {en ? "View projects" : "Lihat Proyek"}
              <ArrowDownRight />
            </a>
            <a className="btn outline" href={contact.cvUrl} download>
              {en ? "Download CV" : "Unduh CV"}
              <Download />
            </a>
          </div>
          <Socials />
        </div>
      </div>
    </section>
  );
}
