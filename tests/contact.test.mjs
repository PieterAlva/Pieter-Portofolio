import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { validate, requiredAttachment, maxBytes, chunkBytes } from "../src/lib/validation.ts";
import { prepare } from "../src/lib/attachment.ts";
import { projects } from "../src/data/projects.ts";
test("validates, trims and rejects ambiguous inputs", () => {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    name: "  Test ",
    email: "test@example.com",
    phone: "081234567890",
    subject: "Hello",
    message: "A message\nfor you",
  }))
    data.set(key, value);
  assert.equal(validate(data).name, "Test");
  for (const [key, value] of Object.entries({
    name: "a",
    email: "x@y",
    subject: "\rHidden\nheader",
    message: "X".repeat(4001),
  })) {
    const before = data.get(key);
    data.set(key, value);
    assert.equal(validate(data), null);
    data.set(key, before);
  }
  data.append("subject", "another");
  assert.equal(validate(data), null);
});
test("exactly one nonempty attachment is required", () => {
  const data = new FormData();
  assert.equal(requiredAttachment(data), null);
  data.set("image", "fake.png");
  assert.equal(requiredAttachment(data), null);
  data.set("image", new File([], "empty.png"));
  assert.equal(requiredAttachment(data), null);
  const file = new File(["data"], "sample.png");
  data.set("image", file);
  assert.equal(requiredAttachment(data), file);
  data.append("image", file);
  assert.equal(requiredAttachment(data), null);
});
test("WhatsApp number is required and kept separate from the message", () => {
  const data = new FormData();
  const base = {name: "Test", email: "a@example.com", subject: "Hi", message: "Hello"};
  for (const [key, value] of Object.entries(base)) data.set(key, value);
  assert.equal(validate(data), null);
  data.set("phone", "");
  assert.equal(validate(data), null);
  data.set("phone", "   ");
  assert.equal(validate(data), null);
  for (const phone of ["081234567890", "+62 812-3456-7890", "+1 (202) 555-0123"]) {
    data.set("phone", phone);
    assert.deepEqual(validate(data), { ...base, phone });
  }
  for (const phone of ["123", "0812abc3456", "1".repeat(16), "0812\n3456", "--------"]) {
    data.set("phone", phone);
    assert.equal(validate(data), null);
  }
  data.set("phone", "08123456789");
  data.append("phone", "08123456789");
  assert.equal(validate(data), null);
});
test("rejects disguised, oversized and wide files", async () => {
  for (const bytes of [
    Buffer.from("hello"),
    Buffer.alloc(maxBytes + 1),
    await sharp({
      create: { width: 6001, height: 1, channels: 3, background: "red" },
    })
      .png()
      .toBuffer(),
  ]) {
    await assert.rejects(
      prepare(new File([bytes], "x.jpg", { type: "image/jpeg" })),
    );
  }
});
test("accepts JPG, PNG and WebP, preserves formats and removes metadata", async () => {
  for (const format of ["jpeg", "png", "webp"]) {
    const bytes = await sharp("public/images/pieter-profile.jpg")
      .withExif({ IFD0: { Artist: "TEST" } })
      .toFormat(format)
      .toBuffer();
    const processed = await prepare(new File([bytes], "img." + format));
    const metadata = await sharp(Buffer.from(processed.image, "base64")).metadata();
    assert.equal(metadata.format, format);
    assert.equal(processed.extension, format === "jpeg" ? "jpg" : format);
    assert.equal(metadata.exif, undefined);
  }
});
test("preserves PDF bytes and rejects forged or truncated documents", async () => {
  const bytes = readFileSync("public/Pieter Alva Pradana-CV Revisi.pdf");
  const pdf = (b) => new File([b], "doc.pdf", {type:"application/pdf"});
  const output = await prepare(pdf(bytes));
  assert.equal(output.extension, "pdf");
  assert.deepEqual(Buffer.from(output.image, "base64"), bytes);
  for (const invalid of [bytes.subarray(0,200), "%PDF-1.7\nstartxref\n12\n%%EOF", "text", Buffer.alloc(maxBytes + 1)])
    await assert.rejects(prepare(pdf(invalid)));
});
test("15 MiB PDF is accepted and an extra byte is rejected", async () => {
  assert.equal(maxBytes, 15 * 1024 * 1024);
  const source = readFileSync("public/Pieter Alva Pradana-CV Revisi.pdf");
  const end = source.lastIndexOf("startxref");
  const file = new File([source.subarray(0, end), Buffer.alloc(maxBytes - source.length, 32),
    source.subarray(end)], "boundary.pdf", {type: "application/pdf"});
  const result = await prepare(file);
  assert.equal(Buffer.from(result.image, "base64").length, maxBytes);
  await assert.rejects(prepare(new File([file, " "], "large.pdf")), /size/);
});
test("temporary parts are scoped to the message and removed after assembly", () => {
  const storage = new Map();
  const cache = {
    put: (key, value) => storage.set(key,value),
    get: (key) => storage.get(key),
    putAll: (entries) => {
      for (const [key,value] of Object.entries(entries)) {
        assert.ok(value.length <= 100000);
        storage.set(key,value);
      }
    },
    getAll: (keys) => Object.fromEntries(keys.map(k => [k, storage.get(k)])),
    removeAll: (keys) => keys.forEach(k => storage.delete(k)),
  };
  const context = { CacheService: { getScriptCache: () => cache } };
  vm.runInNewContext(readFileSync("integrations/Pieter.gs", "utf8"), context);
  context.json_ = (v) => v;
  const part = {part:"0", id:crypto.randomUUID(), sender:"test", action:"take"};
  const image = Buffer.alloc(chunkBytes, 42).toString("base64");
  assert.ok(context.part_({...part, action:"stage", image}).ok);
  assert.equal(context.part_({...part, id:crypto.randomUUID()}).ok, false);
  assert.equal(context.part_(part).image, image);
  assert.equal(context.part_(part).ok, false);
});
test("Apps Script simulation guards formulas and recognizes retries", () => {
  const rows = [];
  const sheet = {
    getLastRow: () => 5 + rows.length,
    autoResizeRows() {},
    getMaxRows: () => 1000,
    getRange: (_row, col) => ({
      setWrap() {},
      setNumberFormat() {},
      getDisplayValues: () => _row === "B5:J5"
        ? [["Diterima (WIB)", "Nama", "Email", "HP/WhatsApp", "Subjek", "Isi pesan", "Lampiran Drive", "Status", "ID pesan"]]
        : rows.map((r) => [r[8]]),
    getValues: () => [rows[_row - 6].slice(col - 2)],
      setValues: ([row]) => rows.push(row),
    }),
  };
  const context = {
    CacheService: {
      getScriptCache: () => ({ get: () => null, put: () => {} }),
    },
    Utilities: { formatDate: () => "time" },
    SpreadsheetApp: { flush: () => {} },
  };
  vm.runInNewContext(readFileSync("integrations/Pieter.gs", "utf8"), context);
  context.openInbox_ = () => sheet;
  context.json_ = (v) => v;
  const input = {
    id: crypto.randomUUID(),
    name: "=2+2",
    subject: "@test",
    email: "a@example.com",
    message: " -1+1",
  };
  for (let i = 0; i < 2; i++) {
    const saved = context.save_({}, input);
    assert.equal(saved.id, input.id);
    assert.equal(saved.created, i === 0);
  }
  assert.equal(rows.length, 1);
  assert.equal(rows[0][1], "'=2+2");
  assert.equal(rows[0][4], "'@test");
  assert.equal(rows[0][5], "' -1+1");
  assert.equal(rows[0][7], "Baru");
  const next = { ...input, id: crypto.randomUUID(), phone: "+62 812-3456-7890" };
  assert.equal(context.save_({}, next).id, next.id);
  assert.equal(rows[1][3], "'+62 812-3456-7890");
  assert.equal(rows[1][5], "' -1+1");
  context.save_({}, { ...input, id: crypto.randomUUID(), message: "HP/WhatsApp: 081234567890\n\nActual message" });
  assert.equal(rows[2][3], "081234567890");
  assert.equal(rows[2][5], "Actual message");
});
test("attachments use private Indonesian month folders at the WIB year boundary", () => {
  const folders = [];
  const root = {
    getFoldersByName(title) {
      const found = folders.filter(f => f.title === title);
      return { hasNext: () => found.length > 0, next: () => found.shift() };
    },
    createFolder(title) {
      const folder = { title, getSharingAccess: () => "private", getEditors: () => [], getViewers: () => [] };
      folders.push(folder);
      return folder;
    },
  };
  const context = {
    DriveApp: { Access: { PRIVATE: "private" } },
    Utilities: { formatDate(date, zone, format) {
      assert.equal(zone, "Asia/Jakarta");
      assert.equal(format, "yyyy-MM");
      return new Date(date.getTime() + 7 * 3600000).toISOString().slice(0, 7);
    } },
  };
  vm.runInNewContext(readFileSync("integrations/Pieter.gs", "utf8"), context);
  const before = new Date("2026-12-31T16:59:59Z");
  const after = new Date("2026-12-31T17:00:00Z");
  const dec = root.createFolder("Desember 2026");
  assert.equal(context.attachmentFolder_(root, before), dec);
  assert.equal(context.attachmentFolder_(root, after).title, "Januari 2027");
  assert.equal(folders.length, 2);
  dec.getViewers = () => ["viewer"];
  assert.throws(() => context.attachmentFolder_(root, before), /privacy/);
  root.createFolder("Januari 2027");
  assert.throws(() => context.attachmentFolder_(root, after), /duplicate/);
});
test("nine unique projects include both languages", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, 9);
  for (const p of projects)
    assert.equal(
      readFileSync("public/images/projects/" + p.file).toString("ascii", 8, 12),
      "WEBP",
    );
  for (const p of projects)
    for (const field of [
      "title",
      "description",
      "solution",
      "problem",
      "goal",
      "features",
    ])
      for (const lang of ["en", "id"]) assert.ok(p[field][lang].length);
});
