export type RuleId = 'QUOTE-STRIP-2' | 'SIG-STRIP-1' | 'WS-COLLAPSE-1';

export interface RuleResult {
  output: string;
  fired: RuleId[];
}

export function runRules(input: string): RuleResult {
  const fired: RuleId[] = [];
  let output = input;

  if (/^\s*>/m.test(output)) {
    output = output.replace(/^\s*>.*(\n|$)/gm, '');
    fired.push('QUOTE-STRIP-2');
  }
  if (/^\s*(sent from my|regards[,\s]|thanks[,\s])/im.test(output)) {
    output = output.replace(/^\s*(sent from my|regards[,\s]|thanks[,\s]).*(\n|$)/gim, '');
    fired.push('SIG-STRIP-1');
  }
  if (/\s{2,}/.test(output)) {
    output = output.replace(/\s{2,}/g, ' ').trim();
    fired.push('WS-COLLAPSE-1');
  }
  return { output, fired };
}

export interface Observed<T> {
  result: T;
  count: number;
}

export function resourceCount(): number {
  if (typeof performance === 'undefined' || typeof performance.getEntriesByType !== 'function') {
    return 0;
  }
  return performance.getEntriesByType('resource').length;
}

// Resource Timing entries for a fetch are published asynchronously by Chromium —
// often AFTER `await fetch()` resolves. Reading performance entries immediately
// would therefore miss the very request that must falsify the seal. Count the
// real fetch at initiation instead; this is an observation, not a hard-coded flag.
let instrumentedHits = 0;

export function resetInstrumentedCount(): void {
  instrumentedHits = 0;
}

export function instrumentedCount(): number {
  return instrumentedHits;
}

export function instrumentedFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  instrumentedHits += 1;
  return fetch(input, init);
}

export async function observeRequestsDuring<T>(
  work: () => T | Promise<T>,
  countNow: () => number = resourceCount,
): Promise<Observed<T>> {
  const before = countNow();
  const result = await work();
  const after = countNow();
  return { result, count: Math.max(0, after - before) };
}

export function sealState(
  result: RuleResult | null,
  phase: 'idle' | 'working' | 'ready',
  cracked: boolean,
  blocked: boolean,
): 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error' {
  if (blocked) return 'error';
  if (phase === 'working') return 'transforming';
  if (phase === 'idle' || result === null) return 'empty';
  return cracked ? 'cracked' : 'sealed';
}
