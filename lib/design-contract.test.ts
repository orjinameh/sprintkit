import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), 'app/globals.css'), 'utf8');
const seal = readFileSync(resolve(process.cwd(), 'components/ProvenanceSeal.tsx'), 'utf8');
const lab = readFileSync(resolve(process.cwd(), 'components/ProofLab.tsx'), 'utf8');

describe('design & motion contract', () => {
  it('exposes the five seal states through data-state', () => {
    for (const state of ['empty', 'transforming', 'sealed', 'cracked', 'error']) {
      expect(seal).toContain(`'${state}'`);
    }
    expect(seal).toContain('data-state={state}');
  });
  it('defines the named seal-drop, seal-crack and slip-unfurl keyframes', () => {
    expect(css).toContain('@keyframes seal-drop');
    expect(css).toContain('@keyframes seal-crack');
    expect(css).toContain('@keyframes slip-unfurl');
    expect(css).toContain("data-state='cracked'");
  });
  it('provides a 120ms reduced-motion fallback', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toMatch(/animation-duration:\s*120ms/);
  });
  it('renders the seal from first load and offers the falsifying control', () => {
    expect(lab).toContain('result ?? EMPTY_RESULT');
    expect(lab).toContain('Simulate remote call');
    expect(lab).toContain('observeRequestsDuring');
  });
});
