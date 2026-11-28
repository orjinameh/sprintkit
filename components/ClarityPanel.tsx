'use client';

import { useState } from 'react';
import { analyzeText, type ClarityResult } from '@/lib/clarity';

export default function ClarityPanel() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ClarityResult | null>(null);
  const [copied, setCopied] = useState(false);

  function handleAnalyze() {
    setResult(analyzeText(input));
    setCopied(false);
  }

  async function handleCopy() {
    if (!result?.response) return;
    try {
      await navigator.clipboard.writeText(result.response);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="panel clarity-panel" aria-labelledby="clarity-title">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Primary</p>
          <h2 id="clarity-title">Clarity analyzer</h2>
          <p className="panel-copy">Paste messy text, get the signal, and leave with a ready response.</p>
        </div>
      </div>

      <label className="field">
        <span className="field-label">Message or notes</span>
        <textarea
          className="textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste an email, chat thread, or rough notes..."
          rows={7}
        />
      </label>

      <div className="actions">
        <button type="button" className="button primary" onClick={handleAnalyze}>
          Analyze
        </button>
      </div>

      {result && (
        <div className="result-grid" aria-live="polite">
          <article className="result-card">
            <h3>Summary</h3>
            <p>{result.summary}</p>
          </article>

          <article className="result-card">
            <h3>Key points</h3>
            {result.keyPoints.length > 0 ? (
              <ul className="result-list">
                {result.keyPoints.map((point, index) => (
                  <li key={`${index}-${point}`}>{point}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">No key points yet.</p>
            )}
          </article>

          <article className="result-card">
            <h3>Next steps</h3>
            {result.actions.length > 0 ? (
              <ul className="result-list">
                {result.actions.map((action, index) => (
                  <li key={`${index}-${action}`}>{action}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">No explicit next steps detected.</p>
            )}
          </article>

          <article className="result-card response-card">
            <div className="response-header">
              <h3>Copy-ready response</h3>
              <button
                type="button"
                className="button ghost"
                onClick={handleCopy}
                disabled={!result.response}
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="response-block">{result.response || 'No response generated.'}</pre>
          </article>
        </div>
      )}
    </section>
  );
}
