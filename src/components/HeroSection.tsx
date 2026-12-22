"use client";
import Image from "next/image";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { contact } from "@/data/portfolio";
import { usePreferences } from "./PreferencesProvider";
import { Socials } from "./BrandIcons";

export function HeroSection() {
  const { en } = usePreferences();
  return (
    <section id="core-sys" className="hero wrap">
      <div className="introduction">
        <p className="eyebrow">{en ? "Hi, I’m" : "Halo, saya"}</p>
        <h1>
          Pieter Alva
          <br />
          Pradana<span>.</span>
        </h1>
        <p className="profession">
          Frontend Developer <span>&amp;</span> Web Designer
        </p>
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
      <figure>
        <div className="portrait">
          <svg width="0" height="0" aria-hidden>
            <defs>
              {/* Key only the solid blue studio backdrop. Keep the source photo intact. */}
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
          className="spark"
          viewBox="0 0 84 84"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          aria-hidden
        >
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + i * 22.5 + " 42 42)"}
              d="M42 1v82"
            />
          ))}
        </svg>
        <figcaption>
          <MapPin size={17} />
          Surakarta, Indonesia
        </figcaption>
      </figure>
    </section>
  );
}
