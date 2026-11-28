import React from 'react';
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Audio, Video } from '@remotion/media';
import { createTikTokStyleCaptions, type TikTokPage } from '@remotion/captions';
import wordsData from '../audio/words.json';

export const FPS = 30;
export const TITLE_FRAMES = 4 * FPS;
export const OUTRO_FRAMES = 6 * FPS;

/** Scene seconds mirror docs/demo/2026-11-28-demo-script.md §3 (single editorial source). */
export const SCENES = [
  { id: 'S1', seconds: 18 },
  { id: 'S2', seconds: 30 },
  { id: 'S3', seconds: 34 },
  { id: 'S4', seconds: 38 },
  { id: 'S5', seconds: 30 },
  { id: 'S6', seconds: 30 },
] as const;

type WordTiming = { text: string; start: number; end: number };
const words = wordsData as Record<string, WordTiming[]>;

/** edge-tts WordBoundary → Remotion Caption → word-timed pages. Leading spaces let the
 * caption packer break pages; timings themselves are never invented. */
const pagesByScene: Record<string, TikTokPage[]> = Object.fromEntries(
  Object.entries(words).map(([scene, timings]) => [
    scene,
    createTikTokStyleCaptions({
      captions: timings.map((word, index) => ({
        text: index === 0 ? word.text : ` ${word.text}`,
        startMs: Math.round(word.start * 1000),
        endMs: Math.round(word.end * 1000),
        timestampMs: null,
        confidence: null,
      })),
      combineTokensWithinMilliseconds: 1500,
      breakOnSilenceAfterMilliseconds: 450,
    }).pages,
  ]),
);

const INK = '#f5f2ea';
const GOLD = '#e0b45c';
const BACK = '#0b0f14';

const Card: React.FC<{ eyebrow: string; title: string; subtitle: string }> = ({ eyebrow, title, subtitle }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const rise = interpolate(frame, [0, 18], [26, 0], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: BACK, justifyContent: 'center', alignItems: 'center', opacity }}>
      <div style={{ textAlign: 'center', transform: `translateY(${rise}px)`, fontFamily: 'Georgia, serif' }}>
        <div style={{ color: GOLD, fontSize: 26, letterSpacing: 6, textTransform: 'uppercase', marginBottom: 22 }}>
          {eyebrow}
        </div>
        <div style={{ color: INK, fontSize: 92, fontWeight: 700, lineHeight: 1.06 }}>{title}</div>
        <div style={{ color: '#9aa6b2', fontSize: 32, marginTop: 26, fontFamily: 'Arial, sans-serif' }}>{subtitle}</div>
      </div>
    </AbsoluteFill>
  );
};

const WordCaptions: React.FC<{ scene: string }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const nowMs = (frame / FPS) * 1000;
  const pages = pagesByScene[scene] ?? [];
  const page = pages.find((p) => nowMs >= p.startMs && nowMs < p.startMs + p.durationMs);
  if (!page) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 56,
        transform: 'translateX(-50%)',
        maxWidth: 1560,
        padding: '12px 28px',
        borderRadius: 10,
        background: 'rgba(6, 9, 13, 0.86)',
        border: '1px solid rgba(224, 180, 92, 0.35)',
        color: INK,
        fontFamily: 'Arial, sans-serif',
        fontSize: 48,
        lineHeight: 1.25,
        textAlign: 'center',
        whiteSpace: 'nowrap',
        textShadow: '0 2px 8px #000',
      }}
    >
      {page.tokens.map((token, index) => {
        const active = nowMs >= token.fromMs && nowMs < token.toMs;
        return (
          <span
            key={`${scene}-${index}`}
            style={{ color: active ? GOLD : INK, fontWeight: active ? 700 : 400 }}
          >
            {token.text}
          </span>
        );
      })}
    </div>
  );
};

const SceneClip: React.FC<{ scene: (typeof SCENES)[number] }> = ({ scene }) => (
  <AbsoluteFill style={{ background: BACK }}>
    <Video
      src={staticFile(`captures/${scene.id}.mp4`)}
      muted
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
    <Audio src={staticFile(`audio/${scene.id}.mp3`)} />
    <WordCaptions scene={scene.id} />
    <div
      style={{
        position: 'absolute',
        top: 24,
        right: 32,
        color: 'rgba(245,242,234,0.55)',
        fontFamily: 'Arial, sans-serif',
        fontSize: 20,
        letterSpacing: 2,
      }}
    >
      {scene.id} · PROVENANCE SEAL
    </div>
  </AbsoluteFill>
);

export const ProvenanceSealDemo: React.FC = () => {
  let cursor = TITLE_FRAMES;
  return (
    <AbsoluteFill style={{ backgroundColor: BACK }}>
      <Sequence from={0} durationInFrames={TITLE_FRAMES}>
        <Card eyebrow="promptwaves · Devfolio" title="Proof, not a promise." subtitle="Provenance Seal — orjinameh/sprintkit" />
      </Sequence>
      {SCENES.map((scene) => {
        const from = cursor;
        const durationInFrames = scene.seconds * FPS;
        cursor += durationInFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <SceneClip scene={scene} />
          </Sequence>
        );
      })}
      <Sequence from={cursor} durationInFrames={OUTRO_FRAMES}>
        <Card eyebrow="real rule IDs · observed requests" title="No claim on faith." subtitle="github.com/orjinameh/sprintkit" />
      </Sequence>
    </AbsoluteFill>
  );
};
