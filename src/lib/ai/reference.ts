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
// Reuse the same definitions for short answers and as context for open questions.
const concepts: Record<string, [string, string]> = {
  AI: [
    "Sistem AI dapat mengenali pola, membuat prediksi, atau menghasilkan teks. Contohnya, filter spam mengenali pesan yang mencurigakan.",
    "AI systems recognise patterns, make predictions or generate text. A spam filter, for example, detects suspicious messages.",
  ],
  ML: [
    "Pembelajaran mesin adalah bagian dari AI. Model belajar dari contoh data untuk membuat prediksi pada data baru.",
    "Machine learning is a branch of AI that learns patterns from examples to make predictions on new data.",
  ],
  LLM: [
    "Model bahasa besar mempelajari pola dari teks dan menghasilkan jawaban dengan memprediksi token berikutnya. Jawabannya bisa keliru.",
    "A large language model learns patterns from text and predicts the next token to generate a response. It can make mistakes.",
  ],
  API: [
    "API menentukan cara dua aplikasi bertukar data atau meminta layanan. Misalnya, aplikasi cuaca meminta prakiraan untuk suatu kota melalui API.",
    "An API defines how applications exchange data or request services. A weather app can use one to request a city forecast.",
  ],
  UI: [
    "Antarmuka pengguna mencakup elemen yang dilihat atau digunakan, seperti tombol, menu, dan kolom isian.",
    "The user interface includes elements people see or interact with, such as buttons, menus and forms.",
  ],
  UX: [
    "Pengalaman pengguna mencakup seluruh proses memakai produk, termasuk seberapa mudah orang menyelesaikan tugasnya.",
    "User experience covers the whole interaction with a product, including how easily people complete tasks.",
  ],
  RPL: [
    "Bidang ini mencakup analisis kebutuhan, perancangan, pemrograman, pengujian, dan pemeliharaan perangkat lunak.",
    "Software engineering includes requirements analysis, design, programming, testing and maintenance.",
  ],
  ERP: [
    "Sistem ERP menghubungkan proses bisnis seperti pembelian, persediaan, penjualan, dan akuntansi dalam satu sistem.",
    "An ERP system integrates business processes such as purchasing, inventory, sales and accounting.",
  ],
  SAP: [
    "Dalam sertifikasi perangkat lunak, SAP merujuk pada perusahaan dan produk bisnisnya. Ujian biasanya menguji kemampuan menggunakan atau menerapkan solusi SAP tertentu.",
    "In software certification, SAP refers to the business software company and its products. Exams assess skills with a particular SAP solution.",
  ],
  HTML: [
    "HTML menyusun struktur dan isi halaman web.",
    "HTML structures the content of a web page.",
  ],
  CSS: [
    "CSS mengatur tampilan halaman web, seperti tata letak, warna, dan ukuran teks.",
    "CSS controls layout, colours and typography on a web page.",
  ],
  SQL: [
    "SQL digunakan untuk membaca dan mengubah data dalam basis data relasional.",
    "SQL is used to query and modify data in relational databases.",
  ],
};

function otherMeaning(subject: string) {
  return /\b(?:akuntansi pemerintahan|pemerintah|perkuliahan|satuan acara|rekognisi|getah|tree|plant|air seni|universitas indonesia|user id)\b/i.test(
    subject,
  );
}

export function conceptNotes(text: string, en: boolean) {
  if (otherMeaning(text)) return "";
  return terms(text)
    .slice(0, 4)
    .map((term) =>
      [term, names.get(term), concepts[term]?.[en ? 1 : 0]]
        .filter(Boolean)
        .join(" — "),
    )
    .join("\n");
}

function abbreviate(q: string) {
  return q
    .replace(/\b(?:artificial intelligence|kecerdasan buatan)\b/gi, "AI")
    .replace(/\b(?:machine learning|pembelajaran mesin)\b/gi, "ML")
    .replace(/\buser interface\b/gi, "UI")
    .replace(/\buser experience\b/gi, "UX");
}

function terms(q: string) {
  return [
    ...new Set(
      (abbreviate(q).match(/\b[a-z]{2,5}\b/gi) ?? [])
        .filter((word) => word.toLowerCase() !== "it" || word === "IT")
        .map((word) =>
          word.toLowerCase() === "iot" ? "IoT" : word.toUpperCase(),
        )
        .filter((word) => names.has(word)),
    ),
  ];
}

// Only resolve a comparison locally when we can address the entire request.
// Qualifiers like "in Python" or "for my project" need the full model.
const comparisons: Record<string, [string, string]> = {
  "AI/ML": [
    "**AI (Artificial Intelligence)** adalah bidang yang mencakup sistem yang melakukan tugas seperti mengenali pola atau mengambil keputusan. **Machine learning (ML)** adalah bagian dari AI yang mempelajari pola dari data. AI juga bisa bekerja dengan aturan yang ditulis manusia.\n\nMisalnya, penyaring spam berbasis aturan menandai email yang memuat frasa tertentu. Penyaring berbasis ML belajar dari contoh email yang sudah ditandai sebagai spam atau bukan spam.",
    "**Artificial intelligence (AI)** is the broader field of building systems that perform tasks such as recognising patterns or making decisions. **Machine learning (ML)** is a branch of AI that learns patterns from data. AI can also use hand-written rules.\n\nFor example, a rule-based spam filter flags emails containing specific phrases. An ML filter learns from examples of emails labelled as spam or legitimate.",
  ],
  "UI/UX": [
    "**UI (User Interface)** adalah bagian produk yang dilihat dan digunakan. **UX (User Experience)** adalah pengalaman seseorang saat menyelesaikan tugas dengan produk itu.\n\nPada aplikasi pemesanan, warna dan posisi tombol Bayar termasuk UI. Kemudahan mengecek total dan menyelesaikan pembayaran termasuk UX.",
    "**UI (User Interface)** is what people see and interact with. **UX (User Experience)** is the experience of completing a task with the product.\n\nFor example, the colour and position of a Pay button are UI. How easy it is to check the total and complete the purchase is UX.",
  ],
  "CSS/HTML": [
    "**HTML** menyusun isi halaman web. **CSS** mengatur tampilannya. Misalnya, HTML membuat tombol, sedangkan CSS menentukan warna, ukuran, dan jarak tombol itu.",
    "**HTML** defines the content and structure of a web page. **CSS** controls its presentation. For example, HTML creates a button and CSS sets its colour, size and spacing.",
  ],
};

function comparison(q: string, keys: string[], en: boolean) {
  if (
    keys.length !== 2 ||
    !/\b(beda|bedanya|perbedaan|bandingkan|vs|versus|compare|difference|differ)\b/i.test(
      q,
    )
  )
    return;
  const pair = comparisons[[...keys].sort().join("/")];
  if (!pair) return;
  const rest = abbreviate(q)
    .replace(
      /\b(ai|ml|ui|ux|html|css|apa|itu|jelaskan|tolong|antara|dan|dengan|satu|contoh|sederhana|singkat|secara|beri|berikan|beda|bedanya|perbedaan|bandingkan|vs|versus|what|is|the|how|do|compare|difference|differ|between|and|please|explain|give|with|a|an|one|simple|example)\b/gi,
      "",
    )
    .replace(/[\s.,!?-]/g, "");
  if (!rest) return pair[en ? 1 : 0];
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
  const q = normalize(abbreviate(raw));
  const en = lang === "en";
  const wantsCourses = courses.test(q);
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
  const contrast = comparison(q, keys, en);
  if (contrast) return contrast;
  if (!keys.length) {
    if (
      subject === raw &&
      follow &&
      !wantsCourses &&
      (expansion.test(q) || /singkatan/.test(q))
    )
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
  if (otherMeaning(subject)) return;
  // Only use a direct answer if we can answer the entire request. A known
  // acronym inside a longer task is context, not necessarily its subject.
  if (!follow) {
    const rest = q
      .replace(/\b[a-z]{2,5}\b/g, (word) =>
        keys.includes(word === "iot" ? "IoT" : word.toUpperCase()) ? "" : word,
      )
      .replace(
        /\b(?:apa|itu|dari|adalah|arti|pengertian|maksud|singkatan|kepanjangan|panjang|definisi|makna|jelaskan|tolong|dan|atau|saja|ya|dong|what|do|does|is|are|stand|stands|for|full|form|name|of|the|and|or|meaning|mean|define|please|abbreviation|expand)(?:nya)?\b/g,
        "",
      )
      .replace(
        /\b(?:dalam bahasa inggris|dalam bahasa indonesia|in english|in indonesian)\b/g,
        "",
      )
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    let remainder = rest;
    if (keys.includes("SAP"))
      remainder = remainder.replace(
        /\b(?:dalam|pada|konteks|ujian|sertifikasi|perangkat lunak|in|certification|exam)\b/g,
        "",
      );
    if (wantsCourses && keys.length === 1 && keys[0] === "AI")
      remainder = remainder.replace(
        /\b(?:mata kuliah|matakuliah|matkul|kurikulum|pelajaran|yang|di|ampu|diampu|dipelajari|umumnya|biasanya|umum|bidang|courses?|subjects?|typical|curriculum)(?:nya)?\b/g,
        "",
      );
    if (remainder.trim()) return;
  }
  if (wantsCourses && (keys.length !== 1 || keys[0] !== "AI")) return;
  if (!expand && keys.some((key) => !concepts[key])) return;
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
    if (key === "AI" && !en)
      text += " Dalam bahasa Indonesia, AI berarti **kecerdasan buatan**.";
    if (!wantsCourses && (!expand || definition.test(raw)))
      text += " " + (concepts[key]?.[en ? 1 : 0] ?? "");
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
