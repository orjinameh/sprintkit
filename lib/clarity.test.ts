import { describe, expect, it } from 'vitest';
import { analyzeText } from './clarity';

describe('analyzeText', () => {
  it('handles empty input', () => {
    const r = analyzeText('   ');
    expect(r.keyPoints).toEqual([]);
    expect(r.actions).toEqual([]);
    expect(r.summary).toContain('Nothing to analyze');
  });

  it('extracts summary, key points and actions', () => {
    const r = analyzeText('The delivery arrived late and damaged. We need a replacement today. Please confirm the new time.');
    expect(r.summary).toBe('The delivery arrived late and damaged.');
    expect(r.keyPoints).toHaveLength(3);
    expect(r.actions.length).toBeGreaterThanOrEqual(1);
    expect(r.response).toContain('Next steps:');
  });

  it('truncates very long summaries', () => {
    const r = analyzeText(`${'word '.repeat(60)}. Short follow up needed.`);
    expect(r.summary.endsWith('…')).toBe(true);
    expect(r.summary.length).toBeLessThanOrEqual(180);
  });

  it('treats whitespace-only input as empty', () => {
    const r = analyzeText(' \t\n  \r\n\t ');
    expect(r.keyPoints).toEqual([]);
    expect(r.actions).toEqual([]);
    expect(r.summary).toContain('Nothing to analyze');
    expect(r.response).toBe('');
  });

  it('ignores punctuation-only input', () => {
    const r = analyzeText('!!!!!!  ???!!!  ------  ***');
    expect(r.keyPoints).toEqual([]);
    expect(r.actions).toEqual([]);
    expect(r.summary).toContain('Nothing to analyze');
    expect(r.response).toBe('');
  });

  it('collapses whitespace, caps key points, and keeps a response for long messy input', () => {
    const sentences = Array.from(
      { length: 12 },
      (_, i) => `Update ${i + 1}    needs   review before the deadline.`,
    );
    const r = analyzeText(`!!!!!!\n\n${sentences.join('  \n   ')}`);
    expect(r.summary).toBe('Update 1 needs review before the deadline.');
    expect(r.summary).not.toMatch(/\s{2,}/);
    expect(r.keyPoints).toHaveLength(4);
    expect(r.response.length).toBeGreaterThan(0);
    expect(r.response).not.toMatch(/[^\n] {2,}/);
  });
});
