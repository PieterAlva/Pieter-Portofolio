import { calculate } from "./calculator";
import type { ChatInput, Expertise, Message, Mode } from "./chat";
import { language, lookup } from "./portfolio";
import { referenceAnswer, termFollowUp } from "./reference";
import { phraseTranslation, translationRequest } from "./translation";

export type Source =
  "portfolio" | "reference" | "translation" | "calculator" | "guide";
type Direct = { source: Source; text: string };
type Result = {
  input: ChatInput;
  direct?: Direct;
  portfolio?: ReturnType<typeof lookup>;
  serverCheck?: boolean;
};
type PersonalLookup = (input: ChatInput) => { text?: string; reset?: boolean };

// Only intent cues belong in the browser. Names and answers live in the API.
export const personalCue =
  /\b(?:keluarga|ortu|orang\s*tua|ayah|bapak|papa|ibu|mama|adik|kakak|saudara|anak|kakek|nenek|pasangan|pacar|kekasih|istri|isteri|suami|mantan|tunangan|hubungan|menikah|nikah|jomblo|bisnis|usaha|laundry|pemilik|pengelola|ceo|gaji|umur|usia|lahir|ultah|ulang tahun|alamat rumah|pribadi|keuangan|family|parents?|father|mother|dad|mom|mum|siblings?|sisters?|brothers?|children|girlfriend|wife|partner|spouse|boyfriend|husband|married|marriage|dating|relationship|business|owner|salary|birthday|birth|age|home address|private)(?:nya)?\b/i;

export const personalDetail =
  /\b(alamat|nomor|no hp|ponsel|telepon|pendapatan|omzet|lahir|karyawan|pegawai|didirikan|address|phone|birthday|salary|employees|founded|revenue)\b/i;
export const personalFollowUp =
  /\b(\w+nya|nya|dia|ia|beliau|keduanya|mereka|tadi|tersebut|he|she|they|his|her|their|its|it|them)\b|^(?:lebih lanjut|tell me more|di ?mana kuliah|dari ?mana asal|kapan didirikan|siapa (?:pemilik|ceo)|who (?:is the (?:owner|ceo)|owns it))[?!. ]*$/i;

function checkOnServer(input: ChatInput, person: boolean) {
  const q = input.messages.at(-1)!.content.trim();
  if (personalCue.test(q)) return true;
  if (
    personalDetail.test(q) &&
    !/\b(website|situs|url|web|kontak|contact)\b/i.test(q)
  )
    return true;
  if (person) return false;
  if (
    personalFollowUp.test(q) &&
    input.messages
      .slice(0, -1)
      .some(
        (m) =>
          m.role === "user" &&
          (personalCue.test(m.content) ||
            (/\b(siapa|who|tentang|about)\b/i.test(m.content) &&
              !/\b(pieter|pap|alva pradana)\b/i.test(m.content))),
      )
  )
    return true;
  // An explicit name may otherwise get Pieter's bio in Portfolio mode.
  return (
    /\b(siapa|who|tell me about|ceritakan tentang)\b/i.test(q) ||
    (input.mode === "portfolio" &&
      /\b(profil|tentang|about|pendidikan|kuliah|kontak|contact|education|study|studies|campus)\b.+\s\w+/i.test(
        q,
      ))
  );
}

// A mode change starts a fresh context without deleting anything from the visible chat.
export function modeHistory(
  turns: { mode?: Mode; q: string; a: string; error?: string }[],
  mode: Mode,
) {
  const messages: Message[] = [];
  for (let i = turns.length - 1; i >= 0; i--) {
    const turn = turns[i];
    if (turn.mode && turn.mode !== mode) break;
    if (!turn.a || turn.error) break;
    messages.unshift(
      { role: "user", content: turn.q },
      { role: "assistant", content: turn.a },
    );
  }
  return messages;
}

function continues(q: string) {
  if (termFollowUp(q)) return true;
  if (
    /^(?:lalu |terus |kalau )?(?:apa (?:itu|arti|kepanjangan)|what (?:is|are)|siapa|who is|jelaskan (?:apa itu|perbedaan))\s+(?!(?:his|its|he|dia|beliau|itu|the above)\b)\S/i.test(
      q,
    )
  )
    return false;
  return (
    /^(?:lalu|terus|lanjut(?:kan)?|bagaimana dengan|kalau|jelaskan lagi|lebih (?:detail|singkat)|beri(?:kan)? contoh|contoh(?:nya)?|yang (?:tadi|mana|lain)|buat (?:lebih|versi)|how about|what about|continue|elaborate|give (?:an? )?example|make it|and (?:his|the)|explain (?:that|it)|can you (?:elaborate|simplify))\b/i.test(
      q,
    ) ||
    /^(?:why|mengapa|kenapa)(?: begitu| demikian| is that)?[?!. ]*$/i.test(q) ||
    /\b(?:dia|ia|beliau|tadi|tersebut|itu tadi|nya|his|him|he|that project|it works|its|the above|that code|proyeknya|websitenya|teknologinya|pendidikannya|kontribusinya|perannya|kontaknya|sertifikatnya|kodenya|penjelasannya|contohnya|bedanya|fungsinya|manfaatnya|kelebihannya|kekurangannya|keduanya|cara kerjanya|versi singkatnya)\b/i.test(
      q,
    )
  );
}

function scoped(input: ChatInput) {
  const { messages } = input;
  let start = messages.length - 1;
  while (start >= 2 && continues(messages[start].content.trim())) start -= 2;
  return { ...input, messages: messages.slice(start) };
}

// Both the widget and the API run this decision. The server never trusts an
// answer, a source label or a navigation target supplied by the browser.
export function routeChat(
  request: ChatInput,
  expertise: Expertise,
  personal?: PersonalLookup,
): Result {
  const current = request.messages.at(-1)!;
  const q =
    current.content
      .trim()
      .replace(
        /^(?:(?:hi|hey|halo|hai)\s+)?pieter ai(?: agent)?[,: ]+\s*/i,
        "",
      ) || current.content;
  const latest = { ...current, content: q };
  const standalone = { ...request, messages: [latest] };
  const en = language(q, request.lang) === "en";
  const translation = translationRequest(q);
  if (translation) {
    const text = phraseTranslation(translation);
    return {
      input: standalone,
      direct: text ? { source: "translation", text } : undefined,
    };
  }
  const arithmetic = calculate(q, en);
  if (arithmetic)
    return {
      input: standalone,
      direct: { source: "calculator", text: arithmetic },
    };

  const conversation = {
    ...request,
    messages: [...request.messages.slice(0, -1), latest],
  };
  const person =
    /\b(?:pieter|pap|alva pradana)\b/i.test(q) && !/\bpap smear\b/i.test(q);
  const decision = personal?.(conversation);
  if (decision?.text)
    return {
      input: standalone,
      direct: { source: "portfolio", text: decision.text },
    };
  const input = decision?.reset ? standalone : scoped(conversation);
  const reference = referenceAnswer(input.messages, en ? "en" : "id");
  const explicitProfile = person && !/\bpieter ai\b/i.test(q);
  if (
    !personal &&
    (!reference || personalCue.test(q)) &&
    checkOnServer(conversation, person)
  )
    return { input: conversation, serverCheck: true };
  if (reference && (!explicitProfile || input.mode === "general")) {
    return {
      input: standalone,
      direct: { source: "reference", text: reference },
    };
  }

  if (input.mode === "general") {
    if (
      explicitProfile &&
      /\b(siapa|profil|proyek|portofolio|kontak|kontaknya|gaji|tanggal lahir|sertifikat|who|projects?|profile|portfolio|contact)\b/i.test(
        q,
      )
    )
      return {
        input: standalone,
        direct: {
          source: "guide",
          text: en
            ? "Choose Auto or Portfolio for verified information about Pieter."
            : "Pilih mode Otomatis atau Portofolio untuk melihat informasi Pieter yang sudah diverifikasi.",
        },
      };
    return { input };
  }

  const portfolio = lookup(input, expertise);
  if (!portfolio) return { input };
  if (
    reference &&
    explicitProfile &&
    /\b(arti|kepanjangan|singkatan|stand for|meaning)\b/i.test(q)
  ) {
    return {
      input,
      portfolio,
      direct: {
        source: "reference",
        text: reference + "\n\n" + portfolio.text,
      },
    };
  }
  const mixed =
    /\b(compare|bandingkan|contoh kode|example code|suggest|sarankan|analisis|analyze|belajar|ajari|learn|teach|recommend|rekomendasi|jelaskan .+ (?:dari|menggunakan) (?:contoh )?proyek)\b/i.test(
      q,
    );
  return {
    input,
    portfolio,
    direct: mixed ? undefined : { source: "portfolio", text: portfolio.text },
  };
}
