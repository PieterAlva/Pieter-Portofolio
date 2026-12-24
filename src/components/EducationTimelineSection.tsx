"use client";
import { usePreferences } from "./PreferencesProvider";
import { work, school, organizations } from "@/data/experience";
import { SectionArt } from "./SectionArt";

function Timeline({ title, rows, scene }: {
  title: string;
  rows: string[][];
  scene: "work" | "school";
}) {
  const { en } = usePreferences();
  return (
    <div className="split timeline">
      <div>
        <h2>
          {title}
          <span>.</span>
        </h2>
        <SectionArt scene={scene} />
      </div>
      <div className="milestones">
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
        <Timeline title={en ? "Experience" : "Pengalaman"} rows={work} scene="work" />
        <div className="organizations split" id="organizations">
          <div className="organization-heading">
            <h2>
              {en ? "Organizations & committees" : "Organisasi & kepanitiaan"}
              <span>.</span>
            </h2>
            <SectionArt scene="community" />
          </div>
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
        <Timeline title={en ? "Education" : "Pendidikan"} rows={school} scene="school" />
      </section>
    </>
  );
}
