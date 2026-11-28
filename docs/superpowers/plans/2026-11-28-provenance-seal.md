# Provenance Seal Implementation Plan

**Goal:** Build the local-first Provenance Seal demo selected by idea-forge I-038, with an observed request count and real emitted rule IDs.
**Architecture:** A pure rule engine and request observer produce a transform result; a client Proof Lab page drives them; a seal component renders the five motion states; CSS carries the 1 s signature sequence with reduced-motion fallback. All logic is local and static-export safe.
**Tech Stack:** Next.js 15 App Router, TypeScript strict, React 19, Vitest 3, plain CSS.
**Source spec:** docs/superpowers/specs/2026-11-28-provenance-seal-design.md

---

### Task 1: Provenance core

**Files:**
- Create: `lib/provenance.ts`
- Test: `lib/provenance.test.ts`

**Effort:** high
**Provides:** export type RuleId = 'QUOTE-STRIP-2' | 'SIG-STRIP-1' | 'WS-COLLAPSE-1' || export interface RuleResult { output: string; fired: RuleId[] } || export function runRules(input: string): RuleResult || export interface Observed<T> { result: T; count: number } || export function observeRequestsDuring<T>(work: () => T | Promise<T>, countNow?: () => number): Promise<Observed<T>> || export function sealState(result: RuleResult | null, phase: 'idle' | 'working' | 'ready', cracked: boolean, blocked: boolean): 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error'
**Requires:** none

- [ ] **Step 1: Write the failing test**
      ```ts
      import { describe, expect, it } from 'vitest';
      import { observeRequestsDuring, runRules, sealState } from './provenance';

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
      });
      ```

- [ ] **Step 2: Run to confirm it fails**
      Run: `npx vitest run lib/provenance.test.ts`
      Expected: FAIL — module `./provenance` not found

- [ ] **Step 3: Minimal implementation**
      ```ts
      export type RuleId = 'QUOTE-STRIP-2' | 'SIG-STRIP-1' | 'WS-COLLAPSE-1';

      export interface RuleResult {
        output: string;
        fired: RuleId[];
      }

      export function runRules(input: string): RuleResult {
        const fired: RuleId[] = [];
        let output = input;

        if (/^\s*>/m.test(output)) {
          output = output.replace(/^\s*>.*(?:\n|$)/gm, '');
          fired.push('QUOTE-STRIP-2');
        }
        if (/^\s*(sent from my|regards[,\s]|thanks[,\s])/im.test(output)) {
          output = output.replace(/^\s*(sent from my|regards[,\s]|thanks[,\s]).*(?:\n|$)/gim, '');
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

      function resourceCount(): number {
        if (typeof performance === 'undefined' || typeof performance.getEntriesByType !== 'function') {
          return 0;
        }
        return performance.getEntriesByType('resource').length;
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
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `npx vitest run lib/provenance.test.ts`
      Expected: PASS — 8 tests

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T1: deterministic rules, request observer and seal state`

---

### Task 2: Provenance Seal motion and interaction states

**Files:**
- Create: `components/ProvenanceSeal.tsx`
- Modify: `app/globals.css`

**Depends on:** Task 1
**Effort:** high
**Provides:** export default function ProvenanceSeal(props: { result: RuleResult; state: 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error'; count: number; onCrack: () => void }): JSX.Element
**Requires:** export function sealState(result: RuleResult | null, phase: 'idle' | 'working' | 'ready', cracked: boolean, blocked: boolean): 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error' || export interface RuleResult { output: string; fired: RuleId[] }

- [ ] **Step 1: Write the failing contract assertion**
      Run: `test -f components/ProvenanceSeal.tsx && grep -q 'data-state' components/ProvenanceSeal.tsx`
      Expected: FAIL — the component does not exist yet. This is the TDD red step; the contract is `data-state` on the seal root plus the CSS keyframes checked in Step 4.

- [ ] **Step 2: Run to confirm it fails**
      Run: `test -f components/ProvenanceSeal.tsx && grep -q 'data-state' components/ProvenanceSeal.tsx`
      Expected: FAIL — `components/ProvenanceSeal.tsx` missing

- [ ] **Step 3: Minimal implementation**
      ```tsx
      'use client';

      import type { RuleResult } from '@/lib/provenance';

      interface Props {
        result: RuleResult;
        state: 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error';
        count: number;
        onCrack: () => void;
      }

      export default function ProvenanceSeal({ result, state, count, onCrack }: Props) {
        const firstRule = result.fired[0] ?? 'NO-RULE';
        return (
          <section className="seal-panel" data-state={state} aria-labelledby="seal-title">
            <div className="seal-head">
              <p className="eyebrow">Proof · not a promise</p>
              <h2 id="seal-title">The provenance seal</h2>
              <p className="panel-copy">Crack the seal to see which rule ran and what the browser actually observed.</p>
            </div>
            <div className="seal-stage">
              <button
                type="button"
                className="wax-seal"
                onClick={onCrack}
                disabled={state !== 'sealed'}
                aria-label="Crack the provenance seal"
              >
                <span aria-hidden="true">◈</span>
              </button>
              <svg className="seal-crack" viewBox="0 0 100 100" aria-hidden="true">
                <path d="M50 4 L44 38 L58 56 L48 96" />
              </svg>
              <div className="provenance-slip" role="status" aria-live="polite">
                <span className="slip-label">Transform record</span>
                <code className="slip-rule">{firstRule}</code>
                <span className="slip-count">{count} requests during this transform</span>
                <strong className="slip-stamp">{state === 'error' ? 'NOT CERTIFIED' : 'verified locally'}</strong>
              </div>
            </div>
            <p className="seal-rule-list">Rules fired: {result.fired.length > 0 ? result.fired.join(' · ') : 'none'}</p>
          </section>
        );
      }
      ```
      Append to `app/globals.css`:
      ```css
      .seal-panel { position: relative; padding: clamp(1.4rem, 3vw, 2.4rem); border-radius: 20px; border: 1px solid var(--line); background: linear-gradient(150deg, var(--surface-2), var(--surface-3) 74%); overflow: hidden; }
      .seal-head { max-width: 52ch; margin-bottom: 1.5rem; }
      .seal-stage { position: relative; min-height: 250px; display: grid; place-items: center; }
      .wax-seal { width: 92px; height: 92px; border-radius: 50%; border: none; cursor: pointer; color: #fff; font-size: 2rem; background: radial-gradient(circle at 34% 28%, #d96b76, #7e2230 68%); box-shadow: 0 18px 44px rgba(0,0,0,.45), inset 0 2px 6px rgba(255,255,255,.32); }
      .wax-seal:disabled { cursor: default; opacity: .72; }
      .wax-seal:focus-visible, .button:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
      .seal-crack { position: absolute; width: 120px; height: 120px; pointer-events: none; }
      .seal-crack path { fill: none; stroke: rgba(255,255,255,.85); stroke-width: 1.6; stroke-dasharray: 140; stroke-dashoffset: 140; }
      .provenance-slip { position: absolute; bottom: 0; width: min(100%, 380px); padding: 1rem 1.2rem; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); display: grid; gap: .35rem; transform: translateY(14px) scale(.98); opacity: 0; }
      .slip-label { font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
      .slip-rule { font-size: 1.05rem; color: var(--accent); }
      .slip-count { font-variant-numeric: tabular-nums; }
      .slip-stamp { font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; }
      .seal-panel[data-state='cracked'] .wax-seal { animation: seal-drop 420ms cubic-bezier(0.2, 1.4, 0.3, 1) both; }
      .seal-panel[data-state='cracked'] .seal-crack path { animation: seal-crack 300ms ease-out 260ms forwards; }
      .seal-panel[data-state='cracked'] .provenance-slip { animation: slip-unfurl 320ms cubic-bezier(0.2, 1.4, 0.3, 1) 460ms both; }
      .seal-panel[data-state='error'] .wax-seal { box-shadow: 0 0 0 3px #e0a23c, 0 18px 44px rgba(0,0,0,.45); }
      .seal-panel[data-state='error'] .slip-stamp::before { content: '! '; }
      @keyframes seal-drop { 0% { transform: translateY(-26px) scale(1.08); opacity: .4; } 60% { transform: translateY(0) scale(.94); opacity: 1; } 100% { transform: none; opacity: 1; } }
      @keyframes seal-crack { to { stroke-dashoffset: 0; } }
      @keyframes slip-unfurl { from { transform: translateY(14px) scale(.98); opacity: 0; } to { transform: none; opacity: 1; } }
      @media (prefers-reduced-motion: reduce) {
        .seal-panel[data-state='cracked'] .wax-seal,
        .seal-panel[data-state='cracked'] .seal-crack path,
        .seal-panel[data-state='cracked'] .provenance-slip { animation-duration: 120ms; animation-delay: 0ms; }
        .seal-crack { display: none; }
      }
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `test -f components/ProvenanceSeal.tsx && grep -q 'data-state' components/ProvenanceSeal.tsx && npm test && npm run build`
      Expected: PASS — 8 tests, static export, `data-state` and `@keyframes seal-drop` present in `out/index.html` / CSS

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T2: Provenance Seal motion and five interaction states`

---

### Task 3: Proof Lab page with fixture and falsifiable counter

**Files:**
- Create: `components/ProofLab.tsx`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

**Depends on:** Task 1, Task 2
**Effort:** medium
**Provides:** export default function ProofLab(): JSX.Element
**Requires:** export function runRules(input: string): RuleResult || export function observeRequestsDuring<T>(work: () => T | Promise<T>, countNow?: () => number): Promise<Observed<T>> || export interface RuleResult { output: string; fired: RuleId[] } || export function sealState(result: RuleResult | null, phase: 'idle' | 'working' | 'ready', cracked: boolean, blocked: boolean): 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error' || export default function ProvenanceSeal(props: { result: RuleResult; state: 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error'; count: number; onCrack: () => void }): JSX.Element

- [ ] **Step 1: Write the failing contract assertion**
      Run: `test -f components/ProofLab.tsx && grep -q 'Simulate remote call' components/ProofLab.tsx`
      Expected: FAIL — the Proof Lab component does not exist yet. This is the TDD red step.

- [ ] **Step 2: Run to confirm it fails**
      Run: `test -f components/ProofLab.tsx && grep -q 'Simulate remote call' components/ProofLab.tsx`
      Expected: FAIL — `components/ProofLab.tsx` missing

- [ ] **Step 3: Minimal implementation**
      ```tsx
      'use client';

      import { useState } from 'react';
      import { observeRequestsDuring, runRules, sealState, type RuleResult } from '@/lib/provenance';
      import ProvenanceSeal from '@/components/ProvenanceSeal';

      const SAMPLE = `hey!! our order #4821    was supposed to arrive Tuesday but it still hasnt shown up... tracking says "delivered to front desk" but nobody here got anything. we need this for a client demo on Friday so this is kind of urgent??? can someone please confirm where the package is and send a replacement asap?\n> older thread\nSent from my phone`;

      export default function ProofLab() {
        const [input, setInput] = useState('');
        const [result, setResult] = useState<RuleResult | null>(null);
        const [count, setCount] = useState(0);
        const [phase, setPhase] = useState<'idle' | 'working' | 'ready'>('idle');
        const [cracked, setCracked] = useState(false);
        const [simulateRemote, setSimulateRemote] = useState(false);
        const [blocked, setBlocked] = useState(false);

        async function transform() {
          if (!input.trim()) return;
          setPhase('working');
          setCracked(false);
          setBlocked(false);
          const observed = await observeRequestsDuring(async () => {
            if (simulateRemote) {
              await fetch(`/__probe?t=${Date.now()}`);
            }
            return runRules(input);
          });
          setResult(observed.result);
          setCount(observed.count);
          setPhase('ready');
          setBlocked(observed.count > 0);
        }

        const state = sealState(result, phase, cracked, blocked);

        return (
          <div className="proof-grid">
            <section className="panel input-panel">
              <p className="eyebrow">Input · local only</p>
              <h2>Bring the messy thread</h2>
              <textarea
                className="textarea"
                value={input}
                onChange={(event) => { setInput(event.target.value); setPhase('idle'); setCracked(false); }}
                placeholder="Paste an email, chat thread, or rough notes..."
                rows={8}
              />
              <div className="actions">
                <button type="button" className="button primary" onClick={transform} disabled={phase === 'working'}>
                  {phase === 'working' ? 'Transforming…' : 'Transform'}
                </button>
                <button type="button" className="button small" onClick={() => { setInput(SAMPLE); setPhase('idle'); setCracked(false); }}>
                  Try sample
                </button>
                <label className="toggle">
                  <input type="checkbox" checked={simulateRemote} onChange={(e) => setSimulateRemote(e.target.checked)} />
                  Simulate remote call
                </label>
              </div>
              <p className="hint">Observed requests: {count} · Rules are emitted by the code that ran.</p>
              {result ? <pre className="output-block">{result.output}</pre> : null}
            </section>
            {result ? (
              <ProvenanceSeal result={result} state={state} count={count} onCrack={() => setCracked(true)} />
            ) : null}
          </div>
        );
      }
      ```
      Replace `app/page.tsx` with:
      ```tsx
      import ProofLab from '@/components/ProofLab';

      export default function Page() {
        return (
          <main className="app-shell">
            <header className="topbar">
              <div>
                <p className="eyebrow">Provenance Seal</p>
                <h1>Proof, not a promise.</h1>
                <p className="lede">Transform a messy thread locally, then crack the seal to see the exact rule and the requests the browser actually observed.</p>
              </div>
            </header>
            <ProofLab />
          </main>
        );
      }
      ```
      Append to `app/globals.css`:
      ```css
      .proof-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 1.2rem; align-items: start; }
      .input-panel { padding: clamp(1.4rem, 3vw, 2.4rem); border-radius: 20px; border: 1px solid var(--line); background: var(--surface-2); }
      .toggle { display: inline-flex; align-items: center; gap: .5rem; font-size: .86rem; }
      .toggle input { accent-color: var(--accent); }
      .output-block { white-space: pre-wrap; word-break: break-word; padding: 1rem; border-radius: 12px; background: var(--surface); border: 1px solid var(--line); font-size: .88rem; }
      @media (max-width: 900px) { .proof-grid { grid-template-columns: 1fr; } }
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `test -f components/ProofLab.tsx && grep -q 'Simulate remote call' components/ProofLab.tsx && npm test && npm run build`
      Expected: PASS — 8 tests, static export, `Simulation` control and seal present in `out/index.html`

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T3: Proof Lab page with fixture and falsifiable counter`

---

### Task 4: README for Provenance Seal (schema R1, v1)

**Files:**
- Modify: `README.md`

**Effort:** low
**Model tier:** fast
**Provides:** README.md documents the Provenance Seal app with commands, deploy targets and the falsifiable counter
**Requires:** none

- [ ] **Step 1: Write the failing contract assertion**
      Run: `for h in Overview Features Stack 'Getting started' Commands Deploy Testing 'Design & Motion'; do grep -q "## $h" README.md || exit 1; done`
      Expected: FAIL — the current README still describes the old Clarity analyzer and lacks the required headings.

- [ ] **Step 2: Run to confirm it fails**
      Run: `for h in Overview Features Stack 'Getting started' Commands Deploy Testing 'Design & Motion'; do grep -q "## $h" README.md || exit 1; done`
      Expected: FAIL — `## Testing` and `## Design & Motion` are missing

- [ ] **Step 3: Minimal implementation**
      ```md
      # Provenance Seal

      ## Overview
      Transform a messy support thread locally and crack a wax seal to see the exact rule that ran and the number of network requests the browser observed during the transform. The count is observed, never hard-coded; "Simulate remote call" makes the zero falsifiable.

      ## Features
      - Deterministic local rules with emitted IDs: `QUOTE-STRIP-2`, `SIG-STRIP-1`, `WS-COLLAPSE-1`
      - Transform-scoped request counter with a deliberate falsifying control
      - Five interaction states: empty, transforming, sealed, cracked, error
      - Seeded 1 a.m. support-thread fixture; byte-identical output on rerun

      ## Stack
      Next.js 15 App Router · TypeScript strict · React 19 · Vitest 3 · plain CSS · static export

      ## Getting started
      `npm install` then `npm run dev`.

      ## Commands
      `npm run dev` · `npm test` · `npm run build` · `npm run preview`

      ## Deploy
      Root-domain builds use the default empty `basePath`; GitHub Pages builds with `NEXT_PUBLIC_BASE_PATH=/sprintkit` (set in the workflow).

      ## Testing
      `npm test` runs the Vitest suite; `npx vitest run lib/provenance.test.ts` target-checks the rule engine, observer and state reducer.

      ## Design & Motion
      The signature "Provenance Seal" sequence is a 1 s CSS/SVG keyframe: seal drop → SVG crack → slip unfurl, with a 120 ms reduced-motion crossfade and `data-state` assertions. No submission or demo-video artifacts are part of this repo.
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `for h in Overview Features Stack 'Getting started' Commands Deploy Testing 'Design & Motion'; do grep -q "## $h" README.md || exit 1; done && npm test && npm run build`
      Expected: PASS — all headings present, 8 tests green, static export built

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T4: README for Provenance Seal`

---

### Task 5: Reach every seal state from first load

**Files:**
- Modify: `components/ProofLab.tsx`
- Modify: `components/ProvenanceSeal.tsx`
- Modify: `app/globals.css`
- Modify: `lib/provenance.test.ts`

**Depends on:** Task 1, Task 2, Task 3
**Effort:** medium
**Provides:** export default function ProofLab(): JSX.Element (seal rendered from first load) || all five data-state values reachable including empty and transforming
**Requires:** export function sealState(result: RuleResult | null, phase: 'idle' | 'working' | 'ready', cracked: boolean, blocked: boolean): 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error' || export interface RuleResult { output: string; fired: RuleId[] } || export default function ProvenanceSeal(props: { result: RuleResult; state: 'empty' | 'transforming' | 'sealed' | 'cracked' | 'error'; count: number; onCrack: () => void }): JSX.Element || export default function ProofLab(): JSX.Element

- [ ] **Step 1: Write the failing contract assertion**
      Run: `grep -q 'seal-placeholder' components/ProvenanceSeal.tsx && grep -q 'result ?? EMPTY_RESULT' components/ProofLab.tsx`
      Expected: FAIL — neither the placeholder copy nor the always-rendered seal exists yet. Also append these two tests to `lib/provenance.test.ts`:
      ```ts
      it('maps a null result in the working phase to transforming', () => {
        expect(sealState(null, 'working', false, false)).toBe('transforming');
      });
      it('keeps empty when there is no result and no work', () => {
        expect(sealState(null, 'idle', false, false)).toBe('empty');
      });
      ```

- [ ] **Step 2: Run to confirm it fails**
      Run: `grep -q 'seal-placeholder' components/ProvenanceSeal.tsx && grep -q 'result ?? EMPTY_RESULT' components/ProofLab.tsx`
      Expected: FAIL — `components/ProvenanceSeal.tsx` has no placeholder copy

- [ ] **Step 3: Minimal implementation**
      In `components/ProofLab.tsx`, add immediately after the `SAMPLE` constant:
      ```tsx
      const EMPTY_RESULT: RuleResult = { output: '', fired: [] };
      ```
      Replace the conditional seal block (`{result ? (<ProvenanceSeal ... />) : null}`) with an always-rendered seal:
      ```tsx
      <ProvenanceSeal result={result ?? EMPTY_RESULT} state={state} count={count} onCrack={() => setCracked(true)} />
      ```
      In `components/ProvenanceSeal.tsx`, insert inside `.seal-stage`, before the wax-seal button:
      ```tsx
      {state === 'empty' || state === 'transforming' ? (
        <p className="seal-placeholder" role="status">
          {state === 'empty' ? 'No transform yet — load the sample or paste a thread.' : 'Reading local rules…'}
        </p>
      ) : null}
      ```
      Change the `.provenance-slip` div so it renders only when `state === 'cracked' || state === 'error'` (wrap the existing div in that condition; keep its contents unchanged).
      Append to `app/globals.css`:
      ```css
      .seal-placeholder { position: absolute; top: 1rem; left: 0; right: 0; text-align: center; color: var(--muted); font-size: .9rem; }
      .seal-panel[data-state='empty'] .wax-seal,
      .seal-panel[data-state='transforming'] .wax-seal { opacity: .45; }
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `grep -q 'seal-placeholder' components/ProvenanceSeal.tsx && grep -q 'result ?? EMPTY_RESULT' components/ProofLab.tsx && npm test && npm run build`
      Expected: PASS — 26 tests, static export, `data-state="empty"` in `out/index.html`

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T5: reach every seal state from first load`

---

### Task 6: Restore the work tracker as a secondary surface

**Files:**
- Modify: `app/page.tsx`

**Depends on:** Task 3, Task 5
**Effort:** low
**Provides:** export default function Page(): JSX.Element with ProofLab primary and WorkItems secondary
**Requires:** export default function ProofLab(): JSX.Element

- [ ] **Step 1: Write the failing contract assertion**
      Run: `grep -q 'WorkItems' app/page.tsx`
      Expected: FAIL — the tracker was removed from the page by Task 3.

- [ ] **Step 2: Run to confirm it fails**
      Run: `grep -q 'WorkItems' app/page.tsx`
      Expected: FAIL — `WorkItems` is not imported or rendered

- [ ] **Step 3: Minimal implementation**
      Modify `app/page.tsx` to import and render `WorkItems` below `ProofLab`, leaving the existing `main.app-shell`, `header.topbar` and all ProofLab markup untouched:
      ```tsx
      import ProofLab from '@/components/ProofLab';
      import WorkItems from '@/components/WorkItems';

      export default function Page() {
        return (
          <main className="app-shell">
            <header className="topbar">
              <div>
                <p className="eyebrow">Provenance Seal</p>
                <h1>Proof, not a promise.</h1>
                <p className="lede">Transform a messy thread locally, then crack the seal to see the exact rule and the requests the browser actually observed.</p>
              </div>
            </header>
            <ProofLab />
            <div className="dashboard-grid secondary-surface">
              <WorkItems />
            </div>
          </main>
        );
      }
      ```

- [ ] **Step 4: Run to confirm it passes**
      Run: `grep -q 'WorkItems' app/page.tsx && npm test && npm run build`
      Expected: PASS — 26 tests, static export, tracker markup present in `out/index.html`

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T6: restore work tracker as secondary surface`

---

### Task 7: Design & motion contract test

**Files:**
- Create: `lib/design-contract.test.ts`

**Depends on:** Task 5
**Effort:** low
**Provides:** a Vitest suite asserting AC-D2…AC-D5 against source
**Requires:** none

- [ ] **Step 1: Write the failing contract assertion**
      Run: `test -f lib/design-contract.test.ts`
      Expected: FAIL — the design-contract test does not exist yet. The contract it will enforce is AC-D2…AC-D5, listed in the test code below.

- [ ] **Step 2: Run to confirm it fails**
      Run: `test -f lib/design-contract.test.ts`
      Expected: FAIL — `lib/design-contract.test.ts` not found

- [ ] **Step 3: Minimal implementation**
      Create `lib/design-contract.test.ts` with this exact content:
      ```ts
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
      ```

      Do not weaken any assertion; do not edit the source files this test inspects. If an assertion fails, report BLOCKED with the exact missing contract — that is a real design regression, not a test problem.

- [ ] **Step 4: Run to confirm it passes**
      Run: `npx vitest run lib/design-contract.test.ts && npm test && npm run build`
      Expected: PASS — 4 design tests, 30 tests total, static export clean

- [ ] **Step 5: Commit (kernel-performed — no agent runs this)**
      Message: `T7: design and motion contract test`
