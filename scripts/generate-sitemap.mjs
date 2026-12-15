#!/usr/bin/env node
/**
 * สร้าง sitemap.xml จากรายการโปรเจกต์ใน data layer
 * รันอัตโนมัติหลัง build (ดู postbuild ใน package.json)
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_FILE = resolve(ROOT, "public/sitemap.xml");

const SITE_URL = (process.env.SITE_URL ?? process.env.VITE_SITE_URL ?? "https://resume-chi-beryl-35.vercel.app").replace(/\/$/, "");
/** ถ้า deploy บน GitHub Pages ให้ใส่ path ของ repo ด้วย (เช่น BASE_PATH=/resume/) */
const BASE_PATH = process.env.BASE_PATH && process.env.BASE_PATH !== "/" ? process.env.BASE_PATH.replace(/\/$/, "") : "";

async function readSlugs() {
  const source = await readFile(resolve(ROOT, "app/data/projects.manual.ts"), "utf8");
  // แบ่งทีละบล็อกโปรเจกต์ แล้วข้ามบล็อกที่ประกาศ showcase: "hidden"
  const blocks = source.split(/\r?\n\s*\{\r?\n/);
  const slugs = [];
  for (const block of blocks) {
    const slug = block.match(/slug:\s*"([^"]+)"/);
    if (!slug) continue;
    if (/showcase:\s*"hidden"/.test(block)) continue;
    slugs.push(slug[1]);
  }
  return slugs;
}

function entry({ loc, lastmod, priority, changefreq }) {
  return `  <url>
    <loc>${SITE_URL}${BASE_PATH}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

async function main() {
  const slugs = await readSlugs();
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    entry({ loc: "/", lastmod: today, changefreq: "weekly", priority: "1.0" }),
    ...slugs.map((slug) =>
      entry({
        loc: `/projects/${slug}`,
        lastmod: today,
        changefreq: "monthly",
        priority: "0.8",
      }),
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;

  await mkdir(dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, xml, "utf8");
  console.log(`[sitemap] wrote ${OUT_FILE} (${urls.length} urls)`);
}

main().catch((error) => {
  console.error("[sitemap] error:", error);
  process.exitCode = 1;
});