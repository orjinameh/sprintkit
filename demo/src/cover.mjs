import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = resolve(ROOT, '../out');
const PORT = 3198;
const DEST = resolve(ROOT, '../docs/gates/assets/cover.png');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', OUT], { stdio: 'ignore' });
const browser = await chromium.launch({ headless: true });
try {
  let ready = false;
  for (let i = 0; i < 40 && !ready; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/`);
      ready = res.ok && /provenance seal/i.test(await res.text());
    } catch { /* wait */ }
    if (!ready) await sleep(250);
  }
  if (!ready) throw new Error('static export not ready for cover capture');

  mkdirSync(resolve(DEST, '..'), { recursive: true });
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Try sample' }).click();
  await page.getByRole('button', { name: 'Transform', exact: true }).click();
  await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'sealed');
  await page.getByRole('button', { name: 'Crack the provenance seal' }).click();
  await page.waitForFunction(() => document.querySelector('.seal-panel')?.getAttribute('data-state') === 'cracked');
  await page.waitForTimeout(1200);
  await page.locator('.proof-grid').screenshot({ path: DEST });
  console.log(`COVER PASS — ${DEST}`);
  await context.close();
} finally {
  await browser.close();
  server.kill('SIGTERM');
}
