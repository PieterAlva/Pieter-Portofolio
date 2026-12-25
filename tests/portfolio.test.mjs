import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { projectsByYear, projects } from "../src/data/projects.ts";
import { organizations, school } from "../src/data/experience.ts";

test("the portfolio uses labeled widescreen previews for all ten projects", async () => {
  const files = new Set(projects.map((p) => p.file));
  assert.equal(files.size, 10);
  assert.equal(files.size, projects.length);
  for (const { file, category, previewLabel } of projects) {
    assert.match(file, /-preview\.webp$/);
    assert.equal(previewLabel, category === "Game" ? "Design Preview" : "UI Concept");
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
  assert.ok(projects.every((project, i) => !i || project.year <= projects[i - 1].year));
});

test("the 2025 mall parking website has its own bilingual page and cover", () => {
  const parking = projects.find((p) => p.slug === "reservasi-parkir-mall");
  assert.ok(parking);
  assert.equal(parking.year, "2025");
  assert.equal(parking.category, "Website");
  assert.equal(parking.title.id, "Reservasi Parkir Mobil Mall");
  assert.match(parking.title.en, /Mall Parking/);
  assert.equal(parking.file, "reservasi-parkir-preview.webp");
});

test("the archive keeps parking with 2025 in every applicable filter", () => {
  for (const category of ["All", "Website", "Mobile", "Game"]) {
    const groups = projectsByYear(category);
    const visible = projects.filter((p) => category === "All" || p.category === category);
    assert.deepEqual(groups.flatMap(([, items]) => items), visible);
    assert.deepEqual(groups.map(([year]) => year), [...new Set(visible.map((p) => p.year))]);
    for (const [year, items] of groups) {
      assert.ok(items.length && items.every((p) => p.year === year));
    }
    if (category === "All" || category === "Website") {
      const year = groups.find(([, items]) =>
        items.some((p) => p.slug === "reservasi-parkir-mall"),
      );
      assert.equal(year?.[0], "2025");
      assert.ok(year[1].length > 1);
    }
  }
});
