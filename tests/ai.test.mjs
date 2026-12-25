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
    if (specifier === "./chat") return next("./chat.ts", context);
    return next(specifier, context);
  },
});
const { lookup, linkFor } = await import("../src/lib/ai/portfolio.ts");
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
