#!/usr/bin/env node
/**
 * ยิงตรวจลิงก์ภายนอกทุกตัวที่เว็บแสดงให้ HR คลิก
 *   - homepage ของทุก repo ใน app/data/github.json  (ปุ่ม "ดูตัวอย่างระบบ")
 *   - URL ที่ฝังอยู่ในข้อความโปรเจกต์ (app/data/projects.manual.ts)
 *
 * ล้มเหลว (exit 1) ถ้ามีลิงก์ไหนตอบ 404/410/5xx — กันเคส "ปุ่มตาย" ที่ grep ข้อความจับไม่ได้
 *
 *   node scripts/check-external-links.mjs
 */
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const UA = "Mozilla/5.0 (compatible; portfolio-link-checker)";
const TIMEOUT_MS = 20_000;

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", headers: { "User-Agent": UA }, signal: controller.signal });
    if (res.status === 405 || res.status === 501) {
      res = await fetch(url, { method: "GET", redirect: "follow", headers: { "User-Agent": UA }, signal: controller.signal });
    }
    return res.status;
  } catch (error) {
    return `ERR ${error.message}`;
  } finally {
    clearTimeout(timer);
  }
}

const URL_RE = /https?:\/\/[^\s"'<>)]+/g;

async function main() {
  const github = JSON.parse(await readFile(resolve(ROOT, "app/data/github.json"), "utf8"));
  const manual = await readFile(resolve(ROOT, "app/data/projects.manual.ts"), "utf8");

  const urls = new Set();
  for (const repos of Object.values(github.users ?? {})) {
    for (const repo of repos) {
      if (repo.homepage) urls.add(repo.homepage.replace(/\/$/, ""));
    }
  }
  for (const match of manual.matchAll(URL_RE)) {
    urls.add(match[0].replace(/[.,;]+$/, ""));
  }

  const dead = [];
  for (const url of [...urls].sort()) {
    const status = await check(url);
    const ok = typeof status === "number" && status < 400;
    console.log(`${ok ? "ok  " : "DEAD"} ${status} ${url}`);
    if (!ok) dead.push(`${status} ${url}`);
  }

  if (dead.length) {
    console.error(`\n[check-external-links] ${dead.length} dead link(s):`);
    for (const d of dead) console.error(`  - ${d}`);
    process.exit(1);
  }
  console.log(`\n[check-external-links] ${urls.size} link(s) OK`);
}

main().catch((error) => {
  console.error("[check-external-links] failed:", error.message);
  process.exit(1);
});
