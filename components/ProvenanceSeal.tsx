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
        {state === 'empty' || state === 'transforming' ? (
          <p className="seal-placeholder" role="status">
            {state === 'empty' ? 'No transform yet — load the sample or paste a thread.' : 'Reading local rules…'}
          </p>
        ) : null}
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
        {state === 'cracked' || state === 'error' ? (
          <div className="provenance-slip" role="status" aria-live="polite">
            <span className="slip-label">Transform record</span>
            <code className="slip-rule">{firstRule}</code>
            <span className="slip-count">{count} requests during this transform</span>
            <strong className="slip-stamp">{state === 'error' ? 'NOT CERTIFIED' : 'verified locally'}</strong>
          </div>
        ) : null}
      </div>
      <p className="seal-rule-list">Rules fired: {result.fired.length > 0 ? result.fired.join(' · ') : 'none'}</p>
    </section>
  );
}
