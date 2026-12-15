import githubData from "./github.json";
import { manualProjects, type ManualProject } from "./projects.manual";
import { SITE_URL } from "./site";

/** URL ภายนอกของ repo — ถ้า homepage ชี้กลับมาที่เว็บนี้เอง (repo ของพอร์ตโฟลิโอ) ถือว่าไม่มี demo */
const externalHomepage = (repo: GitHubRepo | null): string | null => {
  const url = repo?.homepage?.trim();
  if (!url) return null;
  return url.replace(/\/$/, "") === SITE_URL ? null : url;
};

export type GitHubRepo = {
  name: string;
  fullName: string;
  owner: string;
  url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  languages: { name: string; percent: number }[];
  stars: number;
  forks: number;
  isFork: boolean;
  isTemplate: boolean;
  topics: string[];
  sizeKb: number;
  commits: number | null;
  createdAt: string;
  updatedAt: string;
  pushedAt: string | null;
  hasPages: boolean;
  license: string | null;
  openIssues: number;
};

type GithubPayload = {
  syncedAt: string;
  users: Record<string, GitHubRepo[]>;
};

const payload = githubData as GithubPayload;

export const allRepos: GitHubRepo[] = Object.values(payload.users ?? {}).flat();

export const syncedAt = payload.syncedAt ?? null;

export const repoByFullName = new Map(allRepos.map((r) => [r.fullName, r]));

/** โปรเจกต์ทั้งหมด = ข้อมูลที่เขียนเอง + ข้อมูลอัตโนมัติจาก GitHub */
export type Project = Omit<ManualProject, "repo"> & {
  /** ชื่อ repo เต็ม เช่น "Kittithat-D07/Order" */
  repoFullName: string;
  /** ข้อมูล repo ที่ดึงมาจาก GitHub API (null ถ้าดึงไม่ได้) */
  repo: GitHubRepo | null;
  /** URL ของ demo ที่อยู่คนละโดเมนกับพอร์ตโฟลิโอ (null ถ้าไม่มี) */
  liveUrl: string | null;
  /** มี live demo แล้วหรือยัง */
  isLive: boolean;
  commits: number | null;
  stars: number;
  languages: { name: string; percent: number }[];
  updatedAt: string | null;
};

export const projects: Project[] = manualProjects.map((manual) => {
  const repo = repoByFullName.get(manual.repo) ?? null;
  return {
    ...manual,
    repoFullName: manual.repo,
    repo,
    liveUrl: externalHomepage(repo),
    isLive: Boolean(externalHomepage(repo)),
    commits: repo?.commits ?? null,
    stars: repo?.stars ?? 0,
    languages: repo?.languages ?? [],
    updatedAt: repo?.pushedAt ?? null,
  };
});

/** โปรเจกต์ที่ยังไม่พร้อมโชว์ (showcase: "hidden") ต้องไม่โผล่ที่ไหนเลย — การ์ด, เส้นทาง, sitemap, OG */
export const visibleProjects = projects.filter((p) => p.showcase !== "hidden");

export const featuredProjects = projects.filter((p) => p.featured);

export const gridProjects = projects.filter((p) => !p.featured && p.showcase === "grid");

export function getProject(slug: string): Project | undefined {
  return visibleProjects.find((p) => p.slug === slug);
}

/** รวมจำนวน commit ทั้งหมด (ไม่นับ fork เพราะเป็นโค้ดของคนอื่น) */
export const totalCommits = allRepos
  .filter((r) => !r.isFork)
  .reduce((sum, r) => sum + (r.commits ?? 0), 0);

/** จำนวนโปรเจกต์ที่ deploy แล้ว */
export const liveProjectCount = projects.filter((p) => p.isLive).length;

/** จำนวนโปรเจกต์ที่เปิดซอร์สโค้ดให้อ่าน (ทุกตัวที่แสดงบนเว็บ ยกเว้นที่ถูกซ่อน) */
export const sourceCodeCount = visibleProjects.length;

/** ภาษาที่ใช้บ่อยที่สุดจากทุก repo (ไม่นับ fork) */
export const topLanguages = (() => {
  const totals = new Map<string, number>();
  for (const repo of allRepos) {
    if (repo.isFork) continue;
    for (const lang of repo.languages) {
      totals.set(lang.name, (totals.get(lang.name) ?? 0) + lang.percent);
    }
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, score]) => ({ name, score: Math.round(score) }));
})();
