'use client';

import { useEffect, useRef, useState } from 'react';
import { analyzeText, type ClarityResult } from '@/lib/clarity';

type ClarityState = 'empty' | 'analyzing' | 'success' | 'copied' | 'error';

const SAMPLE_MESSAGE = `hey!! our order #4821    was supposed to arrive Tuesday but it still hasnt shown up... tracking says "delivered to front desk" but nobody here got anything. we need this for a client demo on Friday so this is kind of urgent??? can someone please confirm where the package is and send a replacement asap? thanks!!`;

const ANALYZING_MS = 420;
const COPIED_MS = 1600;

export default function ClarityPanel() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ClarityResult | null>(null);
  const [state, setState] = useState<ClarityState>('empty');
  const [runId, setRunId] = useState(0);
  const analysisTimer = useRef<number | null>(null);
  const copiedTimer = useRef<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function clearAnalysisTimer() {
    if (analysisTimer.current !== null) {
      window.clearTimeout(analysisTimer.current);
      analysisTimer.current = null;
    }
  }

  function clearCopiedTimer() {
    if (copiedTimer.current !== null) {
      window.clearTimeout(copiedTimer.current);
      copiedTimer.current = null;
    }
  }

  useEffect(() => {
    return () => {
      clearAnalysisTimer();
      clearCopiedTimer();
    };
  }, []);

  function startAnalysis() {
    if (state === 'analyzing') return;
    clearAnalysisTimer();
    clearCopiedTimer();

    const captured = input;
    if (!captured.trim()) {
      setResult(null);
      setState('error');
      return;
    }

    setResult(null);
    setState('analyzing');
    analysisTimer.current = window.setTimeout(() => {
      setResult(analyzeText(captured));
      setRunId((previous) => previous + 1);
      setState('success');
      analysisTimer.current = null;
    }, ANALYZING_MS);
  }

  function handleTrySample() {
    clearAnalysisTimer();
    clearCopiedTimer();
    setInput(SAMPLE_MESSAGE);
    setResult(null);
    setState('empty');
    inputRef.current?.focus();
  }

  function handleInputChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(event.target.value);
    if (state !== 'empty') {
      clearAnalysisTimer();
      clearCopiedTimer();
      setResult(null);
      setState('empty');
    }
  }

  async function handleCopy() {
    if (!result?.response || state === 'analyzing') return;
    try {
      await navigator.clipboard.writeText(result.response);
      clearCopiedTimer();
      setState('copied');
      copiedTimer.current = window.setTimeout(() => {
        setState('success');
        copiedTimer.current = null;
      }, COPIED_MS);
    } catch {
      clearCopiedTimer();
      setState('success');
    }
  }

  const isSettled = (state === 'success' || state === 'copied') && result !== null;

  return (
    <section
      className="panel clarity-panel"
      data-state={state}
      aria-labelledby="clarity-title"
      aria-busy={state === 'analyzing'}
    >
      <div className="panel-header clarity-header">
        <div>
          <p className="eyebrow">Primary · The 1 a.m. thread</p>
          <h2 id="clarity-title">Make the mess make sense.</h2>
          <p className="panel-copy">
            Paste the whole thread. In one pass you get the gist, the points that matter, the next
            moves, and a reply you can actually send.
          </p>
        </div>
        <span className="local-pill">
          <span aria-hidden="true">◉</span> On-device
        </span>
      </div>

      <div className="clarity-workspace">
        <div className="clarity-lane">
          <div className="lane-head">
            <span className="lane-number">01</span>
            <span className="lane-name">Messy input</span>
          </div>

          <div className="source-card">
            <label className="field">
              <span className="field-label">Message or notes</span>
              <textarea
                ref={inputRef}
                className="textarea"
                value={input}
                onChange={handleInputChange}
                onKeyDown={(event) => {
                  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                    event.preventDefault();
                    startAnalysis();
                  }
                }}
                placeholder="Paste an email, chat thread, or rough notes..."
                aria-invalid={state === 'error'}
                aria-describedby={state === 'error' ? 'clarity-error' : 'clarity-hint'}
                rows={7}
              />
            </label>
            <span className="scan-line" key={`scan-${runId}`} aria-hidden="true" />
          </div>

          <div className="actions">
            <button
              type="button"
              className="button primary analyze-button"
              onClick={startAnalysis}
              disabled={state === 'analyzing'}
            >
              {state === 'analyzing' ? 'Scanning…' : 'Analyze'}
              <span className="button-arrow" aria-hidden="true">→</span>
            </button>
            <button type="button" className="button small" onClick={handleTrySample}>
              Try sample
            </button>
          </div>
          <p className="hint" id="clarity-hint">
            Runs locally in your browser — nothing is uploaded. Ctrl/Cmd + Enter to analyze.
          </p>

          {state === 'error' ? (
            <div className="inline-error" id="clarity-error" role="alert">
              <span className="inline-error-icon" aria-hidden="true">!</span>
              <span>
                <strong>Nothing to analyze yet.</strong> Add a message above or load the sample —
                the analyzer needs text.
              </span>
            </div>
          ) : null}
        </div>

        <div className="clarity-lane output-lane">
          <div className="lane-head">
            <span className="lane-number">02</span>
            <span className="lane-name">Clear output</span>
            <span className="lane-pipeline">scan → structure → send</span>
          </div>

          <div className="output-stage">
            {state === 'empty' ? (
              <div className="empty-state">
                <div className="empty-diagram" aria-hidden="true">
                  <div className="diagram-input">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="diagram-arrow">→</span>
                  <div className="diagram-output">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <p className="empty-kicker">Awaiting input</p>
                <h3>Start with the mess.</h3>
                <p className="empty-copy">
                  Paste a thread above or load the sample. The input recedes, a scan sweeps across,
                  then the answer settles into four cards.
                </p>
                <span className="empty-cue">Try sample to watch the cascade</span>
              </div>
            ) : null}

            {state === 'analyzing' ? (
              <div className="skeleton" role="status" aria-live="polite">
                <p className="skeleton-status">
                  <span className="pulse-dot" aria-hidden="true" />
                  Scanning for the signal…
                </p>
                <div className="skeleton-grid">
                  <div className="skeleton-card skeleton-card-wide">
                    <span className="skeleton-label" />
                    <span className="skeleton-line width-70" />
                    <span className="skeleton-line width-45" />
                  </div>
                  <div className="skeleton-card">
                    <span className="skeleton-label" />
                    <span className="skeleton-line width-90" />
                    <span className="skeleton-line width-60" />
                    <span className="skeleton-line width-75" />
                  </div>
                  <div className="skeleton-card">
                    <span className="skeleton-label" />
                    <span className="skeleton-line width-80" />
                    <span className="skeleton-line width-55" />
                  </div>
                  <div className="skeleton-card skeleton-card-wide">
                    <span className="skeleton-label" />
                    <span className="skeleton-line width-85" />
                    <span className="skeleton-line width-65" />
                  </div>
                </div>
              </div>
            ) : null}

            {isSettled && result ? (
              <div className="result-grid" key={runId}>
                <article className="result-card" data-card="0">
                  <h3><span className="card-tag">01</span> Summary</h3>
                  <p className="summary-text">{result.summary}</p>
                </article>

                <article className="result-card" data-card="1">
                  <h3><span className="card-tag">02</span> Key points</h3>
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

                <article className="result-card" data-card="2">
                  <h3><span className="card-tag">03</span> Next steps</h3>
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

                <article className="result-card response-card" data-card="3">
                  <div className="response-header">
                    <h3><span className="card-tag">04</span> Copy-ready response</h3>
                    <button
                      type="button"
                      className={`button ghost copy-button${state === 'copied' ? ' is-copied' : ''}`}
                      onClick={handleCopy}
                      disabled={!result.response}
                    >
                      <span aria-hidden="true">{state === 'copied' ? '✓' : '⧉'}</span>
                      {state === 'copied' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="response-block">{result.response || 'No response generated.'}</pre>
                </article>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {state === 'copied' ? (
        <div className="copy-toast" role="status">
          <span className="toast-check" aria-hidden="true">✓</span>
          <span><strong>Copied to clipboard.</strong> Your reply is ready to paste.</span>
        </div>
      ) : null}
    </section>
  );
}
