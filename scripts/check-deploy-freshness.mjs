// Fails when the deployed site is not serving the build produced from this commit.
// Exists because the Vercel project has no GitHub integration: pushing to main
// changes the repository but leaves production on an older build.
const LIVE_URL = process.env.LIVE_URL || "https://resume-chi-beryl-35.vercel.app";
const fs = require("node:fs");

const assetHash = (html, kind) => {
  const match = html.match(new RegExp(`/assets/${kind}-[A-Za-z0-9_-]+\\.(?:js|css)`));
  return match ? match[0] : null;
};

const problems = [];

const local = fs.readFileSync("build/client/index.html", "utf8");
const localHome = assetHash(local, "home");
if (!localHome) problems.push("local build has no home asset hash");

const res = await fetch(LIVE_URL, { headers: { "user-agent": "deploy-freshness-check" } });
if (!res.ok) problems.push(`live site returned ${res.status}`);
const live = await res.text();
const liveHome = assetHash(live, "home");
if (!liveHome) problems.push("live HTML has no home asset hash");

if (localHome && liveHome && localHome !== liveHome) {
  problems.push(`stale deploy: live serves ${liveHome} but this commit builds ${localHome}`);
}

if (live.includes("kittithat.dev")) problems.push("live HTML still references the dead kittithat.dev domain");
if (!/<link rel="canonical"/.test(live)) problems.push("live HTML has no canonical link");
const ogUrl = live.match(/og:url" content="([^"]+)"/);
if (!ogUrl || !ogUrl[1].startsWith(LIVE_URL)) problems.push(`live og:url is not ${LIVE_URL}`);

console.log(`local: ${localHome}`);
console.log(`live : ${liveHome} (last-modified: ${res.headers.get("last-modified")})`);

if (problems.length) {
  for (const problem of problems) console.error(`- ${problem}`);
  console.error(`\nProduction is NOT serving commit ${process.env.GITHUB_SHA || "(unknown)"}. Deploy with: vercel deploy --prod`);
  process.exit(1);
}
console.log("\nProduction matches this commit.");
