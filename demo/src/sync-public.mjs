import { copyFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const SCENES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

function sync(fromDir, toDir, extensions) {
  mkdirSync(toDir, { recursive: true });
  for (const name of readdirSync(fromDir)) {
    if (!extensions.some((ext) => name.endsWith(ext))) continue;
    const from = resolve(fromDir, name);
    if (!statSync(from).isFile()) continue;
    copyFileSync(from, resolve(toDir, name));
  }
}

// Remotion's staticFile() resolves from public/, while captures/audio are kept
// outside it so generated media stays clearly disposable. Copy before render.
sync(resolve(ROOT, 'captures'), resolve(ROOT, 'public/captures'), ['.mp4']);
sync(resolve(ROOT, 'audio'), resolve(ROOT, 'public/audio'), ['.mp3', '.json']);

for (const scene of SCENES) {
  for (const path of [`public/captures/${scene}.mp4`, `public/audio/${scene}.mp3`]) {
    const full = resolve(ROOT, path);
    try {
      statSync(full);
    } catch {
      throw new Error(`missing ${path} — run npm run capture and npm run narrate first`);
    }
  }
}
console.log('SYNC PASS — 6 clips, 6 narration tracks, word timings in public/');
