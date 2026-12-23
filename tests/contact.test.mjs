import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { validate, inboxFields } from "../src/lib/validation.ts";
import { prepare } from "../src/lib/attachment.ts";
import { projects } from "../src/data/projects.ts";
test("validates, trims and rejects ambiguous inputs", () => {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    name: "  Test ",
    email: "test@example.com",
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
test("optional WhatsApp number is validated and included in the inbox message", () => {
  const data = new FormData();
  const base = {name: "Test", email: "a@example.com", subject: "Hi", message: "Hello"};
  for (const [key, value] of Object.entries(base)) data.set(key, value);
  assert.deepEqual(inboxFields(validate(data)), base);
  data.set("phone", "");
  assert.deepEqual(inboxFields(validate(data)), base);
  for (const phone of ["081234567890", "+62 812-3456-7890", "+1 (202) 555-0123"]) {
    data.set("phone", phone);
    assert.equal(inboxFields(validate(data)).message, "HP/WhatsApp: " + phone + "\n\nHello");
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
    Buffer.alloc(2097153),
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
test("accepts JPG, PNG and WebP, converts and removes metadata", async () => {
  for (const format of ["jpeg", "png", "webp"]) {
    const bytes = await sharp("public/images/pieter-profile.jpg")
      .withExif({ IFD0: { Artist: "TEST" } })
      .toFormat(format)
      .toBuffer();
    const processed = await prepare(new File([bytes], "img." + format));
    const metadata = await sharp(Buffer.from(processed, "base64")).metadata();
    assert.equal(metadata.format, "webp");
    assert.equal(metadata.exif, undefined);
  }
});
test("Apps Script simulation guards formulas and recognizes retries", () => {
  const rows = [];
  const sheet = {
    getLastRow: () => 5 + rows.length,
    getMaxRows: () => 1000,
    getRange: (_row, col) => ({
      getDisplayValues: () => rows.map((r) => [r[7]]),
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
  for (let i = 0; i < 2; i++)
    assert.equal(context.save_({}, input).id, input.id);
  assert.equal(rows.length, 1);
  assert.equal(rows[0][1], "'=2+2");
  assert.equal(rows[0][3], "'@test");
  assert.equal(rows[0][4], "' -1+1");
  assert.equal(rows[0][6], "Baru");
  const next = { ...input, id: crypto.randomUUID(), phone: "+62 812-3456-7890" };
  assert.equal(context.save_({}, inboxFields(next)).id, next.id);
  assert.equal(rows[1][4], "HP/WhatsApp: +62 812-3456-7890\n\n -1+1");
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
