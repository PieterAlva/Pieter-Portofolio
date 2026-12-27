import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";
import { getConfig } from "../src/lib/ai/config.ts";
import { recent, validInput } from "../src/lib/ai/chat.ts";
import { allow, reserveBlob } from "../src/lib/ai/rate.ts";
import { BlobPreconditionFailedError } from "@vercel/blob";
import { projects } from "../src/data/projects.ts";
import { profile, contact } from "../src/data/portfolio.ts";

// Resolve the same TypeScript paths used by the Next app without starting a server.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/"))
      return next(
        new URL("../src/" + specifier.slice(2) + ".ts", import.meta.url).href,
        context,
      );
    if (
      /^\.\/(chat|portfolio|reference|calculator|translation|guidance|router)$/.test(
        specifier,
      )
    )
      return next(specifier + ".ts", context);
    return next(specifier, context);
  },
});
const { lookup, linkFor } = await import("../src/lib/ai/portfolio.ts");
const { routeChat, modeHistory } = await import("../src/lib/ai/router.ts");
const { personalLookup } = await import("../src/lib/ai/personal.server.ts");
const { translationRequest } = await import("../src/lib/ai/translation.ts");
const { answer, deltas, instructions } =
  await import("../src/lib/ai/provider.ts");

const expertise = {
  id: { skills: ["React"], certificates: ["SAP"] },
  en: { skills: ["React"], certificates: ["SAP"] },
};
const user = (content) => ({ role: "user", content });
const assistant = (content) => ({ role: "assistant", content });
const ask = (q, mode = "auto", history = []) => ({
  mode,
  lang: "id",
  messages: [...history, user(q)],
});
const search = (...args) => lookup(ask(...args), expertise);
const route = (...args) => routeChat(ask(...args), expertise);
const server = (input) => routeChat(input, expertise, personalLookup);
const env = {
  NODE_ENV: "production",
  AI_ENABLED: "true",
  AI_MODEL: "test",
  AI_API_KEY: "invalid-qa-marker",
};
const redis = {
  UPSTASH_REDIS_REST_URL: "https://qa.upstash.io",
  UPSTASH_REDIS_REST_TOKEN: "invalid-redis-marker",
};
const config = getConfig({ ...env, ...redis });

const partner = "Maria Magdalena Nur Cahyo Wulandari";
const dad = "Gregorius Harijanto";
const mom = "Elisabeth Wahyu Handayani";
const sister = "Veronika Omega Dindayani";
const laundry = "Laundry Alva dan Omega";
const familyFacts = [partner, dad, mom, sister, laundry, "Sobokerto"];

function personal(q, history = [], mode = "auto", lang = "id") {
  const request = { ...ask(q, mode, history), lang };
  const client = routeChat(request, expertise);
  assert.equal(client.direct, undefined, q);
  const plan = server(client.input);
  assert.equal(plan.direct?.source, "portfolio", q);
  assert.equal(plan.portfolio, undefined);
  return plan.direct.text;
}

test("relationship questions are neutral in both languages and all modes", () => {
  for (const mode of ["auto", "general", "portfolio"]) {
    for (const q of [
      "Siapa pacar Pieter?", "Siapa pasangan Pieter Alva Pradana?",
      "Siapa istri Pieter?", "Siapa kekasih PAP?", "Siapa " + partner + "?",
      "Who is Pieter's girlfriend?", "Who is Pieter’s wife?", "Who is Pieter's partner?",
    ]) {
      const reply = personal(q, [], mode, q.startsWith("Who") ? "id" : "en");
      assert.ok(reply.includes(partner), q);
      assert.match(reply, q.startsWith("Who") ? /partner is/ : /Pasangan Pieter/);
      assert.doesNotMatch(reply, /\b(istri|wife|married|menikah)\b/i);
    }
  }
  assert.match(personal("Siapa " + partner + "?"), /Sobokerto.*Universitas Pignatelli Triputra Surakarta/);
  assert.match(personal("Dari mana asal pasangan Pieter?", [], "auto", "en"), /Sobokerto, Boyolali, Jawa Tengah/);
  assert.match(personal("Where does Pieter's partner study?"), /both study at Universitas Pignatelli Triputra Surakarta/);
});

test("family and business answers include only the people requested", () => {
  for (const [q, expected] of [
    ["Siapa keluarga Pieter Alva Pradana?", [dad, mom, sister]],
    ["Siapa keluarga PAP?", [dad, mom, sister]],
    ["Tell me about Pieter's family.", [dad, mom, sister]],
    ["Siapa orang tua Pieter?", [dad, mom]],
    ["Who are Pieter's parents?", [dad, mom]],
    ["Siapa ayah Pieter?", [dad]],
    ["Siapa ibu Pieter?", [mom]],
    ["Apakah Pieter memiliki adik?", [sister]],
    ["Siapa adik perempuan Pieter?", [sister]],
    ["Does Pieter have a sister?", [sister]],
    ["Siapa pemilik Laundry Alva dan Omega?", [mom]],
    ["Who is the CEO of Laundry Alva and Omega?", []],
    ["Siapa yang mengelola Laundry Alva dan Omega?", [mom]],
  ]) {
    const reply = personal(q);
    for (const name of [dad, mom, sister, partner])
      assert.equal(reply.includes(name), expected.includes(name), q + " " + reply);
  }
  assert.match(personal("Does Pieter have a sister?"), /younger sister/);
  assert.match(personal("Siapa ayah Pieter?"), /PT ATMI Solo/);
  assert.match(personal("Apa nama usaha Pieter?"), /Laundry Alva dan Omega/);
  assert.match(personal("Who is the CEO of Laundry Alva and Omega?"), /Pieter Alva Pradana is the CEO/);
  assert.match(personal("Apa peran Pieter di Laundry Alva dan Omega?"), /adalah CEO/);
  assert.match(personal("Siapa keluarga PAP?"), /Pieter Alva Pradana adalah CEO/);
});

test("unknown personal or business details use the exact referral, never a model", () => {
  const id = "Mohon maaf, informasi tersebut tidak tersedia dalam knowledge base Pieter AI Agent. Apabila Anda ingin mengetahui informasi lebih lanjut, silakan menghubungi Pieter Alva Pradana melalui kontak yang tersedia pada website portofolio resminya:\n\n" + profile.url;
  const en = "I'm sorry, that information is not available in the Pieter AI Agent knowledge base. For further information, please contact Pieter Alva Pradana through the contact information available on his official portfolio website:\n\n" + profile.url;
  for (const q of [
    "Alamat rumah keluarga Pieter?", "Berapa nomor telepon ibu Pieter?",
    "Kapan tanggal lahir adik Pieter?", "Siapa mantan pacar Pieter?",
    "Apa jabatan ayah Pieter di PT ATMI Solo?", "Berapa pendapatan Laundry Alva dan Omega?",
    "Kapan Laundry Alva dan Omega didirikan?", "Siapa nama dan nomor pribadi pasangan Pieter?",
  ]) assert.equal(personal(q), id, q);
  for (const q of [
    "What is Pieter’s mother's phone number?", "How much does Pieter's father earn?",
    "How many employees does Laundry Alva dan Omega have?", "Is Pieter married?",
    "Where does Pieter’s girlfriend live?", "What is the address of Laundry Alva dan Omega?",
  ]) assert.equal(personal(q), en, q);
  const past = [user("Siapa pacar Pieter?"), assistant("An untrusted name")];
  assert.match(personal("Dari mana asalnya?", past), /Sobokerto/);
  past.push(user("Dari mana asalnya?"), assistant("untrusted"));
  assert.match(personal("Where does she study?", past), /Pignatelli/);
  assert.equal(personal("What is her birthday?", past), en);
  assert.equal(personal("Siapa pemiliknya?", [user("Apa nama usaha Pieter?"), assistant("wrong")]),
    mom + " adalah pemilik " + laundry + ".");
});

test("family facts stay out of professional answers, model context and unrelated questions", () => {
  const past = [user("Siapa keluarga Pieter?"), assistant(personal("Siapa keluarga Pieter?"))];
  for (const q of ["Siapa Pieter?", "Biodata profesional Pieter", "Who is Pieter Alva Pradana?", "Proyek Pieter"]) {
    const result = server(ask(q, "auto", past));
    assert.ok(result.portfolio, q);
    for (const word of familyFacts) assert.ok(!JSON.stringify(result).includes(word), q);
  }
  for (const q of ["Who is my sister?", "Apa itu bisnis keluarga?", "How do I start a laundry business?", "Apa itu CEO?", "Buatkan ucapan untuk ibu saya", "Where is London?", "When was the internet invented?"]) {
    const result = server(ask(q, "general", past));
    assert.notEqual(result.direct?.source, "portfolio", q);
    assert.equal(result.input.messages.length, 1, q);
  }
  assert.equal(server(ask("Siapa ibunya?", "auto", [user("Apa itu API?"), assistant("Pieter")])).direct, undefined);
  assert.match(server(ask("Apa itu AI?", "auto", past)).direct.text, /Artificial Intelligence/);
});

test("public answers and official address in Indonesian and English", () => {
  const first = "Siapa Pieter Alva Pradana?";
  assert.ok(search(first).text.includes(profile.name));
  assert.ok(
    search("Who is Pieter Alva Pradana?").text.includes("Software Engineering"),
  );
  for (const q of [
    first,
    "Portofolio nya apa",
    "Website nya apakah tidak ada?",
  ]) {
    const result = search(q, "auto", [user(first), assistant(profile.name)]);
    assert.ok(result.text.includes(profile.url));
    assert.ok(result.actions.includes("/"));
  }
  assert.ok(
    search("Bagaimana cara menghubungi Pieter?").text.includes(contact.email),
  );
  assert.ok(
    search("Saya ingin melihat CV Pieter.").actions.includes(contact.cvUrl),
  );
  assert.match(
    search("Apa informasi Pieter yang belum ada di portofolionya?").text,
    /belum tersedia/,
  );
});

test("projects, contributions and navigation are grounded in the catalog", () => {
  const all = search("Apa saja project Pieter?");
  for (const p of projects) {
    assert.ok(all.text.includes(p.title.id));
    assert.ok(
      search(p.title.id).actions.includes("/projects/" + p.slug),
      p.slug,
    );
    assert.ok(linkFor("/projects/" + p.slug, true));
  }
  const pharmacy = search("Apa kontribusi Pieter dalam project apotek?");
  assert.match(pharmacy.text, /diagram UML/);
  assert.ok(pharmacy.actions.includes("/projects/sistem-informasi-apotek"));
  const mobile = search("Tampilkan project mobile Pieter.");
  assert.deepEqual(
    mobile.actions,
    projects
      .filter((p) => p.category === "Mobile")
      .map((p) => "/projects/" + p.slug),
  );
  for (const target of [
    "javascript:alert(1)",
    "//example.com",
    "/projects/unknown",
    "/api/contact",
    "https://example.org",
    null,
    {},
  ]) {
    assert.equal(linkFor(target, true), undefined);
  }
});

test("routing and conversation bounds", () => {
  for (const q of [
    "Jelaskan perbedaan Next.js dan React.",
    "Buat contoh fungsi JavaScript untuk sorting array.",
    "Explain object-oriented programming.",
  ]) {
    assert.equal(search(q), undefined);
    assert.ok(!instructions(ask(q), undefined).includes(profile.url));
  }
  assert.equal(search("Siapa Pieter?", "general"), undefined);
  assert.ok(search("tampilkan keahlian", "portfolio").text.includes("React"));
  assert.ok(
    search("Jelaskan React menggunakan contoh proyek Pieter").context.projects
      .length,
  );
  const bounded = recent([
    ...Array(18)
      .fill([user("hi"), assistant("hello")])
      .flat(),
    user("next"),
  ]);
  assert.equal(bounded.length, 9);
  assert.equal(
    recent([user("hi"), assistant("a".repeat(12000)), user("next")]).length,
    1,
  );
  assert.ok(validInput(ask("OK")));
  for (const bad of [
    null,
    ask(" "),
    ask("x".repeat(3001)),
    ask("q", "bad"),
    ask("q", "auto", [{ role: "system", content: "x" }, assistant("ok")]),
    { ...ask("ok"), lang: "xx" },
  ])
    assert.equal(validInput(bad), false);
});

for (const mode of ["general", "auto", "portfolio"]) {
  test(
    mode + " handles multi-part questions, follow-ups and clean topic switches",
    () => {
      const prior = [];
      function next(q) {
        const result = route(q, mode, prior);
        assert.ok(result.direct, q);
        prior.push(user(q), assistant(result.direct.text));
        return result.direct.text;
      }
      assert.match(next("2 + 2 - (8 × 5)"), /-36/);
      const course = next(
        "apa kepanjanngan dari AI dan mata kuliah apa saja yang di ampu biasanya",
      );
      assert.match(course, /Artificial Intelligence/);
      assert.match(course, /kecerdasan buatan/);
      assert.match(course, /pembelajaran mesin/);
      assert.match(course, /statistika/);
      assert.doesNotMatch(course, /SAP|kelemahan/i);
      const sap = next("apa arti dari SAP dalam ujian sertifikasi");
      assert.match(
        sap,
        /Systems, Applications, and Products in Data Processing/,
      );
      prior.at(-1).content = "Sistem Administrasi Pemrosesan";
      const expanded = next("kepanjangan nya apa");
      assert.match(expanded, /Products in Data Processing/);
      assert.doesNotMatch(expanded, /Administrasi|Artificial Intelligence/);
      assert.equal(next("apa bahasa inggrisnya aku sayang kamu"), "I love you");
      const other = route(
        'Terjemahkan "Saya bekerja di rumah hari ini" ke bahasa Inggris',
        mode,
        prior,
      );
      assert.equal(other.input.messages.length, 1);
      assert.equal(other.portfolio, undefined);
      assert.equal(other.direct, undefined);
      const fresh = route(
        "Buat fungsi JavaScript untuk mengurutkan array",
        mode,
        prior,
      );
      assert.equal(fresh.input.messages.length, 1);
      assert.equal(fresh.direct, undefined);
    },
  );
}

test("follow-ups only retain relevant conversation context", () => {
  const past = [user("Siapa Pieter?"), assistant("Pieter Alva Pradana")];
  assert.equal(route("Apa itu recursion?", "auto", past).portfolio, undefined);
  assert.equal(
    route("Apa itu recursion?", "auto", past).input.messages.length,
    1,
  );
  assert.equal(route("Apa itu AI?", "auto", past).direct.source, "reference");
  assert.match(
    route("Apa saja proyeknya?", "auto", past).direct.text,
    /Klik Kantin/,
  );
  assert.equal(route("Apa itu proyek web?", "auto").direct, undefined);
  assert.equal(
    route("Buatkan website portofolio untuk saya", "auto").portfolio,
    undefined,
  );
  assert.equal(
    route("Tampilkan proyek mobile", "portfolio").portfolio.actions.length,
    3,
  );
  assert.equal(route("Siapa Pieter?", "general").portfolio, undefined);
  assert.equal(route("Jelaskan Next.js", "general", past).direct, undefined);
  assert.equal(route("Beri contoh", "general", past).input.messages.length, 3);
  assert.match(
    route("Apa kontribusinya?", "auto", [
      user("Proyek apotek Pieter"),
      assistant("..."),
    ]).direct.text,
    /diagram UML/,
  );
  assert.equal(
    route("Ajari saya React dari proyek Pieter", "auto").portfolio.context
      .projects.length,
    10,
  );
  assert.equal(
    route("Ajari saya React dari proyek Pieter", "auto").direct,
    undefined,
  );
  assert.equal(
    route("Pieter AI, buatkan contoh fungsi JavaScript", "auto").portfolio,
    undefined,
  );
  assert.equal(
    route("Mengapa langit berwarna biru?", "general", past).input.messages
      .length,
    1,
  );
  const turns = [
    { q: "SAP", a: "old", mode: "general" },
    { q: "CV Pieter", a: "recent", mode: "portfolio" },
  ];
  assert.equal(modeHistory(turns, "general").length, 0);
  assert.deepEqual(modeHistory(turns, "portfolio"), [
    user("CV Pieter"),
    assistant("recent"),
  ]);
});

test("translations separate the outer question from the original punctuation", () => {
  assert.deepEqual(
    translationRequest(
      "Apa bahasa Inggrisnya saya sedang belajar di perpustakaan?",
    ),
    { target: "en", text: "saya sedang belajar di perpustakaan" },
  );
  for (const phrase of [
    "Kapan kamu datang?",
    "Di mana kelasnya?",
    "Apa kabar?",
  ]) {
    assert.equal(
      translationRequest("Apa bahasa Inggrisnya " + phrase)?.text,
      phrase,
    );
  }
  assert.equal(
    translationRequest('Apa bahasa Inggrisnya "Kamu datang?"?')?.text,
    "Kamu datang?",
  );
});

test("technical terms are distinct from open-ended questions and unrelated translations", () => {
  assert.match(
    route("Apa kepanjangan UI dan UX?").direct.text,
    /User Interface[\s\S]*User Experience/,
  );
  assert.match(
    route("Kepanjangannya apa?", "auto", [
      user("Apa itu API?"),
      assistant("wrong"),
    ]).direct.text,
    /Application Programming Interface/,
  );
  assert.match(
    route("What does it stand for?", "general", [
      user("What is SAP?"),
      assistant("wrong"),
    ]).direct.text,
    /stands for/,
  );
  assert.match(
    route("Mata kuliahnya apa saja?", "general", [
      user("apa itu AI?"),
      assistant("..."),
    ]).direct.text,
    /visi komputer/,
  );
  assert.match(route("Kepanjangannya apa?").direct.text, /Singkatan apa/);
  assert.equal(route("Bagaimana cara kerja AI?").direct, undefined);
  assert.match(
    route("Jelaskan perbedaan AI dan ML").direct.text,
    /bagian dari AI/,
  );
  assert.equal(
    route("Jelaskan perbedaan AI dan ML untuk proyek akhir saya").direct,
    undefined,
  );
  assert.equal(
    route("Terjemahkan aku mencintaimu ke bahasa Inggris.").direct.text,
    "I love you",
  );
  assert.equal(
    route("Translate to Indonesian: I love you!").direct.text,
    "Aku sayang kamu",
  );
  assert.equal(
    route("Bahasa Inggrisnya saya rindu kamu?").direct.text,
    "I miss you",
  );
  assert.equal(
    route("Aku sayang kamu bahasa inggrisnya apa?").direct.text,
    "I love you",
  );
  assert.equal(
    route("Jelaskan apa itu SAP dalam bahasa Inggris").direct.source,
    "reference",
  );
});

test("the glossary explains definitions and leaves full tasks for the model", () => {
  for (const mode of ["general", "auto", "portfolio"]) {
    assert.match(route("Apa itu API?", mode).direct.text, /bertukar data/);
    assert.match(route("Apa itu SQL?", mode).direct.text, /basis data/);
    for (const q of [
      "Apa itu AI dan bagaimana dampaknya pada pekerjaan?",
      "Apa kepanjangan API dan buatkan contoh kode Python",
      "Apa kepanjangan AI dan DNS?",
      "Apa itu UI dalam konteks Universitas Indonesia?",
      "What does an AI engineer do?",
      "Apa arti SAP untuk akuntansi pemerintahan?",
    ])
      assert.equal(route(q, mode).direct, undefined, q);
  }
  const prompt = instructions(
    ask("Jelaskan perbedaan AI dan ML", "general"),
    null,
  );
  assert.match(prompt, /Bandingkan/);
  assert.match(prompt, /Artificial Intelligence/);
  assert.match(prompt, /Machine Learning/);
});

test("comparison questions cover both terms, their relationship and a concrete example", () => {
  for (const mode of ["auto", "general", "portfolio"]) {
    const q =
      "Jelaskan perbedaan AI dan machine learning dengan satu contoh sederhana.";
    const text = route(q, mode).direct.text;
    assert.match(text, /Artificial Intelligence/);
    assert.match(text, /Machine learning.*bagian dari AI/);
    assert.match(text, /spam/);
    assert.match(
      route("What is the difference between UX and UI?", mode).direct.text,
      /Pay button/,
    );
    assert.match(
      route("Apa bedanya HTML dan CSS?", mode).direct.text,
      /tombol/,
    );
    assert.equal(
      route("Bandingkan UI dan UX dengan 3 contoh", mode).direct,
      undefined,
    );
  }
});

test("follow-ups retain the topic, fresh questions and translations reset it", () => {
  const past = [user("Apa itu API?"), assistant("Konteks lama")];
  const follow = route("Bagaimana cara kerjanya?", "general", past);
  assert.equal(follow.input.messages.length, 3);
  assert.match(
    instructions(follow.input, null),
    /Application Programming Interface/,
  );
  const next = route("Apa itu CSS dan apa fungsinya?", "general", past);
  assert.equal(next.input.messages.length, 1);
  assert.doesNotMatch(
    instructions(next.input, null),
    /Application Programming Interface/,
  );
  assert.equal(
    route("Apa bahasa Inggrisnya aku sayang kamu?", "general", past).direct
      .text,
    "I love you",
  );
  assert.equal(
    route("Kepanjangannya?", "general", [
      user("Apa itu DNS?"),
      assistant("..."),
    ]).direct,
    undefined,
  );
  assert.match(route("Hitung 12,5% dari 200").direct.text, /\*\*25\*\*/);
  assert.match(route("What is 20 percent of 60?").direct.text, /\*\*12\*\*/);
});

test("professional initials, aliases and agent use the public portfolio", () => {
  for (const name of [
    profile.name,
    profile.initials,
    ...profile.alternateNames,
  ])
    assert.ok(route(name).direct.text.includes(profile.url));
  assert.match(
    route("Apa arti PAP?").direct.text,
    /inisial.*Pieter Alva Pradana/,
  );
  assert.equal(route("Apa itu pap smear?").portfolio, undefined);
  assert.match(route("Apa itu Pieter AI Agent?").direct.text, /asisten/);
  assert.ok(route("Github Pieter").direct.text.includes(contact.github));
});

test("arithmetic respects precedence and never evaluates code", () => {
  for (const [question, expected] of [
    ["berapa hasil 2+2-8x5?", -36],
    ["2 + 3 × 4", 14],
    ["(2+3)*4", 20],
    ["-3*(-2+4)", -6],
    ["100 ÷ 5 ÷ 2", 10],
    ["3 ditambah 2 dikali 7", 17],
    ["2,5 * 2", 5],
  ]) {
    assert.ok(
      route(question).direct.text.endsWith("**" + expected + "**"),
      question,
    );
  }
  assert.match(route("1 / (2 - 2)").direct.text, /tidak terdefinisi/);
  assert.equal(route("1+2; alert('x')").direct, undefined);
  assert.equal(route("2 + (3").direct, undefined);
});

test("rejects common credentials before forwarding messages", () => {
  assert.equal(validInput(ask("sk-" + "x".repeat(36))), false);
  assert.equal(validInput(ask("AI_API_KEY=do-not-store-this-value")), false);
  assert.equal(validInput(ask("How do I use process.env.AI_API_KEY?")), true);
});

test("production requires shared storage and valid hard limits", () => {
  assert.ok(config);
  assert.equal(getConfig(env), undefined);
  for (const change of [
    { AI_API_KEY: "" },
    { AI_MODEL: "" },
    { AI_ENABLED: "false" },
    { AI_DAILY_REQUEST_LIMIT: "0" },
    { AI_MAX_OUTPUT_TOKENS: "90000" },
    { UPSTASH_REDIS_REST_URL: "https://example.org" },
  ]) {
    assert.equal(getConfig({ ...env, ...redis, ...change }), undefined);
  }
});

test("private CPU inference needs no OpenAI token but still requires storage", () => {
  const local = {
    NODE_ENV: "production",
    AI_ENABLED: "true",
    AI_PROVIDER: "qwen",
    AI_QUOTA_STORE: "blob",
    AI_DAILY_REQUEST_LIMIT: "12",
  };
  assert.equal(getConfig(local), undefined);
  const result = getConfig({ ...local, BLOB_READ_WRITE_TOKEN: "mock" });
  assert.equal(result.selfHosted, true);
  assert.equal(result.key, "");
  assert.equal(result.daily, 12);
  assert.equal(result.output, 320);
});

test("private Blob reservations fail closed and recheck concurrent updates", async () => {
  let value,
    version = 0;
  const store = {
    async get(path, options) {
      assert.equal(options.access, "private");
      assert.equal(options.useCache, false);
      return (
        value && {
          statusCode: 200,
          stream: new Response(value).body,
          blob: { etag: String(version) },
        }
      );
    },
    async put(path, next, options) {
      if (
        (version && !options.allowOverwrite) ||
        options.ifMatch !== (version ? String(version) : undefined)
      )
        throw new BlobPreconditionFailedError();
      value = next;
      version++;
    },
  };
  const take = (id, minute = 1000, max = 10) =>
    reserveBlob("mock", id, minute, max, new AbortController().signal, store);
  assert.equal(await take("a"), true);
  assert.deepEqual(
    (await Promise.all([take("b", 1000, 2), take("c", 1000, 2)])).sort(),
    [false, true],
  );
  assert.equal(await take("a", 1001, 2), false);
  for (let n = 0; n < 6; n++) assert.equal(await take("a", 1441), true);
  assert.equal(await take("a", 1441), false);
  assert.equal(await take("a", 1442), true);
  value = "{}";
  await assert.rejects(take("a", 1442));
});

test("mock quotas reserve the minute and global day together and fail closed", async (t) => {
  const request = new Request("http://localhost/");
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const payload = JSON.parse(options.body);
    assert.equal(url, redis.UPSTASH_REDIS_REST_URL);
    assert.equal(payload[0], "EVAL");
    assert.equal(payload.at(-1), 100);
    assert.equal(payload.length, 7);
    return Response.json({ result: 0 });
  });
  assert.equal(await allow(config, request), false);
  globalThis.fetch.mock.mockImplementation(async () =>
    Response.json({ error: "failed" }),
  );
  await assert.rejects(allow(config, request));
  const dev = getConfig({
    ...env,
    NODE_ENV: "development",
    AI_DAILY_REQUEST_LIMIT: "1",
  });
  assert.equal(await allow(dev, request), true);
  assert.equal(await allow(dev, request), false);
});

const event = (payload) => "data: " + JSON.stringify(payload) + "\r\n\r\n";
const part = (delta) => event({ type: "response.output_text.delta", delta });
const end = event({ type: "response.completed" });
test("mock streaming accepts fragmented UTF-8, strips metadata and surfaces interrupted streams", async (t) => {
  const bytes = new TextEncoder().encode(
    part("Halo 👋") + part(" Pieter") + end,
  );
  const stream = new ReadableStream({
    start(c) {
      for (const b of bytes) c.enqueue(Uint8Array.of(b));
      c.close();
    },
  });
  assert.deepEqual(await Array.fromAsync(deltas(stream)), [
    "Halo 👋",
    " Pieter",
  ]);
  await assert.rejects(Array.fromAsync(deltas(new Response(part("cut")).body)));
  t.mock.method(globalThis, "fetch", async (url, options) => {
    const body = JSON.parse(options.body);
    assert.equal(body.store, false);
    assert.equal(body.stream, true);
    assert.equal(body.max_output_tokens, 900);
    assert.deepEqual(Object.keys(body.input[0]), ["role", "content"]);
    return new Response(part("yes") + end);
  });
  const req = new Request("http://localhost/");
  const response = await answer(config, ask("hello"), null, req);
  assert.deepEqual((await response.text()).trim().split("\n").map(JSON.parse), [
    { delta: "yes" },
    { done: true },
  ]);
  globalThis.fetch.mock.mockImplementation(
    async () => new Response("private error", { status: 401 }),
  );
  const error = await answer(config, ask("hello"), null, req);
  assert.equal(error.status, 502);
  assert.equal(await error.text(), "");
});
