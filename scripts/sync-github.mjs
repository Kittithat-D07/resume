#!/usr/bin/env node
/**
 * ดึงข้อมูลโปรเจกต์จาก GitHub API มาเก็บเป็นไฟล์ JSON
 * รันอัตโนมัติก่อน `npm run build` (ดู prebuild ใน package.json)
 *
 * - ถ้าเรียก API สำเร็จ  -> เขียน app/data/github.json ใหม่
 * - ถ้า API ล้มเหลว     -> ใช้ไฟล์ github.json เดิมที่มีอยู่ (offline fallback)
 *                         เพื่อให้ build ไม่พังตอนออฟไลน์
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_FILE = resolve(ROOT, "app/data/github.json");

const USERS = ["Kittithat-D07", "Kittithat7"];
const API = "https://api.github.com";
const TIMEOUT_MS = 15_000;

/** เรียก GitHub API พร้อม timeout และ User-Agent (GitHub บังคับให้ส่ง UA) */
async function gh(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API}${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "kittithat-portfolio-sync",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText} for ${path}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/** ดึงจำนวน commit ของ branch หลัก (ใช้ Link header เพื่ออ่านจำนวนหน้าสุด) */
async function commitCount(owner, repo) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    const res = await fetch(`${API}/repos/${owner}/${repo}/commits?per_page=1`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "kittithat-portfolio-sync",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const link = res.headers.get("link");
    if (!link) return 1;
    const match = link.match(/[?&]page=(\d+)>; rel="last"/);
    return match ? Number(match[1]) : 1;
  } catch {
    return null;
  }
}

/** แปลง byte count ของภาษาให้เป็นเปอร์เซ็นต์ */
function toPercent(languages) {
  const total = Object.values(languages).reduce((a, b) => a + b, 0);
  if (!total) return [];
  return Object.entries(languages)
    .map(([name, bytes]) => ({ name, percent: Math.round((bytes / total) * 1000) / 10 }))
    .sort((a, b) => b.percent - a.percent);
}

async function collectUser(login) {
  const repos = await gh(`/users/${login}/repos?per_page=100&sort=updated`);

  const results = [];
  for (const repo of repos) {
    const owner = repo.owner?.login ?? login;
    const full = repo.full_name;

    const [languages, commits] = await Promise.all([
      gh(`/repos/${full}/languages`).catch(() => ({})),
      commitCount(owner, repo.name),
    ]);

    results.push({
      name: repo.name,
      fullName: full,
      owner: owner,
      url: repo.html_url,
      description: repo.description ?? null,
      homepage: repo.homepage && /^https?:\/\//.test(repo.homepage) ? repo.homepage : null,
      language: repo.language ?? null,
      languages: toPercent(languages),
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      isFork: Boolean(repo.fork),
      isTemplate: Boolean(repo.is_template),
      topics: repo.topics ?? [],
      sizeKb: repo.size ?? 0,
      commits,
      createdAt: repo.created_at,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      hasPages: Boolean(repo.has_pages),
      license: repo.license?.spdx_id ?? null,
      openIssues: repo.open_issues_count ?? 0,
    });
  }

  return results;
}

async function main() {
  const users = {};

  for (const login of USERS) {
    try {
      const repos = await collectUser(login);
      users[login] = repos;
      console.log(`[sync-github] ${login}: ${repos.length} repositories`);
    } catch (error) {
      console.warn(`[sync-github] failed to fetch ${login}: ${error.message}`);
    }
  }

  if (Object.keys(users).length === 0) {
    // ไม่มีข้อมูลใหม่เลย -> ใช้ของเดิม
    try {
      await readFile(OUT_FILE, "utf8");
      console.log("[sync-github] using cached github.json (offline)");
      return;
    } catch {
      console.warn("[sync-github] no cached data available, continuing with empty dataset");
      users.__empty = [];
    }
  }

  const payload = {
    syncedAt: new Date().toISOString(),
    users,
  };

  await mkdir(dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`[sync-github] wrote ${OUT_FILE}`);
}

main().catch((error) => {
  console.error("[sync-github] unexpected error:", error);
  process.exitCode = 0; // ไม่ให้ build ล้ม เพราะข้อมูลค้างไว้ใช้ได้
});
