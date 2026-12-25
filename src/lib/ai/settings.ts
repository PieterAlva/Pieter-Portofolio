import { groups } from "@/components/TechStackSection";
import { certificates } from "@/components/CertificatesSection";
import { getConfig } from "./config";

function labels(en: boolean) {
  return {
    skills: groups.map(
      ([id, english, items]) =>
        (en ? english : id) +
        " — " +
        items
          .map((item) => (en && "en" in item ? item.en : item.title))
          .join(", "),
    ),
    certificates: certificates.map((row) => row[en ? 1 : 0]),
  };
}
export const expertise = { id: labels(false), en: labels(true) };
export function agentSettings() {
  const config = getConfig();
  return { enabled: !!config, selfHosted: !!config?.selfHosted, expertise };
}
