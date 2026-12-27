import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";
import { profile, contact } from "../src/data/portfolio.ts";
import { projects } from "../src/data/projects.ts";
import { school } from "../src/data/experience.ts";

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/"))
      return next(
        new URL("../src/" + specifier.slice(2) + ".ts", import.meta.url).href,
        context,
      );
    return next(specifier, context);
  },
});

const { profileSchema, projectSchema, projectUrls, homeTitle } =
  await import("../src/lib/seo.ts");
const { default: sitemap } = await import("../src/app/sitemap.ts");
const { default: robots } = await import("../src/app/robots.ts");
const { GET } = await import("../src/app/llms.txt/route.ts");

test("the site and all project pages attribute the same professional identity", () => {
  const [site, page] = profileSchema()["@graph"];
  const person = page.mainEntity;
  assert.equal(page["@type"], "ProfilePage");
  assert.ok(
    page.description.startsWith(
      `Portofolio resmi ${profile.name} (${profile.initials})`,
    ),
  );
  assert.ok(page.description.includes(school[0][4]));
  assert.equal(page.isPartOf["@id"], site["@id"]);
  assert.equal(person["@id"], profile.url + "#person");
  assert.equal(person["@type"], "Person");
  assert.equal(person.name, profile.name);
  assert.equal(person.affiliation.name, school[0][4]);
  assert.equal(person.alumniOf.name, school[1][4]);
  assert.deepEqual(person.sameAs, [contact.github, contact.linkedin]);
  assert.deepEqual(person.alternateName, [
    profile.initials,
    ...profile.alternateNames,
  ]);
  assert.equal(
    homeTitle,
    "Pieter Alva Pradana (PAP) | Frontend Developer & Web Designer",
  );
  for (const p of projects) {
    const data = projectSchema(p);
    assert.equal(data.author["@id"], person["@id"]);
    assert.equal(data.mainEntity.contributor["@id"], person["@id"]);
    assert.equal(data.mainEntity.image, projectUrls(p).image);
    assert.equal(data.breadcrumb.itemListElement[1].item, data.url);
    assert.equal(data.mainEntity.description, p.description.id);
    assert.ok(page.hasPart.some((ref) => ref["@id"] === data["@id"]));
  }
});

test("only canonical profile and project URLs appear in the sitemap and public summary", async () => {
  const pages = sitemap();
  const urls = [profile.url, ...projects.map((p) => projectUrls(p).url)];
  assert.deepEqual(
    pages.map((p) => p.url),
    urls,
  );
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(robots().sitemap, profile.url + "sitemap.xml");
  assert.equal(robots().rules.userAgent, "*");
  assert.equal(robots().rules.allow, "/");
  const summary = await GET().text();
  for (const url of urls) assert.ok(summary.includes("(" + url + ")"));
  assert.ok(summary.includes(contact.github));
  assert.doesNotMatch(
    summary,
    /\/api\/|\/ai\)|@gmail|whatsapp|credential|token/i,
  );
});
