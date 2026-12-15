#!/usr/bin/env node
/**
 * สร้าง OG image เฉพาะโปรเจกต์ (1200x630) ต่อ 1 slug → public/og/projects/<slug>.png
 *
 * ใช้ headless Chrome ถ้ามี — ถ้าไม่มีจะข้ามอย่างเงียบ ๆ (build ไม่ล้ม รูปเดิมที่ commit ไว้ยังถูกใช้)
 *
 *   node scripts/generate-og-projects.mjs
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SOURCE = resolve(ROOT, "scripts/og-project.html");
const OUT_DIR = resolve(ROOT, "public/og/projects");
const TEMP_HTML = resolve(ROOT, "public/og-project-preview.html");

const CHROME_PATHS = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
];

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function findChrome() {
  const { access } = await import("node:fs/promises");
  for (const path of CHROME_PATHS) {
    try {
      await access(path);
      return path;
    } catch {
      // keep looking
    }
  }
  return null;
}

function runChrome(binary, args) {
  return new Promise((resolvePromise) => {
    const child = spawn(binary, args, { stdio: "ignore" });
    child.on("close", (code) => resolvePromise(code ?? 1));
    child.on("error", () => resolvePromise(1));
  });
}

/** ตัดข้อความยาวให้พอดีกรอบ 1200x630 โดยตัดที่ขอบคำ (ไม่ตัดกลางคำ) */
const clamp = (value, max) => {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const boundary = cut.lastIndexOf(" ");
  return `${(boundary > max * 0.6 ? cut.slice(0, boundary) : cut).replace(/[\s,;:–—-]+$/, "")}…`;
};

async function main() {
  const chrome = await findChrome();
  if (!chrome) {
    console.log("[og-projects] no Chrome/Edge found — keeping the committed project OG images");
    return;
  }

  const { manualProjects } = await import("../app/data/projects.manual.ts");
  const template = await readFile(SOURCE, "utf8");
  await mkdir(OUT_DIR, { recursive: true });

  for (const project of manualProjects) {
    if (project.showcase === "hidden") continue;
    const chips = project.stack
      .slice(0, 4)
      .map((tech) => `<div class="chip">${escapeHtml(tech)}</div>`)
      .join("\n        ");

    const html = template
      .replace(/{{KICKER}}/g, `Case study · ${project.year}`)
      .replace(/{{TITLE}}/g, escapeHtml(clamp(project.title.en, 58)))
      .replace(/{{SUMMARY}}/g, escapeHtml(clamp(project.summary.en, 120)))
      .replace(/{{CHIPS}}/g, chips);

    await writeFile(TEMP_HTML, html, "utf8");

    const fileUrl = `file:///${TEMP_HTML.replace(/\\/g, "/").replace(/^\//, "")}`;
    const out = resolve(OUT_DIR, `${project.slug}.png`);
    const code = await runChrome(chrome, [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--virtual-time-budget=4000",
      "--window-size=1200,630",
      `--screenshot=${out}`,
      fileUrl,
    ]);

    if (code !== 0) {
      console.log(`[og-projects] screenshot failed for ${project.slug} — keeping any committed image`);
      continue;
    }
    console.log(`[og-projects] wrote public/og/projects/${project.slug}.png`);
  }

  await rm(TEMP_HTML, { force: true });
}

main().catch((error) => {
  console.warn("[og-projects] skipped:", error.message);
});
