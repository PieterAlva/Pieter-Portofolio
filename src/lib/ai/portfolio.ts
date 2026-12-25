import { contact, profile } from "@/data/portfolio";
import { biography, publicName } from "@/data/identity";
import { school, work, organizations } from "@/data/experience";
import { projects, type Project } from "@/data/projects";
import type { ChatInput, Expertise, Language } from "./chat";

const pages = [
  ["/", new URL(profile.url).hostname, new URL(profile.url).hostname],
  ["/#bio-data", "Tentang Pieter", "About Pieter"],
  ["/#project-archive", "Semua proyek", "All projects"],
  ["/#tech-stack", "Keahlian", "Skills"],
  ["/#experience", "Pengalaman", "Experience"],
  ["/#organizations", "Organisasi", "Organizations"],
  ["/#education", "Pendidikan", "Education"],
  ["/#certificates", "Sertifikat", "Certificates"],
  ["/#comms", "Hubungi Pieter", "Contact Pieter"],
  [contact.cvUrl, "Buka CV", "View CV"],
  ["/ai", "Buka ruang AI", "Open workspace"],
  ...projects.map((p) => [projectPath(p), p.title.id, p.title.en]),
];
function projectPath(p: Project) {
  return "/projects/" + p.slug;
}

// The same allowlist applies to stored actions and Markdown links.
export function linkFor(value: unknown, en: boolean) {
  if (typeof value !== "string") return;
  const row = pages.find(
    ([path]) =>
      value === path ||
      value === new URL(path, profile.url).href ||
      (path === "/" && value === new URL(profile.url).origin),
  );
  if (row) return { href: row[0], label: row[en ? 2 : 1] };
}

const terms: [RegExp, string][] = [
  [/\b(cv|resume|curriculum vitae)\b/, contact.cvUrl],
  [
    /kontak|hubungi|mengontak|contact|e-?mail|whatsapp|linkedin|instagram|github|reach (him|pieter)/,
    "/#comms",
  ],
  [
    /organisasi|organi[sz]ation|panitia|committee|bem\b|kmk\b/,
    "/#organizations",
  ],
  [/sertifik|certific/, "/#certificates"],
  [
    /pengalaman|magang|internship|experience|kerja|\batmi\b|employment/,
    "/#experience",
  ],
  [
    /pendidikan|kuliah|sekolah|education|school|universit|study|studies|campus|kampus/,
    "/#education",
  ],
  [
    /keahlian|kemampuan|skill|tech stack|teknologi|technolog|keterampilan|dikuasai/,
    "/#tech-stack",
  ],
  [/\b(workspace|ruang ai)\b/, "/ai"],
  [/\b(proyek|projek|projects?|karya|aplikasi)\b/, "/#project-archive"],
  [
    /\b(siapa|profil|profile|who|bio|tentang|about|latar belakang|background)\b/,
    "/#bio-data",
  ],
];
const identity = /\b(pieter|alva pradana|pap|your projects|karyamu|proyekmu)\b/;
const aliases =
  /\b(apotek|pharmacy|kantin|rentcar|gizi|nutrition|predators?|bengkel|workshop|pelanggaran|ppdb|admissions?|prodi|parkir|parking)\b/;
function namedProjects(q: string) {
  const phrase = q
    .replace(/program studi|software engineering program/g, "prodi")
    .replace(/discipline/g, "pelanggaran")
    .replace(/rent car/g, "rentcar")
    .replace(/rental mobil/g, "rentcar")
    .replace(/canteen/g, "kantin")
    .replace(/check gizi/g, "gizi");
  return projects.filter((p) => {
    const names = [p.slug.replaceAll("-", " "), p.title.id, p.title.en]
      .join(" ")
      .toLowerCase();
    if (
      q.includes(p.title.id.toLowerCase()) ||
      q.includes(p.title.en.toLowerCase())
    )
      return true;
    return phrase
      .split(/[^a-z0-9]+/)
      .some((word) => aliases.test(word) && names.includes(word));
  });
}

export function language(q: string, fallback: Language): Language {
  if (/in english|bahasa inggris/i.test(q)) return "en";
  if (/in indonesian|bahasa indonesia/i.test(q)) return "id";
  if (
    /\b(apa|siapa|bagaimana|tampilkan|jelaskan|saya|aku|proyek|tolong|hubungi|portofolio|pendidikan|keahlian|berapa|hitung|kepanjangan(?:nya)?|singkatan(?:nya)?|terjemahkan|buatkan|berikan|mengapa|kenapa|matkul)\b/i.test(
      q,
    )
  )
    return "id";
  if (
    /\b(who|show|what|explain|how|tell|can|about|which|give|projects|please|where)\b/i.test(
      q,
    )
  )
    return "en";
  return fallback;
}

export function lookup(input: ChatInput, expertise: Expertise) {
  const { mode, messages } = input;
  const q = messages.at(-1)!.content.trim().toLowerCase();
  if (mode === "general") return;
  if (/\bpap smear\b/.test(q)) return;
  const lang = language(q, input.lang),
    en = lang === "en";
  const previous = messages.at(-3)?.content.toLowerCase() ?? "";
  const website =
    /\b(website|situs|web|url|link)(nya)?\b/.test(q) &&
    !/pro[jy]ek|projects?|program studi/.test(q);
  const follow =
    /\b(his|he|him|that project|dia|beliau|tadi|tersebut|nya|lalu|proyeknya|perannya|teknologinya|kontribusinya|websitenya|kontaknya|pendidikannya|sertifikatnya)\b/.test(
      q,
    );
  const named = namedProjects(q);
  const aboutPerson =
    identity.test(q) ||
    /^(?:(?:lihat|buka|tampilkan|show|where is|apa|mana|link|alamat|website|web|situs|url)\s+)*(?:portofolio|portfolio)(?:\s*nya|\s*mu)?(?:\s+(?:apa|mana|di mana|resmi|link))*[?!. ]*$/.test(
      q,
    );
  const projectRequest =
    /\b(?:proyek|projek|projects?|karya)\b/.test(q) &&
    /\b(mobile|web|website|android|flutter|game|games|gim)\b/.test(q) &&
    !/\b(buat|buatkan|membuat|bagaimana|belajar|ide|cara|create|build|ideas|how)\b/.test(
      q,
    );
  if (
    !aboutPerson &&
    !follow &&
    /^(apa itu|what is|bagaimana cara|cara|buatkan|tolong buat|how (?:to|do)|bantu saya|help me|jelaskan cara kerja)\b/.test(
      q,
    ) &&
    !named.some(
      (p) =>
        q.includes(p.title.id.toLowerCase()) ||
        q.includes(p.title.en.toLowerCase()),
    )
  )
    return;
  const related =
    (mode === "portfolio" &&
      (terms.some(([pattern]) => pattern.test(q)) ||
        named.length > 0 ||
        /^(mobile|game|web|website|android|flutter)[?!. ]*$/.test(q))) ||
    aboutPerson ||
    projectRequest ||
    (named.length > 0 &&
      (q.length < 25 ||
        /pro[jy]ek|projects?|apotek|rentcar|ppdb|tiny predators|klik kantin|cek gizi|bengkel motor|program studi|parking reservations|parkir mobil|pelanggaran siswa|discipline system/.test(
          q,
        ))) ||
    (follow &&
      (identity.test(previous) ||
        /portofolio|portfolio|proyek|projects?/.test(previous) ||
        namedProjects(previous).length > 0)) ||
    /^(?:(?:lihat|tampilkan|buka|show|view) )?(?:cv|skills?|kontak|sertifikat|pendidikan|pengalaman|projects?|proyek|contact|tentang saya|ruang ai|workspace|website)(nya)?[?!. ]*$/.test(
      q,
    );
  if (!related) return;
  const category = /\b(mobile|android|flutter)\b/.test(q)
    ? "Mobile"
    : /\b(games?|gim)\b/.test(q)
      ? "Game"
      : /\b(web|website)\b/.test(q) &&
          (/pro[jy]ek|projects?/.test(q) ||
            (mode === "portfolio" && q === "web"))
        ? "Website"
        : "";
  const selected = named.length
    ? named
    : category
      ? projects.filter((p) => p.category === category)
      : follow
        ? namedProjects(previous)
        : [];
  const sectionQuestion = q.replace(
    /\b(proyek|projek|project|sertifikat|keahlian|pendidikan|pengalaman|kontak|profil|teknologi|cv)nya\b/g,
    "$1",
  );
  const parts = terms
    .filter(([pattern]) => pattern.test(sectionQuestion))
    .map(([, path]) => path);
  const base = [
    publicName,
    profile.profession,
    profile.location,
    school[0][en ? 3 : 2],
    school[0][4],
  ].join(" · ");
  const education = (rows: string[][]) =>
    rows.map((row) =>
      [row[en ? 1 : 0], row[en ? 3 : 2], row[4]].filter(Boolean).join(" · "),
    );
  const projectSummary = projects.map((p) =>
    [p.title[lang], p.year, p.role, p.collaboration?.[lang], p.stack.join(", ")]
      .filter(Boolean)
      .join(" · "),
  );
  const facts: Record<string, string[]> = {
    "/": [profile.url],
    "/#bio-data": [
      biography[lang],
      profile.profession,
      profile.location,
      profile.url,
    ],
    "/#tech-stack": expertise[lang].skills,
    "/#education": education(school),
    "/#experience": education(work),
    "/#organizations": organizations.map((row) =>
      [row[0], row[en ? 2 : 1], row[3]].join(" · "),
    ),
    "/#certificates": expertise[lang].certificates,
    "/#comms": [
      contact.email,
      contact.whatsappDisplay,
      contact.linkedin,
      contact.github,
      contact.instagram,
    ],
    [contact.cvUrl]: [new URL(contact.cvUrl, profile.url).href],
    "/#project-archive": projectSummary,
    "/ai": [new URL("/ai", profile.url).href],
  };
  const detail = selected.slice(0, 6).map((p) => ({
    name: p.title[lang],
    year: p.year,
    category: p.category,
    role: p.role,
    collaboration: p.collaboration?.[lang],
    stack: p.stack,
    description: p.description[lang],
    solution: p.solution[lang],
    features: p.features[lang],
  }));
  const unknown =
    /belum ada|tidak ada|belum tersedia|not (available|listed|in)|missing|private|data pribadi|gaji|salary|alamat rumah|tanggal lahir|birthday|mata kuliah|matkul|nilai ujian|nomor sertifikat/.test(
      q,
    );
  const unavailable = en
    ? "That information is unavailable in Pieter’s public portfolio."
    : "Informasi itu belum tersedia di portofolio publik Pieter.";
  let actions = parts;
  let text = unavailable;
  if (
    /\b(?:pieter ai agent|pieter ai)\b/.test(q) &&
    /^(?:apa itu|siapa|what is|who is|jelaskan)\b/.test(q)
  ) {
    actions = ["/ai", "/"];
    text = en
      ? `Pieter AI Agent is the assistant on ${profile.name}’s portfolio. It answers general questions and helps visitors explore Pieter’s projects and background. ${profile.url}`
      : `Pieter AI Agent adalah asisten di portofolio ${profile.name}. Asisten ini menjawab pertanyaan umum serta membantu pengunjung menjelajahi proyek dan profil Pieter. ${profile.url}`;
  } else if (
    /\bpap\b/.test(q) &&
    /\b(arti|kepanjangan|singkatan|meaning|stand for|maksud)\b/.test(q)
  ) {
    actions = ["/", "/#bio-data"];
    text = en
      ? `In this portfolio, **${profile.initials}** stands for **${profile.name}**. ${profile.url}`
      : `Di portofolio ini, **${profile.initials}** adalah inisial **${profile.name}**. ${profile.url}`;
  } else if (website && !named.length && !parts.length) {
    actions = ["/", "/#project-archive"];
    text =
      (en
        ? profile.name + "’s official portfolio"
        : "Portofolio resmi " + profile.name) +
      " — " +
      profile.url;
  } else if (unknown) actions = ["/"];
  else if (selected.length) {
    actions = [
      ...selected.map(projectPath),
      ...parts.filter((p) => p !== "/#project-archive"),
    ];
    text = detail
      .map(
        (p) =>
          "**" +
          p.name +
          "** · " +
          p.year +
          "\n\n" +
          [p.role, p.collaboration].filter(Boolean).join(" · ") +
          "\n\n" +
          p.description +
          (selected.length === 1 ? "\n\n> " + p.solution : "") +
          "\n\n" +
          p.stack.join(", "),
      )
      .join("\n\n");
  } else if (parts.length) {
    text = parts
      .map(
        (path) =>
          "**" +
          linkFor(path, en)!.label +
          "**\n\n" +
          facts[path].map((v) => "- " + v).join("\n"),
      )
      .join("\n\n");
    if (parts.includes("/#bio-data")) actions = ["/", ...parts];
  } else if (
    /portofolio|portfolio|website|situs|\bweb\b|url|link|^pieter[?!. ]*$/.test(
      q,
    ) ||
    [profile.name, profile.initials, ...profile.alternateNames].some(
      (name) => name.toLowerCase() === q.replace(/[?!. ]+$/, ""),
    )
  ) {
    actions = ["/", "/#project-archive"];
    text =
      "**" +
      base +
      "**\n\n" +
      (en ? "Official portfolio" : "Portofolio resmi") +
      " — " +
      profile.url;
  }
  const context = {
    profile: base,
    url: profile.url,
    projects: projectSummary,
    detail,
    sections: Object.fromEntries(
      Object.entries(facts).filter(
        ([path]) => !["/", "/#project-archive", "/#bio-data"].includes(path),
      ),
    ),
  };
  return { actions: [...new Set(actions)].slice(0, 8), text, context };
}
