import { describe, expect, it, beforeEach } from 'vitest';
import {
  createId,
  exportItems,
  importItems,
  loadItems,
  relativeTime,
  saveItems,
  STORAGE_KEY,
} from './storage';
import type { Item } from './types';

const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  },
});

const sample: Item = {
  id: 'a',
  title: 'Test item',
  notes: 'notes',
  status: 'new',
  priority: 'medium',
  createdAt: '2026-11-28T12:00:00.000Z',
  updatedAt: '2026-11-28T12:00:00.000Z',
};

describe('storage', () => {
  beforeEach(() => store.clear());

  it('returns an empty list when nothing is stored', () => {
    expect(loadItems()).toEqual([]);
  });

  it('round-trips items', () => {
    saveItems([sample]);
    expect(loadItems()).toEqual([sample]);
    expect(store.has(STORAGE_KEY)).toBe(true);
  });

  it('ignores corrupt data', () => {
    store.set(STORAGE_KEY, '{bad json');
    expect(loadItems()).toEqual([]);
  });

  it('creates unique ids', () => {
    expect(createId()).not.toBe(createId());
  });

  it('formats recent timestamps', () => {
    expect(relativeTime(new Date().toISOString())).toBe('just now');
  });
});

describe('export/import', () => {
  it('round-trips items as pretty-printed JSON', () => {
    const json = exportItems([sample]);
    expect(json).toBe(JSON.stringify([sample], null, 2));
    expect(importItems(json)).toEqual([sample]);
  });

  it('returns an empty list for malformed JSON', () => {
    expect(importItems('{bad json')).toEqual([]);
  });

  it('rejects items with invalid fields', () => {
    const invalidItems = [
      { ...sample, id: 42 },
      { ...sample, title: 7 },
      { ...sample, status: 'archived' },
      { ...sample, priority: 'urgent' },
      { ...sample, createdAt: 'yesterday' },
      { ...sample, updatedAt: 123 },
      null,
      'not an item',
    ];
    for (const invalid of invalidItems) {
      expect(importItems(JSON.stringify([invalid]))).toEqual([]);
    }
  });

  it('handles empty arrays', () => {
    expect(exportItems([])).toBe('[]');
    expect(importItems('[]')).toEqual([]);
  });

  it('rejects JSON that is not an array of items', () => {
    expect(importItems(JSON.stringify({ items: [sample] }))).toEqual([]);
  });
});
