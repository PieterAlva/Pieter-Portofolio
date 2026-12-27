import { school } from "@/data/experience";
import { profile } from "@/data/portfolio";
import type { ChatInput } from "./chat";
import { language } from "./portfolio";
import { personalCue, personalDetail, personalFollowUp } from "./router";

// Only the chat route imports this module. Never merge it into the public
// biography, agent settings, or reference data passed to a model.
const family = {
  partner: {
    name: "Maria Magdalena Nur Cahyo Wulandari",
    origin: {
      id: "Sobokerto, Boyolali, Jawa Tengah",
      en: "Sobokerto, Boyolali, Central Java",
    },
    university: school[0][4],
  },
  father: { name: "Gregorius Harijanto", affiliation: "PT ATMI Solo" },
  mother: { name: "Elisabeth Wahyu Handayani" },
  sister: { name: "Veronika Omega Dindayani" },
} as const;
const business = {
  name: "Laundry Alva dan Omega",
  owner: family.mother.name,
  ceo: profile.name,
};

function unavailable(en: boolean) {
  const message = en
    ? "I'm sorry, that information is not available in the Pieter AI Agent knowledge base. For further information, please contact Pieter Alva Pradana through the contact information available on his official portfolio website"
    : "Mohon maaf, informasi tersebut tidak tersedia dalam knowledge base Pieter AI Agent. Apabila Anda ingin mengetahui informasi lebih lanjut, silakan menghubungi Pieter Alva Pradana melalui kontak yang tersedia pada website portofolio resminya";
  return message + ":\n\n" + profile.url;
}

const topics = {
  partner:
    /\b(pasangan|pacar|kekasih|istri|isteri|girlfriend|partner|wife|spouse)(?:nya)?\b/,
  father: /\b(ayah|bapak|papa|father|dad)(?:nya)?\b/,
  mother: /\b(ibu|mama|mother|mom|mum)(?:nya)?\b/,
  sister: /\b(adik|saudara|sisters?|siblings?)(?:nya)?\b/,
  parents: /\b(ortu|orang\s*tua|parents?)(?:nya)?\b/,
  business:
    /\b(laundry|usaha|bisnis|business|ceo|owner|pemilik|pengelola)(?:nya)?\b/,
  family: /\b(keluarga|family)(?:nya)?\b/,
};
type Topic = keyof typeof topics | "pieter" | "unknown";
const roles = Object.keys(topics) as (keyof typeof topics)[];
const relatives = Object.keys(family) as (keyof typeof family)[];
const pieter = /\b(pieter(?! ai\b)|alva pradana|pap(?! smear\b))\b/;
const laundry = /\blaundry alva (?:dan |and )?omega\b/;
const origin = /\b(asal(?:nya)?|berasal|asli|from|hometown|origin)\b/;
const study =
  /\b(kuliah(?:nya)?|berkuliah|kampus(?:nya)?|universitas|pendidikan(?:nya)?|belajar|study|studying|studies|university|college|campus|education)\b/;
const work =
  /\b(kerja|bekerja|pekerjaan(?:nya)?|profesi(?:nya)?|work|works|job|occupation|do for a living)\b/;
const owner = /\b(pemilik|owner|owns?|milik)(?:nya)?\b/;
const ceo = /\bceo(?:nya)?\b/;
const shortDetail =
  /^(?:(?:berapa|apa|kapan|di mana|what is the|when was it|how many) )?(?:alamat(?: lengkap)?|nomor (?:hp|telepon)|tanggal lahir|gaji|pendapatan|omzet|jumlah (?:pegawai|karyawan)|didirikan|address|phone number|birthday|salary|employees|founded|revenue)$/;

function subject(q: string, previous?: Topic): Topic | undefined {
  const named = relatives.find((key) =>
    q.includes(family[key].name.toLowerCase()),
  );
  const explicit = pieter.test(q);
  const company = laundry.test(q);
  const follow =
    previous &&
    !/\b(saya|aku|kamu|my|your|our)\b/.test(q) &&
    (personalFollowUp.test(q) || shortDetail.test(q));
  if (!explicit && !company && !named && !follow) return;
  if (
    named &&
    !explicit &&
    relatives.some((key) => key !== named && topics[key].test(q))
  )
    return "unknown";
  if (named) return named;
  if (company) return "business";
  if (topics.father.test(q) && topics.mother.test(q)) return "parents";
  if (relatives.filter((key) => topics[key].test(q)).length > 1)
    return "unknown";
  const role = roles.find((key) => topics[key].test(q));
  if (role) return role;
  if (explicit) {
    const contact = /\b(website|web|url|situs|email|contact|kontak)\b/.test(q);
    return personalCue.test(q) || (personalDetail.test(q) && !contact)
      ? "unknown"
      : "pieter";
  }
  if (previous === "pieter" && (personalCue.test(q) || personalDetail.test(q)))
    return "unknown";
  return previous;
}

// Permit only known attributes and connecting words. Unrecognized details,
// even in a mixed request, must not be guessed by a model.
const connectors = new Set(
  [
    "siapa siapakah saja aja apa apakah nama lengkap ada punya memiliki mempunyai seorang yang itu dari mana di dimana darimana dan sama dengan juga atau tentang",
    "tolong mohon sebutkan ceritakan jelaskan beri berikan tahu saya dong ya kah nya lalu kalau bagaimana dia ia beliau mereka keduanya tersebut tadi perempuan",
    "mengelola menjalankan sebagai bisa informasi profil bahasa inggris indonesia dalam jawab peran perannya perempuannya",
    "who s is are what does do has have a an the of and or to about tell me please give name full younger little female his her their its he she they it them",
    "where which at in same as can you runs manages for living answer english indonesian profile role",
  ]
    .join(" ")
    .split(" "),
);

function supported(q: string) {
  let rest = q
    .replace(laundry, "")
    .replace(/\b(pieter(?: alva)?(?: pradana)?|pap|alva pradana)\b/g, "");
  for (const { name } of Object.values(family))
    rest = rest.replace(name.toLowerCase(), "");
  return rest
    .split(/\s+/)
    .every(
      (word) =>
        !word ||
        connectors.has(word) ||
        roles.some((key) => topics[key].test(word)) ||
        origin.test(word) ||
        study.test(word) ||
        work.test(word) ||
        owner.test(word),
    );
}

function reply(q: string, topic: Topic, en: boolean) {
  const { partner, father, mother, sister } = family;
  const name = profile.name;
  if (!supported(q)) return unavailable(en);
  if (origin.test(q) || study.test(q)) {
    if (topic !== "partner") return unavailable(en);
    const facts = [];
    if (origin.test(q))
      facts.push(
        en
          ? `${partner.name} is from ${partner.origin.en}.`
          : `${partner.name} berasal dari ${partner.origin.id}.`,
      );
    if (study.test(q))
      facts.push(
        en
          ? `${partner.name} and Pieter both study at ${partner.university}.`
          : `${partner.name} dan Pieter sama-sama berkuliah di ${partner.university}.`,
      );
    return facts.join(" ");
  }
  const dad = en
    ? `Pieter’s father is ${father.name}. His professional background is associated with ${father.affiliation}.`
    : `Ayah Pieter adalah ${father.name}, yang berasal dari lingkungan profesional ${father.affiliation}.`;
  const mom = en
    ? `Pieter’s mother is ${mother.name}, the owner of ${business.name}.`
    : `Ibu Pieter adalah ${mother.name}, pemilik ${business.name}.`;
  const sibling = en
    ? `Pieter has a younger sister named ${sister.name}.`
    : `Pieter memiliki seorang adik perempuan bernama ${sister.name}.`;
  const manager = en
    ? `${business.ceo} is the CEO of ${business.name}.`
    : `${business.ceo} adalah CEO ${business.name}.`;
  const ownership = en
    ? `${business.owner} owns ${business.name}.`
    : `${business.owner} adalah pemilik ${business.name}.`;
  if (work.test(q) && !["father", "mother", "business"].includes(topic))
    return unavailable(en);
  switch (topic) {
    case "partner": {
      const identity = en
        ? `${name}’s partner is ${partner.name}.`
        : `Pasangan ${name} adalah ${partner.name}.`;
      if (/\b(istri|isteri|wife|spouse)\b/.test(q))
        return (
          identity +
          (en
            ? " Their marital status is unconfirmed."
            : " Status pernikahan mereka belum terkonfirmasi.")
        );
      if (
        !q.includes(partner.name.toLowerCase()) &&
        !/tentang|tell me about/.test(q)
      )
        return identity;
      return (
        identity +
        (en
          ? ` She is from ${partner.origin.en}. Both study at ${partner.university}.`
          : ` Ia berasal dari ${partner.origin.id}. Keduanya berkuliah di ${partner.university}.`)
      );
    }
    case "father":
      return dad;
    case "mother":
      return mom;
    case "sister":
      return sibling;
    case "parents":
      return dad + " " + mom;
    case "family":
      return [dad, mom, sibling, manager].join(" ");
    case "business":
      if (pieter.test(q) && (work.test(q) || /\b(peran|role)\b/.test(q)))
        return manager;
      if (owner.test(q) && !ceo.test(q)) return ownership;
      if (ceo.test(q) && !owner.test(q)) return manager;
      if (/\bnama (usaha|bisnis)|business name\b/.test(q))
        return en
          ? `The business is called ${business.name}.`
          : `Nama usahanya adalah ${business.name}.`;
      return ownership + " " + manager;
    default:
      return unavailable(en);
  }
}

export function personalLookup(input: ChatInput) {
  // Resolve pronouns from consecutive user questions only. Assistant text can
  // be edited by a caller and is never evidence of identity or relationships.
  let previous: Topic | undefined;
  for (const [i, message] of input.messages.entries()) {
    if (message.role !== "user") continue;
    const q = message.content
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\borang tua/g, "orangtua");
    const topic = subject(q, previous);
    if (i === input.messages.length - 1) {
      if (topic && topic !== "pieter") {
        const fallback =
          /\b(does|is|are|where|when|his|her|she|their|wife|sister|parents|family)\b/.test(
            q,
          )
            ? "en"
            : /\b(apakah|asal|mana|keluarga|ayah|ibu|adik|dia|kapan|\w+nya)\b/.test(
                  q,
                )
              ? "id"
              : input.lang;
        return { text: reply(q, topic, language(q, fallback) === "en") };
      }
      return { reset: !!previous && previous !== "pieter" };
    }
    previous = topic;
  }
  return {};
}
