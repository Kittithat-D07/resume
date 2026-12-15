// Fails when the deployed site is not serving the build produced from this commit.
// Exists because the Vercel project has no GitHub integration: pushing to main
// changes the repository but leaves production on an older build.
import { readFileSync } from "node:fs";

const LIVE_URL = process.env.LIVE_URL || "https://resume-chi-beryl-35.vercel.app";

// Built without backslashes on purpose: escaping a dot inside a template literal
// is easy to get wrong when the file is written by tooling.
const assetHash = (html, kind) => {
  const pattern = new RegExp("/assets/" + kind + "-[A-Za-z0-9_-]+[.](?:js|css)");
  const match = html.match(pattern);
  return match ? match[0] : null;
};

const problems = [];

const local = readFileSync("build/client/index.html", "utf8");
const localHome = assetHash(local, "home");
if (!localHome) problems.push("local build has no home asset hash");

let live = "";
let lastModified = null;
try {
  const res = await fetch(LIVE_URL, { headers: { "user-agent": "deploy-freshness-check" } });
  lastModified = res.headers.get("last-modified");
  if (!res.ok) problems.push("live site returned " + res.status);
  live = await res.text();
} catch (error) {
  problems.push("cannot reach " + LIVE_URL + ": " + error.message);
}

const liveHome = live ? assetHash(live, "home") : null;
if (live && !liveHome) problems.push("live HTML has no home asset hash");

if (localHome && liveHome && localHome !== liveHome) {
  problems.push("stale deploy: live serves " + liveHome + " but this commit builds " + localHome);
}
if (live.includes("kittithat.dev")) problems.push("live HTML still references the dead kittithat.dev domain");
if (live && !/<link rel="canonical"/.test(live)) problems.push("live HTML has no canonical link");
const ogUrl = live.match(/og:url" content="([^"]+)"/);
if (live && (!ogUrl || !ogUrl[1].startsWith(LIVE_URL))) problems.push("live og:url is not " + LIVE_URL);

console.log("local: " + localHome);
console.log("live : " + liveHome + " (last-modified: " + lastModified + ")");

if (problems.length) {
  for (const problem of problems) console.error("- " + problem);
  console.error("");
  console.error("Production is NOT serving commit " + (process.env.GITHUB_SHA || "(unknown)") + ".");
  console.error("Deploy manually with: vercel deploy --prod");
  process.exit(1);
}
console.log("");
console.log("Production matches this commit.");
