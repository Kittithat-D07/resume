// Fails when production is serving an older build than the site content in this commit.
//
// Why this exists: the Vercel project has no GitHub integration, so pushing to main
// updates the repository but leaves production on an older build. Nothing fails, so
// the drift stays invisible until someone opens the URL and notices.
//
// Why it does not compare bundle hashes: the Vercel build runs the prebuild hook,
// which rewrites app/data/github.json from the live GitHub API. Two builds of the
// same commit therefore produce different asset hashes, so a hash diff would be a
// false alarm. Instead this compares the timestamp of the newest commit that
// actually touches site content against the deployed page's Last-Modified header.
import { execSync } from "node:child_process";

const LIVE_URL = process.env.LIVE_URL || "https://resume-chi-beryl-35.vercel.app";
const SLACK_MS = 120_000;
const CONTENT_PATHS = ["app", "public", "package.json", "package-lock.json", "vite.config.ts", "react-router.config.ts"];

const problems = [];

const lastContentCommit = execSync(
  `git log -1 --format=%cI -- ${CONTENT_PATHS.join(" ")}`,
  { encoding: "utf8" }
).trim();
const contentTime = new Date(lastContentCommit).getTime();

let live = "";
let deployedAt = null;
try {
  const res = await fetch(LIVE_URL, { headers: { "user-agent": "deploy-freshness-check" } });
  if (!res.ok) problems.push("live site returned " + res.status);
  deployedAt = new Date(res.headers.get("last-modified")).getTime();
  live = await res.text();
} catch (error) {
  problems.push("cannot reach " + LIVE_URL + ": " + error.message);
}

if (live) {
  if (live.includes("kittithat.dev")) problems.push("live HTML still references the dead kittithat.dev domain");
  if (!/<link rel="canonical"/.test(live)) problems.push("live HTML has no canonical link");
  const ogUrl = live.match(/og:url" content="([^"]+)"/);
  if (!ogUrl || !ogUrl[1].startsWith(LIVE_URL)) problems.push("live og:url is not " + LIVE_URL);
}

if (Number.isFinite(contentTime) && Number.isFinite(deployedAt)) {
  if (contentTime > deployedAt + SLACK_MS) {
    problems.push(
      "stale deploy: newest content commit " + lastContentCommit +
      " is newer than the deployed build (" + new Date(deployedAt).toISOString() + ")"
    );
  }
}

console.log("newest content commit: " + lastContentCommit);
console.log("deployed build      : " + (deployedAt ? new Date(deployedAt).toISOString() : "unknown"));

if (problems.length) {
  for (const problem of problems) console.error("- " + problem);
  console.error("");
  console.error("Production is NOT serving the content of " + (process.env.GITHUB_SHA || "this commit") + ".");
  console.error("Deploy manually with: vercel deploy --prod");
  process.exit(1);
}
console.log("");
console.log("Production is serving the current site content.");
