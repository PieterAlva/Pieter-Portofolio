import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  command,
  wakeCommand,
  matches,
  timeLabel,
  spokenText,
} from "../src/lib/audio/commands.ts";
import { id3, metadata } from "../src/lib/audio/library.ts";

test("wake phrase is anchored, supports one or two utterances and ignores ordinary conversation", () => {
  assert.equal(wakeCommand("Oke Pieter, putar Senja"), "putar Senja");
  assert.equal(wakeCommand("OK, Peter!"), "");
  assert.equal(wakeCommand("volume 35%", true), "volume 35%");
  for (const text of [
    "Pieter",
    "Oke Pieters",
    "tadi oke pieter",
    "putar musik",
  ])
    assert.equal(wakeCommand(text), null);
});
test("manual and spoken actions cover Indonesian and English, including boundaries", () => {
  for (const [phrase, action] of [
    ["hentikan musik", "pause"],
    ["pause the music", "pause"],
    ["lagu sebelumnya", "prev"],
    ["next song", "next"],
    ["lagu selanjutnya", "next"],
    ["bisukan", "mute"],
    ["stop listening", "off"],
    ["buka pemutar musik", "open"],
    ["Who is Pieter?", "ask"],
    ["apa itu volume?", "ask"],
  ]) {
    assert.equal(command(phrase).kind, action, phrase);
  }
  assert.deepEqual(command("kecilkan volumenya"), {
    kind: "volume",
    delta: -0.1,
  });
  assert.deepEqual(command("Turn it up"), { kind: "volume", delta: 0.1 });
  assert.deepEqual(command("set volume to 150%"), { kind: "volume", value: 1 });
  assert.deepEqual(command("volume 0 persen"), { kind: "volume", value: 0 });
  assert.deepEqual(command("putarkan musik"), { kind: "play", query: "" });
  assert.deepEqual(command("who is Peter?"), {
    kind: "ask",
    text: "who is Pieter?",
  });
  assert.deepEqual(command("Who is Peter Parker?"), {
    kind: "ask",
    text: "Who is Peter Parker?",
  });
  assert.deepEqual(command("Play orbit by Sound"), {
    kind: "play",
    query: "orbit sound",
  });
  assert.deepEqual(command("Cari lagu Senja"), {
    kind: "search",
    query: "senja",
  });
});
test("tracks are searchable across artist and title, ignoring punctuation and accents", () => {
  const t = { title: "Sénja!", artist: "PAP / Sound" };
  assert.ok(matches(t, "sound senja"));
  assert.ok(matches(t, "PAP"));
  assert.ok(!matches(t, "Orbit"));
});
test("the shipped recordings carry title and artist tags; malformed tags fall back to filename", async () => {
  for (const title of ["Senja", "Orbit"]) {
    const data = await readFile(
      new URL(
        "../public/audio/" + title.toLowerCase() + ".mp3",
        import.meta.url,
      ),
    );
    assert.ok(data.length > 500000);
    assert.deepEqual(id3(data), { title, artist: "PAP / Sound" });
    assert.deepEqual(id3(data.slice(0, 18)), {});
  }
  assert.deepEqual(await metadata(new File(["abc"], "Sore - Kembali.wav")), {
    title: "Kembali",
    artist: "Sore",
  });
});
test("spoken answers omit code and URLs; the time label tolerates unknown durations", () => {
  assert.equal(
    spokenText(
      "**Pieter** [proyek](/path) \x60\x60\x60js\nalert('x')\x60\x60\x60",
    ),
    "Pieter proyek",
  );
  assert.equal(timeLabel(Infinity), "0:00");
  assert.equal(timeLabel(125.8), "2:05");
});
