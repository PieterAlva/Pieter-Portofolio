export type Translation = { text: string; target: "en" | "id" };

// Accept Indonesian and English requests, with the phrase before or after the target.
export function translationRequest(question: string): Translation | undefined {
  const q = question.trim().replace(/^(?:tolong|please|bantu saya)\s+/i, "");
  const prefix = q.match(
    /^(?:(?:apa(?:kah)?|gimana|bagaimana|dalam|terjemah(?:kan)?(?: ke)?|translate (?:into|to))\s+)?(?:bahasa\s+)?(inggris|english|indonesia|indonesian)(?:\s*nya)?(?:\s+(?:dari|untuk|for|of|kalimat|kata))?[\s:]+([\s\S]+)$/i,
  );
  const suffix = q.match(
    /^(?:(?:terjemah(?:kan)?|translate|how (?:do|would) you say|cara (?:mengatakan|bilang))\s+)?([\s\S]+?)\s+(?:ke|dalam|in|into|to)(?:\s+bahasa)?\s+(inggris|english|indonesia|indonesian)\s*[?.!]*$/i,
  );
  const reverse = q.match(
    /^(.+?)\s+bahasa\s+(inggris|indonesia)\s*nya(?:\s+apa)?[?.!]*$/i,
  );
  const name = prefix?.[1] ?? suffix?.[2] ?? reverse?.[2];
  let phrase = (prefix?.[2] ?? suffix?.[1] ?? reverse?.[1])?.trim();
  if (!name || !phrase) return;
  // An unquoted statement can be embedded in a question about its translation.
  if (
    prefix &&
    /^(?:apa(?:kah)?|gimana|bagaimana)\s+/i.test(q) &&
    !/^(?:["'“‘]|(?:apa(?:kah)?|siapa|kenapa|mengapa|bagaimana|gimana|berapa|kapan|(?:di|ke|dari)\s*mana|bisakah|bolehkah|what|who|why|when|where|how|can|could|would|is|are|do|does)\b)/i.test(
      phrase,
    )
  ) {
    phrase = phrase.replace(/\?+$/, "");
  }
  const text = phrase.replace(/^["'“‘]|["'”’]\??$/g, "").trim();
  if (!text) return;
  if (
    !prefix &&
    !reverse &&
    !/^(terjemah|translate\b|how (do|would) you say|cara (mengatakan|bilang)|["'“‘])/i.test(
      q,
    ) &&
    /\b(jelaskan|explain|jawab|answer|bantu|help|tulis|write|siapa|who|apa|what|buat)\b/i.test(
      text,
    )
  )
    return;
  return { text, target: /inggris|english/i.test(name) ? "en" : "id" };
}

const pairs = [
  ["selamat pagi", "Good morning"],
  ["selamat siang", "Good afternoon"],
  ["selamat sore", "Good afternoon"],
  ["selamat malam", "Good evening"],
  ["selamat tidur", "Good night"],
  ["terima kasih", "Thank you"],
  ["terima kasih banyak", "Thank you very much"],
  ["sama-sama", "You’re welcome"],
  ["sampai jumpa", "See you"],
  ["apa kabar", "How are you?"],
  ["aku sayang kamu", "I love you"],
  ["aku rindu kamu", "I miss you"],
  ["aku suka kamu", "I like you"],
  ["aku bangga padamu", "I’m proud of you"],
  ["aku minta maaf", "I’m sorry"],
  ["aku tidak tahu", "I don’t know"],
  ["aku tidak mengerti", "I don’t understand"],
  ["aku juga sayang kamu", "I love you too"],
  ["senang bertemu denganmu", "Nice to meet you"],
];

export function phraseTranslation({ text, target }: Translation) {
  let phrase = text
    .toLowerCase()
    .replace(/[.!?]+$/, "")
    .trim()
    .replace(/\s+/g, " ");
  if (target === "en") {
    phrase = phrase
      .replace(/^saya\b/, "aku")
      .replace(/\banda$/, "kamu")
      .replace(
        /^(aku (?:juga )?)(?:mencintai|menyayangi|cinta|sayang(?: sama)?|cinta sama)(?:mu| kamu)$/,
        "$1sayang kamu",
      )
      .replace(
        /^aku (?:merindukanmu|kangen (?:sama )?kamu)$/,
        "aku rindu kamu",
      );
    return pairs.find(([id]) => id === phrase)?.[1];
  }
  const id = pairs.find(
    ([, english]) =>
      english.toLowerCase().replace("’", "'").replace(/\?$/, "") ===
      phrase.replace("’", "'"),
  )?.[0];
  if (id) return id[0].toUpperCase() + id.slice(1);
}
