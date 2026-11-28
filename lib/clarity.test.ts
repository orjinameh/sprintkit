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
});
