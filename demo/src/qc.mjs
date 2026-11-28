import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const FINAL = resolve(ROOT, 'out/final.mp4');
const QC = resolve(ROOT, 'qc');
const FPS = 30;
const TITLE_FRAMES = 4 * FPS;
const OUTRO_FRAMES = 6 * FPS;
const SCENES = [
  { id: 'S1', seconds: 18 },
  { id: 'S2', seconds: 30 },
  { id: 'S3', seconds: 34 },
  { id: 'S4', seconds: 38 },
  { id: 'S5', seconds: 30 },
  { id: 'S6', seconds: 30 },
];
const EXPECTED = (TITLE_FRAMES + OUTRO_FRAMES + SCENES.reduce((n, s) => n + s.seconds * FPS, 0)) / FPS;

// loudnorm writes its measurement JSON to stderr, so combine both streams.
function run(command, args) {
  const result = spawnSync(command, args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} → ${result.status}: ${result.stderr}`);
  return `${result.stdout ?? ''}${result.stderr ?? ''}`;
}

mkdirSync(QC, { recursive: true });

const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', FINAL]));
const video = probe.streams.find((s) => s.codec_type === 'video');
const audio = probe.streams.find((s) => s.codec_type === 'audio');
const duration = Number(probe.format.duration);
const report = {
  date: new Date().toISOString(),
  expectedSeconds: EXPECTED,
  actualSeconds: duration,
  withinTolerance: Math.abs(duration - EXPECTED) / EXPECTED <= 0.10,
  video: { codec: video?.codec_name, width: video?.width, height: video?.height, fps: video?.r_frame_rate },
  audio: { codec: audio?.codec_name, channels: audio?.channels, sampleRate: audio?.sample_rate },
  frames: {},
  loudness: null,
};

// Per-scene keyframes: deterministic scene→timestamp mapping (demo-stack.md §QC keyframes).
let cursor = TITLE_FRAMES / FPS;
for (const scene of SCENES) {
  const at = cursor + 0.5;
  const target = resolve(QC, `scene_${scene.id}.jpg`);
  run('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(at), '-i', FINAL, '-frames:v', '1', '-q:v', '2', target]);
  const stats = run('ffmpeg', [
    '-loglevel', 'info', '-i', target,
    '-vf', 'signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-',
    '-f', 'null', '-',
  ]);
  const yavg = Number((stats.match(/lavfi\.signalstats\.YAVG=([\d.]+)/) ?? [])[1] ?? NaN);
  report.frames[scene.id] = { atSeconds: at, path: `qc/scene_${scene.id}.jpg`, meanLuma: yavg, nonBlank: Number.isFinite(yavg) && yavg > 10 };
  cursor += scene.seconds;
}
run('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '1', '-i', FINAL, '-frames:v', '1', '-q:v', '2', resolve(QC, 'scene_TITLE.jpg')]);
run('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(cursor + 1), '-i', FINAL, '-frames:v', '1', '-q:v', '2', resolve(QC, 'scene_OUTRO.jpg')]);

// Two-pass EBU R128 measurement (apply pass only if a correction is needed).
const loudRaw = run('ffmpeg', ['-hide_banner', '-nostats', '-i', FINAL, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
const block = loudRaw.slice(loudRaw.lastIndexOf('{'));
try {
  const measured = JSON.parse(block.slice(0, block.lastIndexOf('}') + 1));
  report.loudness = {
    measured_I: measured.input_i,
    measured_LRA: measured.input_lra,
    measured_TP: measured.input_tp,
    measured_thresh: measured.input_thresh,
    target: '-14 LUFS',
  };
} catch {
  report.loudness = { parse: 'FAILED', rawTail: loudRaw.slice(-400) };
}

writeFileSync(resolve(QC, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
const failures = [];
if (!report.withinTolerance) failures.push(`duration ${duration}s outside ±10% of ${EXPECTED}s`);
if (video?.width !== 1920 || video?.height !== 1080) failures.push('not 1080p');
if (!audio) failures.push('no audio stream');
for (const [id, frame] of Object.entries(report.frames)) {
  if (!frame.nonBlank) failures.push(`blank/unreadable keyframe for ${id}`);
}
if (failures.length) {
  console.error(`QC FAIL: ${failures.join('; ')}`);
  process.exitCode = 1;
} else {
  console.log('QC mechanical checks PASS — visual review of qc/scene_*.jpg is still required.');
}
