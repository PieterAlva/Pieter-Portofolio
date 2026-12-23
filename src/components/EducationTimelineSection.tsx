"use client";
import { usePreferences } from "./PreferencesProvider";
import { work, school, organizations } from "@/data/experience";

function Timeline({ title, rows }: { title: string; rows: string[][] }) {
  const { en } = usePreferences();
  return (
    <div className="split timeline">
      <h2>
        {title}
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
      </div>
    </div>
  );
}
export function EducationTimelineSection() {
  const { en } = usePreferences();
  return (
    <>
      <section id="experience" className="wrap section">
        <Timeline title={en ? "Experience" : "Pengalaman"} rows={work} />
        <div className="organizations split">
          <h2>
            {en ? "Organizations & committees" : "Organisasi & kepanitiaan"}
            <span>.</span>
          </h2>
          <ul>
            {organizations.map(([date, id, english, place]) => (
              <li key={`${place}-${id}`}>
                <div>
                  <h3>{en ? english : id}</h3>
                  <p>{place}</p>
                </div>
                <small>{date}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="education" className="wrap section">
        <Timeline title={en ? "Education" : "Pendidikan"} rows={school} />
      </section>
    </>
  );
}
