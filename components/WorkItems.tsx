'use client';

import { useEffect, useMemo, useState } from 'react';
import { createId, loadItems, relativeTime, saveItems } from '@/lib/storage';
import type { Item, ItemStatus } from '@/lib/types';

const SEEDED_ITEMS: Item[] = [
  {
    id: 'seed-1',
    title: 'Review sponsor brief',
    notes: 'Pull the key constraints and demo requirements into one place.',
    status: 'new',
    priority: 'high',
    createdAt: '2026-11-28T09:00:00.000Z',
    updatedAt: '2026-11-28T09:00:00.000Z',
  },
  {
    id: 'seed-2',
    title: 'Polish demo flow',
    notes: 'Make sure the clarity path works end-to-end before recording.',
    status: 'in-progress',
    priority: 'medium',
    createdAt: '2026-11-28T10:00:00.000Z',
    updatedAt: '2026-11-28T11:00:00.000Z',
  },
  {
    id: 'seed-3',
    title: 'Ship submission checklist',
    notes: 'Confirm repo, deploy, and video links are ready.',
    status: 'done',
    priority: 'low',
    createdAt: '2026-11-27T16:00:00.000Z',
    updatedAt: '2026-11-28T08:00:00.000Z',
  },
];

const STATUS_OPTIONS: ItemStatus[] = ['new', 'in-progress', 'done'];
const PRIORITY_OPTIONS: Item['priority'][] = ['low', 'medium', 'high'];

function makeItem(title: string, notes: string, priority: Item['priority']): Item {
  const now = new Date().toISOString();
  return {
    id: createId(),
    title,
    notes,
    status: 'new',
    priority,
    createdAt: now,
    updatedAt: now,
  };
}

export default function WorkItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Item['priority']>('medium');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = loadItems();
    setItems(stored.length > 0 ? stored : SEEDED_ITEMS);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveItems(items);
  }, [items, loaded]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      return (
        item.title.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q) ||
        item.priority.toLowerCase().includes(q)
      );
    });
  }, [items, query]);

  function addItem(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) return;
    setItems((prev) => [makeItem(nextTitle, notes.trim(), priority), ...prev]);
    setTitle('');
    setNotes('');
    setPriority('medium');
  }

  function updateItem(id: string, patch: Partial<Pick<Item, 'status' | 'priority'>>) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...patch, updatedAt: new Date().toISOString() } : item,
      ),
    );
  }

  function deleteItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <section className="panel work-items" aria-labelledby="work-items-title">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Secondary</p>
          <h2 id="work-items-title">Work-item tracker</h2>
          <p className="panel-copy">Keep sprint tasks visible, searchable, and easy to update.</p>
        </div>
      </div>

      <form className="item-form" onSubmit={addItem}>
        <label className="field">
          <span className="field-label">Title</span>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a work item"
            aria-label="New item title"
          />
        </label>
        <label className="field">
          <span className="field-label">Notes</span>
          <input
            className="input"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional notes"
            aria-label="New item notes"
          />
        </label>
        <label className="field">
          <span className="field-label">Priority</span>
          <select
            className="input"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Item['priority'])}
            aria-label="New item priority"
          >
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="button primary add-button">
          Add item
        </button>
      </form>

      <div className="toolbar">
        <label className="field search-field">
          <span className="field-label">Search</span>
          <input
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, notes, status, or priority"
            aria-label="Search work items"
          />
        </label>
        <p className="muted count">{filtered.length} item{filtered.length === 1 ? '' : 's'}</p>
      </div>

      <div className="table-wrap">
        <table className="items-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="empty-row">
                  No work items match this search.
                </td>
              </tr>
            ) : (
              filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="item-title">{item.title}</div>
                    {item.notes ? <div className="item-notes">{item.notes}</div> : null}
                  </td>
                  <td>
                    <div className="chip-row">
                      <span className={`chip status-${item.status}`}>{item.status}</span>
                    </div>
                    <select
                      className="input compact"
                      value={item.status}
                      onChange={(e) => updateItem(item.id, { status: e.target.value as ItemStatus })}
                      aria-label={`Status for ${item.title}`}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div className="chip-row">
                      <span className={`chip priority-${item.priority}`}>{item.priority}</span>
                    </div>
                    <select
                      className="input compact"
                      value={item.priority}
                      onChange={(e) => updateItem(item.id, { priority: e.target.value as Item['priority'] })}
                      aria-label={`Priority for ${item.title}`}
                    >
                      {PRIORITY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="muted">{relativeTime(item.updatedAt)}</td>
                  <td>
                    <button type="button" className="button danger" onClick={() => deleteItem(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
