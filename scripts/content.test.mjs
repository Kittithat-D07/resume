import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(resolve(ROOT, p), "utf8");

test("education facts are correct in profile data", () => {
  const profile = read("app/data/profile.ts");
  assert.match(profile, /Rajamangala University of Technology Phra Nakhon \(RMUTP\)/);
  assert.doesNotMatch(profile, /Royal Military Institute/);
  assert.match(profile, /จบปี 2569/);
  assert.match(profile, /Graduated 2026/);
  assert.doesNotMatch(profile, /2024 – 2027|2567 – 2570/);
  assert.match(profile, /3\.52/);
});

test("CV source matches the corrected facts", () => {
  const cv = read("scripts/resume.html");
  assert.match(cv, /Graduated 2026 · GPA 3\.52/);
  assert.match(cv, /Rajamangala University of Technology Phra Nakhon \(RMUTP\)/);
  assert.doesNotMatch(cv, /Royal Military Institute|2024 – 2027/);
  assert.doesNotMatch(cv, /Generated from the portfolio site/);
});

test("no leftover placeholder or private-looking assets in public", () => {
  assert.equal(existsSync(resolve(ROOT, "public/resume.md")), false);
  assert.equal(existsSync(resolve(ROOT, "public/_compare.png")), false);
  assert.equal(existsSync(resolve(ROOT, "public/_sheet4.png")), false);
  assert.equal(existsSync(resolve(ROOT, "me.jpg")), false);
  assert.equal(existsSync(resolve(ROOT, "public/portrait.jpg")), true);
});

test("SEO metadata uses the deployed origin and absolute image URLs", () => {
  const home = read("app/routes/home.tsx");
  const site = read("app/data/site.ts");
  assert.match(site, /resume-chi-beryl-35\.vercel\.app/);
  assert.match(home, /SITE_URL/);
  assert.doesNotMatch(home, /kittithat\.dev/);
  assert.match(home, /og:image", content: `\$\{SITE_URL\}/);
  assert.match(home, /rel: "canonical"/);
});

test("syncDocumentLang updates html lang attribute", async () => {
  const { syncDocumentLang } = await import("../app/context/locale-lang.ts");
  const doc = { documentElement: { lang: "th" } };
  syncDocumentLang(doc, "en");
  assert.equal(doc.documentElement.lang, "en");
  syncDocumentLang(doc, "th");
  assert.equal(doc.documentElement.lang, "th");
});

test("manual projects include the ai-agent-team case study with localized copy", async () => {
  const { manualProjects } = await import("../app/data/projects.manual.ts");
  const project = manualProjects.find((p) => p.slug === "ai-agent-team");
  assert.ok(project, "expected a manualProjects entry with slug ai-agent-team");
  assert.equal(project.repo, "Kittithat-D07/resume");
  assert.equal(project.showcase, "grid");
  const nonEmpty = (value, label) => {
    assert.equal(typeof value, "string", `${label} should be a string`);
    assert.ok(value.trim().length > 0, `${label} should be non-empty`);
  };
  for (const field of ["title", "summary", "approach"]) {
    for (const lang of ["th", "en"]) {
      nonEmpty(project[field][lang], `${field}.${lang}`);
    }
  }
});

test("ai-agent-team copy avoids unverifiable claims and hard-coded model versions", async () => {
  const { manualProjects } = await import("../app/data/projects.manual.ts");
  const project = manualProjects.find((p) => p.slug === "ai-agent-team");
  assert.ok(project, "expected a manualProjects entry with slug ai-agent-team");
  const text = JSON.stringify(project);
  const forbidden = [
    /\b\d+\s?%/,
    /\btokens?\b/i,
    /API calls/i,
    /API key/i,
    /\b(glm|gpt|gemini|deepseek|qwen)[-\w.]*\d/i,
  ];
  for (const pattern of forbidden) {
    assert.ok(
      !pattern.test(text),
      `case study must not state "${pattern}" — claims must be verifiable or omitted`,
    );
  }
});

test("hidden projects stay out of the sitemap and the prerender list", () => {
  const sitemap = read("public/sitemap.xml");
  const config = read("react-router.config.ts");
  for (const slug of ["fly"]) {
    assert.ok(!sitemap.includes(`/projects/${slug}`), `sitemap.xml still lists hidden project ${slug}`);
  }
  assert.match(config, /showcase !== "hidden"/, "prerender list must skip hidden projects");
});

test("role and experience copy says new grad + independent developer, not trainee/intern", () => {
  const profile = read("app/data/profile.ts");
  assert.match(profile, /th: "วิศวกรซอฟต์แวร์จบใหม่"/);
  assert.match(profile, /en: "Software Engineer \(New Grad\)"/);
  assert.match(profile, /th: "ผู้พัฒนาอิสระ"/);
  assert.match(profile, /en: "Independent Developer"/);
  assert.doesNotMatch(profile, /นักศึกษา|Trainee/);

  const shipped = [
    "app/data/profile.ts",
    "app/components/layout/Footer.tsx",
    "app/components/sections/ContactSection.tsx",
    "app/components/sections/ExperienceSection.tsx",
    "scripts/resume.html",
    "scripts/og-image.html",
  ];
  for (const file of shipped) {
    const text = read(file);
    assert.doesNotMatch(text, /ฝึกงาน/, `${file} still mentions ฝึกงาน`);
    assert.doesNotMatch(text, /\bintern(ship)?s?\b/i, `${file} still mentions an internship`);
    assert.doesNotMatch(text, /\bTrainee\b/i, `${file} still mentions Trainee`);
    assert.doesNotMatch(text, /เพิ่งเริ่มต้น|Entry Level/i, `${file} still uses the old role wording`);
  }
});

test("a repo homepage pointing back at the portfolio is not treated as a live demo", () => {
  const projects = read("app/data/projects.ts");
  assert.match(projects, /externalHomepage/, "projects.ts must filter self-referencing homepages");
  assert.match(projects, /=== SITE_URL \? null/, "homepage equal to SITE_URL must resolve to null");

  const snapshot = JSON.parse(read("app/data/github.json"));
  const resumeRepo = Object.values(snapshot.users ?? {})
    .flat()
    .find((repo) => repo.fullName === "Kittithat-D07/resume");
  if (resumeRepo?.homepage) {
    assert.equal(
      resumeRepo.homepage.replace(/\/$/, ""),
      "https://resume-chi-beryl-35.vercel.app",
      "the portfolio repo homepage should point at the live site",
    );
  }
});

test("hero proof chip leads with source-code count, not the live-demo count", () => {
  const hero = read("app/components/sections/Hero.tsx");
  const home = read("app/routes/home.tsx");
  assert.match(hero, /sourceCodeCount/);
  assert.doesNotMatch(hero, /live projects/, "hero must not advertise a plural live-demo count");
  assert.match(hero, /โปรเจกต์พร้อมซอร์สโค้ด/);
  assert.match(home, /sourceCodeCount/);
  assert.doesNotMatch(home, /live project/);
});

test("no dead demo hostnames are left in shipped content", () => {
  const dead = ["restaurant-qr-order-sigma.vercel.app", "fly-seven-sooty.vercel.app"];
  const files = [
    "app/data/projects.manual.ts",
    "app/data/github.json",
    "app/components/sections/ProjectsSection.tsx",
    "app/routes/project-detail.tsx",
  ];
  for (const file of files) {
    const text = read(file);
    for (const host of dead) {
      assert.ok(!text.includes(host), `${file} still references dead link ${host}`);
    }
  }
});

test("every homepage in the synced GitHub snapshot is a well-formed https URL", () => {
  const snapshot = JSON.parse(read("app/data/github.json"));
  for (const repos of Object.values(snapshot.users ?? {})) {
    for (const repo of repos) {
      if (!repo.homepage) continue;
      assert.match(repo.homepage, /^https:\/\/[\w.-]+\.[a-z]{2,}(\/\S*)?$/, `${repo.fullName} has a malformed homepage: ${repo.homepage}`);
    }
  }
});

test("every project page has its own 1200x630 OG image on disk", async () => {
  // อ่าน slug ตรงจากไฟล์ (import data layer ไม่ได้ในเทสต์เพราะ github.json ต้องใช้ import attribute)
  const blocks = read("app/data/projects.manual.ts").split(/\r?\n\s*\{\r?\n/);
  const slugs = blocks
    .filter((block) => !/showcase:\s*"hidden"/.test(block))
    .map((block) => block.match(/slug:\s*"([^"]+)"/)?.[1])
    .filter(Boolean);
  assert.ok(slugs.length >= 5, `expected at least 5 visible projects, got ${slugs.length}`);
  for (const slug of slugs) {
    const file = resolve(ROOT, `public/og/projects/${slug}.png`);
    assert.ok(existsSync(file), `missing OG image for project "${slug}" (public/og/projects/${slug}.png)`);
    const bytes = readFileSync(file);
    assert.ok(bytes.length > 10_000, `${slug}.png looks empty (${bytes.length} bytes)`);
    // PNG magic number + IHDR width/height (big-endian at offset 16/20)
    assert.equal(bytes.subarray(1, 4).toString("ascii"), "PNG", `${slug}.png is not a PNG`);
    assert.equal(bytes.readUInt32BE(16), 1200, `${slug}.png width should be 1200`);
    assert.equal(bytes.readUInt32BE(20), 630, `${slug}.png height should be 630`);
  }
});
