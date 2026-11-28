import { describe, expect, it } from 'vitest';
import { PRE_REVEAL_MARKER, escapeTable, isBoilerplate, unique } from './challenge-utils.mjs';

describe('challenge resolver helpers', () => {
  it('classifies only pre-reveal boilerplate as boilerplate', () => {
    expect(isBoilerplate(`Welcome. ${PRE_REVEAL_MARKER}`)).toBe(true);
    expect(isBoilerplate('The challenge is to build a rate limiter.')).toBe(false);
    expect(isBoilerplate(undefined)).toBe(false);
  });

  it('deduplicates candidates after whitespace normalization and truncation', () => {
    const candidates = [
      { source: 'a', text: 'hello   world' },
      { source: 'b', text: 'hello world' },
      { source: 'c', text: 'different' },
    ];
    expect(unique(candidates).map((candidate) => candidate.source)).toEqual(['a', 'c']);
  });

  it('escapes markdown table cells and caps length', () => {
    expect(escapeTable('a|b\nc')).toBe('a\\|b c');
    expect(escapeTable('x'.repeat(5000))).toHaveLength(4000);
  });
});
