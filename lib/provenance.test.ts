import { describe, expect, it, vi } from 'vitest';
import {
  instrumentedCount,
  instrumentedFetch,
  observeRequestsDuring,
  resetInstrumentedCount,
  runRules,
  sealState,
} from './provenance';

describe('runRules', () => {
  it('strips quoted replies and emits QUOTE-STRIP-2', () => {
    const r = runRules('Live answer\n> old quoted reply\nDone');
    expect(r.output).not.toContain('old quoted reply');
    expect(r.fired).toContain('QUOTE-STRIP-2');
  });
  it('strips signatures and emits SIG-STRIP-1', () => {
    const r = runRules('Please help\nSent from my phone\n');
    expect(r.output).not.toContain('Sent from my phone');
    expect(r.fired).toContain('SIG-STRIP-1');
  });
  it('collapses whitespace and emits WS-COLLAPSE-1', () => {
    const r = runRules('hello    there');
    expect(r.output).toBe('hello there');
    expect(r.fired).toContain('WS-COLLAPSE-1');
  });
  it('returns byte-identical output on a rerun', () => {
    const input = 'urgent!!   order #4821\n> old mail\nRegards, team';
    const a = runRules(input);
    const b = runRules(input);
    expect(a.output).toBe(b.output);
    expect(a.fired).toEqual(b.fired);
  });
});

describe('observeRequestsDuring', () => {
  it('counts the observed delta with an injected counter', async () => {
    let n = 4;
    const seen = await observeRequestsDuring(async () => 'ok', () => (n += 2));
    expect(seen.result).toBe('ok');
    expect(seen.count).toBe(2);
  });
  it('never reports a negative count', async () => {
    let n = 9;
    const seen = await observeRequestsDuring(() => 1, () => --n);
    expect(seen.count).toBe(0);
  });
  it('counts a real fetch at initiation, before Resource Timing publishes its entry', async () => {
    resetInstrumentedCount();
    const fakeFetch = vi.fn().mockResolvedValue(new Response('ok'));
    vi.stubGlobal('fetch', fakeFetch);
    try {
      const seen = await observeRequestsDuring(
        async () => instrumentedFetch('/__probe?t=1').then(() => runRules('hello   there')),
        instrumentedCount,
      );
      expect(fakeFetch).toHaveBeenCalledTimes(1);
      expect(seen.count).toBe(1);
      expect(seen.result.fired).toContain('WS-COLLAPSE-1');
    } finally {
      vi.unstubAllGlobals();
      resetInstrumentedCount();
    }
  });
});

describe('sealState', () => {
  const result = runRules('hello   there');
  it('gives error precedence over every other state', () => {
    expect(sealState(result, 'ready', true, true)).toBe('error');
  });
  it('maps phase and crack to the four remaining states', () => {
    expect(sealState(null, 'idle', false, false)).toBe('empty');
    expect(sealState(result, 'working', false, false)).toBe('transforming');
    expect(sealState(result, 'ready', false, false)).toBe('sealed');
    expect(sealState(result, 'ready', true, false)).toBe('cracked');
  });
  it('maps a null result in the working phase to transforming', () => {
    expect(sealState(null, 'working', false, false)).toBe('transforming');
  });
  it('keeps empty when there is no result and no work', () => {
    expect(sealState(null, 'idle', false, false)).toBe('empty');
  });
});
