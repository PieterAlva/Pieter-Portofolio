"use client";
import { usePreferences } from "./PreferencesProvider";
import { SectionArt } from "./SectionArt";
import { profile } from "@/data/portfolio";
export function BioSection() {
  const { en } = usePreferences();
  return (
    <section id="bio-data" className="band">
      <div className="wrap section split">
        <div>
          <h2>
            {en ? "About me" : "Tentang saya"}
            <span>.</span>
          </h2>
          <SectionArt scene="bio" />
        </div>
        <div className="bio">
          <p>
            {en
              ? `I’m ${profile.name} (${profile.initials}), a frontend developer and web designer based in Surakarta, Indonesia.`
              : `Saya ${profile.name} (${profile.initials}), frontend developer dan web designer di Surakarta, Indonesia.`}
          </p>
          <p>
            {en
              ? "Before I wrote code, I learned to read mechanical drawings at SMK Katolik Santo Mikael Surakarta. I liked tracing how one part affected the next."
              : "Sebelum menulis kode, saya belajar membaca gambar teknik di SMK Katolik Santo Mikael Surakarta. Saya suka menelusuri bagaimana satu komponen mesin memengaruhi komponen lainnya."}
          </p>
          <p>
            {en
              ? "I bring that curiosity to my Software Engineering degree at Universitas Pignatelli Triputra Surakarta. Whether working alone or with a team, I start with what people need to do, map out the steps and turn them into interfaces for the web and mobile."
              : "Di program S1 Rekayasa Perangkat Lunak Universitas Pignatelli Triputra Surakarta, rasa ingin tahu itu terbawa saat saya menganalisis sistem. Baik sendiri maupun bersama tim, saya mulai dari kebutuhan pengguna, memetakan alurnya, lalu merancang dan membangun antarmuka web atau aplikasi mobile."}
          </p>
          <p>
            {en
              ? `My official portfolio is at `
              : `Portofolio resmi ${profile.name} tersedia di `}
            <a className="portfolio-url" href={profile.url}>
              {new URL(profile.url).hostname}
            </a>
            {en ? ". Browse my " : ". Lihat "}
            <a className="portfolio-url" href="#project-archive">
              {en ? "projects" : "proyek saya"}
            </a>
            {en ? " or " : " atau "}
            <a className="portfolio-url" href="#comms">
              {en ? "get in touch" : "hubungi saya"}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
