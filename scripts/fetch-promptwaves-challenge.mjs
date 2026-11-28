#!/usr/bin/env node
// Resolves the promptwaves challenge from primary Devfolio sources only.
// Pre-reveal boilerplate is recorded, never presented as the revealed problem.
// Usage: node scripts/fetch-promptwaves-challenge.mjs [--require-reveal]
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { escapeTable, isBoilerplate, unique } from './challenge-utils.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'docs', 'resources', '2026-12-09-promptwaves');
const outFile = path.join(outDir, 'challenge.md');
const requireReveal = process.argv.includes('--require-reveal');

const MICROSITE = 'https://promptwaves.devfolio.co/';
const GRAPHQL = 'https://api.devfolio.co/v1/graphql';

const query = `query PromptwavesChallenge {
  hackathons(where: {slug: {_eq: "promptwaves"}}) {
    uuid
    name
    slug
    tagline
    desc
    starts_at
    ends_at
    participants_count
    settings { reg_starts_at reg_ends_at }
    themes { theme { name } }
    prizes { name amount currency quantity desc }
  }
}`;

const headers = {
  'Content-Type': 'application/json',
  Origin: 'https://devfolio.co',
  Referer: 'https://devfolio.co/',
};

async function graphql() {
  const res = await fetch(GRAPHQL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  const row = json.data?.hackathons?.[0];
  if (!row) throw new Error('GraphQL returned no promptwaves record');
  return row;
}

async function microsite() {
  const res = await fetch(MICROSITE, { headers: { 'User-Agent': 'sprintkit-challenge-resolver/1.0' } });
  if (!res.ok) throw new Error(`Microsite HTTP ${res.status}`);
  return res.text();
}

function walk(value, key, found, depth = 0) {
  if (depth > 14 || value == null) return;
  if (typeof value === 'string') {
    if (/problem|challenge|statement|prompt\s*drop|theme/i.test(`${key ?? ''} ${value}`) && value.length > 40) {
      found.push({ source: `microsite __NEXT_DATA__ key: ${key ?? 'string'}`, text: value });
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${key ?? 'item'}[${i}]`, found, depth + 1));
    return;
  }
  if (typeof value === 'object') {
    for (const [childKey, childValue] of Object.entries(value)) {
      walk(childValue, childKey, found, depth + 1);
    }
  }
}

function nextDataCandidates(html) {
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
  if (!match) return [];
  let parsed;
  try {
    parsed = JSON.parse(match[1]);
  } catch {
    return [];
  }
  const found = [];
  walk(parsed, null, found);
  return found;
}

function htmlCandidates(html) {
  const plain = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\n|&nbsp;|&#x27;|&quot;|&amp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const found = [];
  for (const match of plain.matchAll(/.{0,180}(?:problem statement|the challenge|challenge is|challenge:).{0,1200}/gi)) {
    found.push({ source: 'microsite rendered text', text: match[0].trim() });
  }
  return found;
}

const [row, html] = await Promise.all([graphql(), microsite()]);
const candidates = unique([
  {
    source: 'GraphQL hackathons.desc',
    text: row.desc ?? '',
    boilerplate: isBoilerplate(row.desc),
  },
  ...nextDataCandidates(html).map((candidate) => ({
    ...candidate,
    boilerplate: isBoilerplate(candidate.text),
  })),
  ...htmlCandidates(html).map((candidate) => ({
    ...candidate,
    boilerplate: isBoilerplate(candidate.text),
  })),
]);
const fresh = candidates.filter((candidate) => !candidate.boilerplate);
const generatedAt = new Date().toISOString();

const lines = [
  '# promptwaves revealed challenge — primary-source resolution',
  '',
  `Resolved: ${generatedAt}`,
  '',
  '| Source | Value |',
  '|---|---|',
  `| GraphQL | \`POST ${GRAPHQL}\` — \`hackathons(where:{slug:{_eq:"promptwaves"}})\` |`,
  `| Microsite | ${MICROSITE} |`,
  `| Event UTC | ${row.starts_at} → ${row.ends_at} |`,
  `| Participants at resolve | ${row.participants_count} |`,
  `| Pre-reveal boilerplate still present | ${candidates.some((c) => c.boilerplate) ? 'yes' : 'no'} |`,
  `| Fresh challenge candidates | ${fresh.length} |`,
  '',
  '## Candidate challenge text (verbatim, never paraphrased)',
  '',
];

if (!fresh.length) {
  lines.push('`NO FRESH CANDIDATE FOUND` — the pre-reveal boilerplate is still the only challenge text in primary sources. Do not build against a guessed problem.');
} else {
  for (const candidate of fresh) {
    lines.push(`- **${candidate.source}**: ${escapeTable(candidate.text)}`);
  }
}

lines.push('', '## All observed candidates (including boilerplate)', '', '| Source | Boilerplate | Text |', '|---|---|---|');
for (const candidate of candidates) {
  lines.push(`| ${candidate.source} | ${candidate.boilerplate ? 'yes' : 'no'} | ${escapeTable(candidate.text)} |`);
}
lines.push('');

await mkdir(outDir, { recursive: true });
await writeFile(outFile, lines.join('\n'), 'utf8');

console.log(JSON.stringify({
  status: fresh.length ? 'FRESH_CANDIDATES_FOUND' : 'NO_FRESH_CANDIDATE',
  freshCandidates: fresh.length,
  allCandidates: candidates.length,
  participants: row.participants_count,
  outFile: path.relative(root, outFile),
  generatedAt,
}));

if (requireReveal && !fresh.length) process.exitCode = 1;
