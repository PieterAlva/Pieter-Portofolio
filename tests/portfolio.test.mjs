import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { projects } from "../src/data/projects.ts";
import { organizations, school } from "../src/data/experience.ts";

test("the portfolio uses current project names, dates and original widescreen covers", async () => {
  const files = new Set(projects.map((p) => p.file));
  assert.equal(files.size, 9);
  for (const file of files) {
    const image = await sharp("public/images/projects/" + file).metadata();
    assert.equal(image.width, 1280);
    assert.equal(image.height, 720);
    assert.equal(image.format, "webp");
    assert.equal(image.exif, undefined);
  }
  for (const name of ["Klik Kantin", "Pieter RentCar"]) {
    const project = projects.find((p) => p.title.id === name);
    assert.equal(project?.year, "2026");
    assert.equal(project?.title.en, name);
  }
});
test("eight campus and school roles and both study periods are dated", () => {
  assert.equal(organizations.length, 8);
  assert.deepEqual(
    organizations.filter(([, role]) => role === "Sie Perkap").map((row) => row[3]),
    ["UKM Badminton", "ISKS"],
  );
  for (const [period, id, en, organization] of organizations) {
    assert.match(period, /^20\d\d( – 20\d\d)?$/);
    assert.ok(id && en && organization);
  }
  assert.deepEqual(
    school.map(([period]) => period),
    ["September 2024 – Sekarang", "Juli 2021 – Mei 2024"],
  );
});

test("SMP admissions and the 2025 projects have the correct dates", () => {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const admissions = bySlug.get("ppdb-siswa");
  assert.match(admissions.title.id, /SMP/);
  assert.match(admissions.title.en, /Junior High School/);
  assert.equal(admissions.year, "2026");
  assert.equal(bySlug.get("website-prodi-rpl").year, "2025");
  assert.equal(bySlug.get("check-gizi").year, "2025");
});
