import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, '../out');
const CAP = resolve(ROOT, 'captures');
// Dedicated port: a stale next-server from an earlier session occupies 3100.
const PORT = 3199;
const URL_BASE = `http://127.0.0.1:${PORT}/`;
const VIEWPORT = { width: 1920, height: 1080 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync(CAP, { recursive: true });

async function waitForApp() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(URL_BASE);
      if (res.ok && /provenance seal/i.test(await res.text())) return;
    } catch { /* server still starting */ }
    await sleep(250);
  }
  throw new Error(`static export with provenance seal did not respond at ${URL_BASE}`);
}

function assert(condition, message) {
  if (!condition) throw new Error(`gate assertion failed: ${message}`);
}

// innerText reflects CSS text-transform; the slip stamp is rendered uppercase.
const has = (text, needle) => text.toLowerCase().includes(needle.toLowerCase());

async function main() {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', OUT], {
    cwd: ROOT,
    stdio: 'ignore',
  });
  const browser = await chromium.launch({ headless: true });
  const report = { date: new Date().toISOString(), browser: browser.version(), scenes: {} };
  let firstOutput = null;

  const scenes = [
    {
      id: 'S1', seconds: 18,
      act: async (page) => {
        await page.waitForTimeout(1500);
        const state = await page.locator('.seal-panel').getAttribute('data-state');
        const placeholder = await page.locator('.seal-placeholder').innerText();
        assert(state === 'empty', `S1 state was ${state}`);
        assert(has(placeholder, 'No transform yet'), 'S1 placeholder missing');
        return { state, placeholder };
      },
    },
    {
      id: 'S2', seconds: 30,
      act: async (page) => {
        await page.getByRole('button', { name: 'Try sample' }).click();
        await page.getByRole('button', { name: 'Transform', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'sealed');
        const hint = await page.locator('.input-panel .hint').innerText();
        const output = await page.locator('.output-block').innerText();
        const rules = await page.locator('.seal-rule-list').innerText();
        assert(has(hint, 'Observed requests: 0'), `S2 hint was ${hint}`);
        assert(has(output, 'order #4821'), 'S2 cleaned output missing fixture');
        assert(!has(output, 'Sent from my phone'), 'S2 signature rule did not fire');
        assert(has(rules, 'QUOTE-STRIP-2') && has(rules, 'SIG-STRIP-1'), 'S2 emitted rule IDs missing');
        firstOutput = output;
        return { hint, output, rules };
      },
    },
    {
      id: 'S3', seconds: 34,
      act: async (page) => {
        await page.getByRole('button', { name: 'Try sample' }).click();
        await page.getByRole('button', { name: 'Transform', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'sealed');
        await page.getByRole('button', { name: 'Crack the provenance seal' }).click();
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'cracked');
        await page.waitForTimeout(1200);
        const slip = await page.locator('.provenance-slip').innerText();
        assert(has(slip, 'QUOTE-STRIP-2'), 'S3 slip missing emitted rule ID');
        assert(has(slip, '0 requests during this transform'), 'S3 slip missing observed count');
        assert(has(slip, 'verified locally'), 'S3 slip missing stamp');
        return { slip };
      },
    },
    {
      id: 'S4', seconds: 38,
      act: async (page) => {
        await page.getByRole('button', { name: 'Try sample' }).click();
        await page.getByLabel('Simulate remote call').check();
        await page.getByRole('button', { name: 'Transform', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'error');
        const slip = await page.locator('.provenance-slip').innerText();
        const hint = await page.locator('.input-panel .hint').innerText();
        const observed = Number((hint.match(/Observed requests: (\d+)/) ?? [])[1] ?? 0);
        assert(observed > 0, 'S4 falsifying control produced zero requests');
        assert(has(slip, 'NOT CERTIFIED'), 'S4 slip did not refuse certification');
        assert(has(slip, `${observed} requests during this transform`), 'S4 slip count is not the observed count');
        return { slip, hint, observed };
      },
    },
    {
      id: 'S5', seconds: 30, reducedMotion: 'reduce',
      act: async (page) => {
        await page.getByRole('button', { name: 'Try sample' }).click();
        await page.getByRole('button', { name: 'Transform', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'sealed');
        const output = await page.locator('.output-block').innerText();
        assert(firstOutput !== null && output === firstOutput, 'S5 rerun was not byte-identical');
        await page.getByRole('button', { name: 'Crack the provenance seal' }).focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'cracked');
        const duration = await page.locator('.provenance-slip').evaluate((el) => getComputedStyle(el).animationDuration);
        const slip = await page.locator('.provenance-slip').innerText();
        assert(duration.includes('0.12s'), `S5 reduced-motion duration was ${duration}`);
        assert(has(slip, '0 requests during this transform'), 'S5 reduced-motion slip lost information');
        return { duration, slip, byteIdentical: true };
      },
    },
    {
      id: 'S6', seconds: 30,
      act: async (page) => {
        await page.locator('.work-items').scrollIntoViewIfNeeded();
        await page.getByLabel('Search work items').fill('demo');
        await page.waitForTimeout(500);
        const count = await page.locator('.work-items tbody tr').count();
        assert(count > 0, 'S6 tracker search returned no seeded item');
        const title = await page.locator('.work-items tbody .item-title').first().innerText();
        return { count, title };
      },
    },
  ];

  try {
    await waitForApp();
    for (const scene of scenes) {
      let lastError;
      for (let take = 1; take <= 3; take += 1) {
        const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1, reducedMotion: scene.reducedMotion ?? 'no-preference' });
        const page = await context.newPage();
        const webm = resolve(CAP, `${scene.id}-take${take}.webm`);
        const mp4 = resolve(CAP, `${scene.id}.mp4`);
        try {
          await page.goto(URL_BASE, { waitUntil: 'networkidle' });
          await page.screencast.start({ path: webm, size: VIEWPORT, fps: 30, quality: 100 });
          const started = Date.now();
          const evidence = await scene.act(page);
          const remaining = scene.seconds * 1000 - (Date.now() - started);
          if (remaining > 0) await page.waitForTimeout(remaining);
          await page.screencast.stop();
          execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-an', mp4]);
          report.scenes[scene.id] = { seconds: scene.seconds, take, evidence, mp4: `captures/${scene.id}.mp4` };
          console.log(`${scene.id}: PASS take ${take} (${scene.seconds}s)`);
          await context.close();
          break;
        } catch (error) {
          lastError = error;
          try { await page.screencast.stop(); } catch { /* not started */ }
          await context.close();
          console.error(`${scene.id}: take ${take} failed — ${error.message}`);
          if (take === 3) report.scenes[scene.id] = { seconds: scene.seconds, take: 'BLOCKED', reason: error.message };
        }
      }
      if (report.scenes[scene.id].take === 'BLOCKED') throw lastError;
    }
    writeFileSync(resolve(CAP, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
    console.log(`CAPTURE PASS — ${Object.keys(report.scenes).length}/${scenes.length} scenes`);
  } finally {
    await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
