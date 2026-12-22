"use client";
import { usePreferences } from "./PreferencesProvider";

const work = [
  [
    "Sep – Des 2026",
    "Sep – Dec 2026",
    "Staf mahasiswa laboratorium komputer",
    "Computer lab student assistant",
    "Universitas Pignatelli Triputra Surakarta",
  ],
  [
    "Jul – Sep 2023",
    "Jul – Sep 2023",
    "Operator magang",
    "Operator intern",
    "PT ATMI Indonesian–German Institute, Surakarta",
  ],
  ["", "", "Operator bengkel motor", "Motorcycle workshop operator", ""],
];
const school = [
  [
    "2024 – Sekarang",
    "2024 – Present",
    "S1 Rekayasa Perangkat Lunak",
    "Bachelor’s in Software Engineering",
    "Universitas Pignatelli Triputra Surakarta",
  ],
  [
    "2021 – 2024",
    "2021 – 2024",
    "Teknik Mesin",
    "Mechanical Engineering",
    "SMK Katolik Santo Mikael Surakarta",
  ],
];
const organizations = [
  [
    "Ketua Campus Ministry, SMK Katolik Santo Mikael",
    "Campus Ministry chair, SMK Katolik Santo Mikael",
  ],
  [
    "Anggota Divisi Eksternal BEM",
    "External affairs member, Student Executive Board",
  ],
  [
    "Anggota Humas KMK Santo Pignatelli",
    "Public relations member, KMK Santo Pignatelli",
  ],
  ["Sie Perlengkapan UKM Badminton", "Equipment committee, Badminton Club"],
  ["Panitia OVISKA", "OVISKA committee"],
  ["Panitia seminar dan rekoleksi KMK", "KMK seminar and retreat committee"],
];
export function EducationTimelineSection() {
  const { en } = usePreferences();
  return (
    <>
      {[work, school].map((rows, i) => (
        <section
          className="section wrap split timeline"
          key={i}
          id={i ? "education" : "experience"}
        >
          <h2>
            {i
              ? en
                ? "Education"
                : "Pendidikan"
              : en
                ? "Experience"
                : "Pengalaman"}
            <span>.</span>
          </h2>
          <div>
            {rows.map(([period, dates, id, english, place]) => (
              <article key={id}>
                {period && <small>{en ? dates : period}</small>}
                <h3>{en ? english : id}</h3>
                {place && <p>{place}</p>}
              </article>
            ))}
            {!i && (
              <article>
                <small>{en ? "2022 – Present" : "2022 – Sekarang"}</small>
                <h3>
                  {en
                    ? "Organizations & committees"
                    : "Organisasi & kepanitiaan"}
                </h3>
                <ul>
                  {organizations.map(([id, english]) => (
                    <li key={id}>{en ? english : id}</li>
                  ))}
                </ul>
              </article>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
