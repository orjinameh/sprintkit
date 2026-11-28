'use client';

import { useState } from 'react';
import {
  instrumentedCount,
  instrumentedFetch,
  observeRequestsDuring,
  resourceCount,
  runRules,
  sealState,
  type RuleResult,
} from '@/lib/provenance';
import ProvenanceSeal from '@/components/ProvenanceSeal';

const SAMPLE = `hey!! our order #4821    was supposed to arrive Tuesday but it still hasnt shown up... tracking says "delivered to front desk" but nobody here got anything. we need this for a client demo on Friday so this is kind of urgent??? can someone please confirm where the package is and send a replacement asap?\n> older thread\nSent from my phone`;

const EMPTY_RESULT: RuleResult = { output: '', fired: [] };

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
        await instrumentedFetch(`/__probe?t=${Date.now()}`);
      }
      return runRules(input);
    }, simulateRemote ? instrumentedCount : resourceCount);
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
      <ProvenanceSeal result={result ?? EMPTY_RESULT} state={state} count={count} onCrack={() => setCracked(true)} />
    </div>
  );
}
