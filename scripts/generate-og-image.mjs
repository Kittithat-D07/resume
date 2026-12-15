#!/usr/bin/env node
/**
 * สร้าง og-image.png (1200x630) สำหรับแชร์ลิงก์บน LinkedIn / Facebook / Slack
 *
 * ใช้ headless Chrome ถ้ามี (แนะนำ) — ถ้าไม่มีจะข้ามไปอย่างเงียบ ๆ
 * เพื่อไม่ให้ build ล้ม รูปเดิมที่ commit ไว้จะยังถูกใช้
 *
 *   node scripts/generate-og-image.mjs
 */

import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SOURCE = resolve(ROOT, "scripts/og-image.html");
const TEMP_HTML = resolve(ROOT, "public/og-preview.html");
const OUT_FILE = resolve(ROOT, "public/og-image.png");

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

async function main() {
  const chrome = await findChrome();
  if (!chrome) {
    console.log("[og-image] no Chrome/Edge found — keeping the committed og-image.png");
    return;
  }

  await mkdir(resolve(ROOT, "public"), { recursive: true });

  // ตัวเลขโปรเจกต์ต้องตรงกับหน้าเว็บ ไม่ hardcode ในเทมเพลต
  const { manualProjects } = await import("../app/data/projects.manual.ts");
  const visible = manualProjects.filter((project) => project.showcase !== "hidden");
  const projectsChip = `${visible.length} projects with source code`;
  await writeFile(
    TEMP_HTML,
    (await readFile(SOURCE, "utf8")).replace(/\{\{PROJECTS_CHIP\}\}/g, projectsChip),
    "utf8",
  );

  // ใช้ file:// URL เพื่อไม่ต้องเปิด dev server
  const fileUrl = `file:///${TEMP_HTML.replace(/\\/g, "/").replace(/^\//, "")}`;
  const code = await runChrome(chrome, [
    "--headless",
    "--disable-gpu",
    "--hide-scrollbars",
    "--window-size=1200,630",
    `--screenshot=${OUT_FILE}`,
    fileUrl,
  ]);

  await writeFile(TEMP_HTML, await readFile(SOURCE), "utf8").catch(() => {});
  await import("node:fs/promises").then((fs) => fs.rm(TEMP_HTML, { force: true }));

  if (code !== 0) {
    console.log("[og-image] screenshot failed — keeping the committed og-image.png");
    return;
  }

  console.log(`[og-image] wrote ${OUT_FILE}`);
}

main().catch((error) => {
  console.warn("[og-image] skipped:", error.message);
});
