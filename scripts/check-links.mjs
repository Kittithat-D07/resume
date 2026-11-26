#!/usr/bin/env node
/**
 * ตรวจลิงก์ภายในและไฟล์ที่ต้องมีก่อน deploy
 * - ลิงก์ภายในทุกตัวต้องชี้ไปที่หน้าที่มีจริง
 * - ไฟล์ static ที่อ้างถึงต้องมีอยู่จริงใน public/
 * - รายงานลิงก์ภายนอกที่ตอบกลับไม่ OK (ไม่ทำให้ build ล้ม)
 */

import { access, readFile, readdir, stat } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const PUBLIC_DIR = resolve(ROOT, "public");
const APP_DIR = resolve(ROOT, "app");

const problems = [];
const externalChecked = [];

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

/** ไฟล์ที่ต้องมีใน public/ เพื่อให้เว็บไม่มีลิงก์เสีย */
const REQUIRED_PUBLIC_FILES = [
  "favicon.svg",
  "robots.txt",
  "_headers",
  "_redirects",
  "sitemap.xml",
  "og-image.png",
  "resume.pdf",
];

async function checkPublicFiles() {
  for (const file of REQUIRED_PUBLIC_FILES) {
    if (!(await exists(join(PUBLIC_DIR, file)))) {
      problems.push(`missing public file: ${file}`);
    }
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function checkInternalLinks() {
  const files = await walk(APP_DIR);
  const contents = await Promise.all(files.map((file) => readFile(file, "utf8")));

  // รวบรวม slug ของโปรเจกต์ที่มีจริง
  const manualSource = await readFile(resolve(APP_DIR, "data/projects.manual.ts"), "utf8");
  const knownSlugs = new Set(
    [...manualSource.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]),
  );

  const internalPattern = /["'`](\/(?:projects\/[a-z0-9-]+|#[a-z-]+))["'`]/gi;

  for (const [index, content] of contents.entries()) {
    const file = files[index];
    for (const match of content.matchAll(internalPattern)) {
      const target = match[1];

      if (target.startsWith("/projects/")) {
        const slug = target.replace("/projects/", "");
        if (!knownSlugs.has(slug)) {
          problems.push(`${file}: points to unknown project slug -> ${target}`);
        }
      }
    }
  }

  // ตรวจ href ที่ชี้ไปไฟล์ static
  const staticPattern = /["'`](\/[\w.-]+\.(?:pdf|png|svg|jpg|jpeg|webp|txt|xml))["'`]/gi;
  for (const [index, content] of contents.entries()) {
    const file = files[index];
    for (const match of content.matchAll(staticPattern)) {
      const target = match[1];
      if (target === "/sitemap.xml" || target === "/robots.txt") continue;
      if (!(await exists(join(PUBLIC_DIR, target.replace(/^\//, ""))))) {
        problems.push(`${file}: points to missing public file -> ${target}`);
      }
    }
  }
}

async function checkExternalLinks() {
  const manualSource = await readFile(resolve(APP_DIR, "data/profile.ts"), "utf8");
  const urls = [...new Set([...manualSource.matchAll(/https?:\/\/[^\s"'`)]+/g)].map((m) => m[0]))];

  for (const url of urls) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const response = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        signal: controller.signal,
      });
      clearTimeout(timer);
      const ok = response.status < 400;
      externalChecked.push({ url, status: response.status, ok });
      if (!ok) {
        console.warn(`[check-links] WARN ${response.status} ${url}`);
      }
    } catch (error) {
      externalChecked.push({ url, status: 0, ok: false, error: error.message });
      console.warn(`[check-links] WARN unreachable ${url} (${error.message})`);
    }
  }
}

async function main() {
  await checkPublicFiles();
  await checkInternalLinks();
  await checkExternalLinks();

  console.log(`[check-links] checked ${externalChecked.length} external links`);

  if (problems.length) {
    console.error("[check-links] problems found:");
    for (const problem of problems) console.error(`  - ${problem}`);
    process.exitCode = 1;
    return;
  }

  console.log("[check-links] all good");
}

main().catch((error) => {
  console.error("[check-links] unexpected error:", error);
  process.exitCode = 1;
});
