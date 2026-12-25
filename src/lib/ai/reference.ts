import type { Language, Message } from "./chat";

// Terminology used across the portfolio, software and education questions.
// SAP terminology: https://www.sap.com/about/what-is-sap.html
const names = new Map(
  Object.entries({
    AI: "Artificial Intelligence",
    SAP: "Systems, Applications, and Products in Data Processing",
    ML: "Machine Learning",
    NLP: "Natural Language Processing",
    LLM: "Large Language Model",
    ERP: "Enterprise Resource Planning",
    RPL: "Rekayasa Perangkat Lunak",
    UI: "User Interface",
    UX: "User Experience",
    API: "Application Programming Interface",
    HTML: "HyperText Markup Language",
    CSS: "Cascading Style Sheets",
    SQL: "Structured Query Language",
    DBMS: "Database Management System",
    UML: "Unified Modeling Language",
    OOP: "Object-Oriented Programming",
    HTTP: "Hypertext Transfer Protocol",
    URL: "Uniform Resource Locator",
    JSON: "JavaScript Object Notation",
    CPU: "Central Processing Unit",
    GPU: "Graphics Processing Unit",
    RAM: "Random Access Memory",
    IT: "Information Technology",
    IoT: "Internet of Things",
    PPDB: "Penerimaan Peserta Didik Baru",
  }),
);
function terms(q: string) {
  return [
    ...new Set(
      (q.match(/\b[a-z]{2,5}\b/gi) ?? [])
        .filter((word) => word.toLowerCase() !== "it" || word === "IT")
        .map((word) =>
          word.toLowerCase() === "iot" ? "IoT" : word.toUpperCase(),
        )
        .filter((word) => names.has(word)),
    ),
  ];
}
const expansion =
  /\b(kepanjangan|panjangnya|singkatan|kepanjangan(?:nya)?|stands? for|full (?:form|name)|expand|abbreviation)\b/i;
const courses =
  /\b(mata\s*kuliah|matkul|kurikulum|pelajaran|courses?|subjects?|curriculum)(?:nya)?\b/i;
const definition =
  /\b(apa (?:itu|arti(?:nya)?|maksud(?:nya)?|pengertian)|artinya|definisi|makna|what (?:is|does|are)|meaning|mean|define)\b/i;
function normalize(q: string) {
  return q
    .toLowerCase()
    .replace(/\bkepanjan+g+an/g, "kepanjangan")
    .replace(/\s+nya\b/g, "nya")
    .trim();
}

export function termFollowUp(q: string) {
  return (
    /^(?:(?:lalu|dan|jadi|kalau|terus|apa|what is|and|so|its|the)\s+)*(?:kepanjangan|singkatan|arti|maksud|mata\s*kuliah|matkul|full form|meaning|courses?|subjects?)(?:nya)?(?:\s+(?:apa|itu|saja|ya|dong|of it|is it))*[?!. ]*$/.test(
      normalize(q),
    ) || /^what does (?:it|that) stand for[?. ]*$/i.test(q)
  );
}

export function referenceAnswer(messages: Message[], lang: Language) {
  const raw = messages.at(-1)!.content.trim();
  const q = normalize(raw);
  const en = lang === "en";
  const wantsCourses = courses.test(raw);
  const follow = termFollowUp(raw);
  let subject = raw;
  if (follow) {
    // Derive the subject from user words, never from a previous generated expansion.
    for (let i = messages.length - 3; i >= 0; i -= 2) {
      if (termFollowUp(messages[i].content)) continue;
      subject = messages[i].content;
      break;
    }
  }
  const keys = terms(subject);
  if (!keys.length) {
    if (follow && !wantsCourses && (expansion.test(q) || /singkatan/.test(q)))
      return en
        ? "Which abbreviation do you mean?"
        : "Singkatan apa yang Anda maksud?";
    return;
  }
  const expand =
    expansion.test(q) || expansion.test(raw) || /singkatannya/.test(q);
  if (
    !expand &&
    !follow &&
    !wantsCourses &&
    !definition.test(raw) &&
    raw.toUpperCase() !== keys[0]
  )
    return;
  // Leave open-ended questions and unrelated senses of the same acronym to the model.
  if (
    !expand &&
    !follow &&
    !wantsCourses &&
    /\b(cara|membuat|perbedaan|versus|manfaat|kekurangan|kelemahan|kelebihan|dampak|contoh|terbaik|kegunaan|fungsi|why|how|compare|difference|benefits?|examples?|uses?|should|best|risks?)\b/i.test(
      raw,
    )
  )
    return;
  if (wantsCourses && !keys.includes("AI") && !expand) return;
  if (
    keys.includes("SAP") &&
    /\b(akuntansi pemerintahan|pemerintah|perkuliahan|getah|tree|plant)\b/i.test(
      subject,
    )
  )
    return;
  const answers = keys.map((key) => {
    const name = names.get(key)!;
    let text =
      "**" +
      key +
      "** " +
      (en ? "stands for " : "adalah singkatan dari ") +
      "**" +
      name +
      "**.";
    if (key === "AI") {
      if (!en)
        text += " Dalam bahasa Indonesia, AI berarti **kecerdasan buatan**.";
      if (!expand && !follow && !wantsCourses)
        text += en
          ? " AI systems can learn patterns, recognise images or understand language."
          : "Sistem AI dapat mempelajari pola, mengenali gambar, atau memahami bahasa.";
    }
    if (key === "SAP" && !follow) {
      text += en
        ? " In a software certification exam, SAP refers to the business software company and its products, including ERP systems."
        : "Dalam konteks ujian sertifikasi perangkat lunak, SAP merujuk pada perusahaan dan produk pengelolaan bisnisnya, termasuk sistem ERP.";
    }
    return text;
  });
  // Example curriculum: https://www.cs.cmu.edu/bs-in-artificial-intelligence/curriculum
  if (keys.includes("AI") && wantsCourses)
    answers.push(
      en
        ? "**Typical AI courses** include programming, linear algebra, probability and statistics, machine learning, natural language processing, computer vision and AI ethics. The curriculum varies by institution."
        : "**Mata kuliah yang umum dipelajari di bidang AI** meliputi pemrograman, aljabar linear, probabilitas dan statistika, pembelajaran mesin, pemrosesan bahasa alami, visi komputer, serta etika AI. Kurikulum tiap kampus bisa berbeda.",
    );
  return answers.join("\n\n");
}
