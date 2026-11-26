#!/usr/bin/env node
/**
 * สร้าง public/resume.pdf จาก scripts/resume.html
 *
 * ใช้ headless Chrome (หรือ Edge) ถ้ามี — ถ้าไม่มีจะข้ามไปอย่างเงียบ ๆ
 * เพื่อไม่ให้ build ล้ม (PDF ที่ commit ไว้จะยังถูกใช้)
 *
 *   node scripts/generate-resume.mjs
 *
 * วิธีแก้เนื้อหา: แก้ scripts/resume.html แล้วรันคำสั่งนี้อีกครั้ง
 */

import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SOURCE = resolve(ROOT, "scripts/resume.html");
const TEMP_HTML = resolve(ROOT, "public/resume-preview.html");
const OUT_FILE = resolve(ROOT, "public/resume.pdf");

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
    console.log("[resume] no Chrome/Edge found — keeping the committed resume.pdf");
    return;
  }

  await mkdir(resolve(ROOT, "public"), { recursive: true });
  await copyFile(SOURCE, TEMP_HTML);

  const fileUrl = `file:///${TEMP_HTML.replace(/\\/g, "/").replace(/^\//, "")}`;
  const code = await runChrome(chrome, [
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    `--print-to-pdf=${OUT_FILE}`,
    fileUrl,
  ]);

  await writeFile(TEMP_HTML, await readFile(SOURCE), "utf8").catch(() => {});
  await rm(TEMP_HTML, { force: true }).catch(() => {});

  if (code !== 0) {
    console.log("[resume] PDF generation failed — keeping the committed resume.pdf");
    return;
  }

  console.log(`[resume] wrote ${OUT_FILE}`);
}

main().catch((error) => {
  console.warn("[resume] skipped:", error.message);
});
