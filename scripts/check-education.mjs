import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const school = 'Rajamangala University of Technology Phra Nakhon (RMUTP)';
for (const path of ['app/data/profile.ts','scripts/resume.html']) {
  const text = read(path);
  assert.ok(text.includes(school) && !text.includes('Royal Military Institute'), path);
}
const html = read('build/client/index.html');
const person = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='Person');
assert.equal(person?.alumniOf?.name, school);
console.log('PASS profile, print template and prerendered alumniOf');
