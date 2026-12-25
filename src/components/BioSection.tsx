"use client";
import { usePreferences } from "./PreferencesProvider";
import { SectionArt } from "./SectionArt";
import { school } from "@/data/experience";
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
              ? `Before I wrote code, I studied ${school[1][3]} at ${school[1][4]}. Reading technical drawings taught me to trace how one part affects the next.`
              : `Sebelum menulis kode, saya belajar ${school[1][2]} di ${school[1][4]}. Saat membaca gambar teknik, saya suka menelusuri bagaimana satu komponen mesin memengaruhi komponen lainnya.`}
          </p>
          <p>
            {en
              ? "I bring that curiosity to systems analysis and UI/UX design. For Klik Kantin, my team and I built a way for students to order food from different stalls and collect it with a QR ticket."
              : "Rasa ingin tahu itu saya bawa ke analisis sistem dan desain UI/UX. Di proyek Klik Kantin, misalnya, saya bersama tim membuat aplikasi agar mahasiswa bisa memesan makanan dari berbagai stan dan mengambilnya dengan tiket QR."}
          </p>
        </div>
      </div>
    </section>
  );
}
