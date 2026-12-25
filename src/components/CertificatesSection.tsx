import type { CSSProperties } from "react";
import {
  BrainCircuit,
  CalendarCheck,
  PanelsTopLeft,
  Presentation,
  UsersRound,
} from "lucide-react";
import { siSap } from "simple-icons";
import { Mill, Toolpath } from "./EngineeringIcons";
import { Localized } from "./Localized";
import { OrbitBackdrop } from "./OrbitBackdrop";

function Sap() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d={siSap.path} />
    </svg>
  );
}

export const certificates = [
  ["Mesin Frais (Milling)", "Milling Machine Operation", Mill, "#56AEFF"],
  ["Mastercam", "Mastercam", Toolpath, "#ffab32"],
  ["UI/UX", "UI/UX", PanelsTopLeft, "#ed89bb"],
  ["Kecerdasan Buatan (AI)", "Artificial Intelligence (AI)", BrainCircuit, "#b796ff"],
  ["SAP", "SAP", Sap, "#4dbaff"],
  ["Seminar", "Seminars", Presentation, "#ff895e"],
  ["Kepanitiaan Acara", "Event Committees", CalendarCheck, "#75d595"],
  ["Organisasi", "Organizations", UsersRound, "#ffcc58"],
] as const;

export function CertificatesSection() {
  return (
    <section id="certificates" className="wrap section" aria-labelledby="cert-title">
      <div className="section-heading">
        <h2 id="cert-title">
          <Localized id="Sertifikat" en="Certificates" />
          <span>.</span>
        </h2>
        <OrbitBackdrop />
      </div>
      <ul className="certificates">
        {certificates.map(([id, en, Icon, color], index) => (
          <li
            key={id}
            style={{
              "--tint": color,
              "--phase": (index * 0.65 - 6) + "s",
            } as CSSProperties}
          >
            <span className="medal" aria-hidden="true">
              <Icon />
            </span>
            <Localized id={id} en={en} />
          </li>
        ))}
      </ul>
    </section>
  );
}
