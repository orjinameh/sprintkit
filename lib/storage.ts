import type { Item, ItemStatus } from './types';

export const STORAGE_KEY = 'sprintkit.items.v1';

const STATUSES: readonly ItemStatus[] = ['new', 'in-progress', 'done'];
const PRIORITIES: readonly Item['priority'][] = ['low', 'medium', 'high'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?$/;

const memory = new Map<string, string>();

function getStore(): Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> {
  if (typeof localStorage !== 'undefined') return localStorage;
  return {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => void memory.set(key, value),
    removeItem: (key) => void memory.delete(key),
  };
}

export function loadItems(): Item[] {
  const raw = getStore().getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Item[]) : [];
  } catch {
    return [];
  }
}

export function saveItems(items: Item[]): void {
  getStore().setItem(STORAGE_KEY, JSON.stringify(items));
}

type ItemRecord = Omit<Item, 'notes'> & { notes?: unknown };

function isIsoDate(value: unknown): value is string {
  return typeof value === 'string' && ISO_DATE.test(value) && !Number.isNaN(Date.parse(value));
}

function isItemRecord(value: unknown): value is ItemRecord {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    STATUSES.some((status) => status === candidate.status) &&
    PRIORITIES.some((priority) => priority === candidate.priority) &&
    isIsoDate(candidate.createdAt) &&
    isIsoDate(candidate.updatedAt)
  );
}

function normalizeItem(record: ItemRecord): Item {
  return {
    id: record.id,
    title: record.title,
    notes: typeof record.notes === 'string' ? record.notes : '',
    status: record.status,
    priority: record.priority,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}

export function exportItems(items: Item[]): string {
  return JSON.stringify(items, null, 2);
}

export function importItems(json: string): Item[] {
  try {
    const parsed: unknown = JSON.parse(json);
    if (!Array.isArray(parsed) || !parsed.every(isItemRecord)) return [];
    return parsed.map(normalizeItem);
  } catch {
    return [];
  }
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
