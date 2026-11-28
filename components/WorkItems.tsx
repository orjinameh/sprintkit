'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createId, exportItems, importItems, loadItems, relativeTime, saveItems } from '@/lib/storage';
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

type StatusMessage = { text: string; error: boolean };

export default function WorkItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Item['priority']>('medium');
  const [loaded, setLoaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState<StatusMessage | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = loadItems();
    setItems(stored.length > 0 ? stored : SEEDED_ITEMS);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveItems(items);
  }, [items, loaded]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

  function exportCurrentItems() {
    const blob = new Blob([exportItems(items)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'sprintkit-items.json';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setStatusMessage({ text: `Exported ${items.length} item${items.length === 1 ? '' : 's'}.`, error: false });
  }

  function importFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const json = typeof reader.result === 'string' ? reader.result : '';
      let raw: unknown = null;
      try {
        raw = JSON.parse(json);
      } catch {
        raw = null;
      }
      if (!Array.isArray(raw)) {
        setStatusMessage({ text: 'Import failed: file is not a JSON item list.', error: true });
        return;
      }
      const imported = importItems(json);
      if (imported.length !== raw.length) {
        setStatusMessage({ text: 'Import failed: one or more items have invalid fields.', error: true });
        return;
      }
      setItems(imported);
      setStatusMessage({
        text: `Imported ${imported.length} item${imported.length === 1 ? '' : 's'}.`,
        error: false,
      });
    };
    reader.onerror = () => {
      setStatusMessage({ text: 'Import failed: could not read the file.', error: true });
    };
    reader.readAsText(file);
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
            ref={searchRef}
            className="input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, notes, status, or priority (Ctrl/Cmd+K)"
            aria-label="Search work items"
          />
        </label>
        <p className="muted count">{filtered.length} item{filtered.length === 1 ? '' : 's'}</p>
        <div className="toolbar-actions">
          <button type="button" className="button ghost" onClick={exportCurrentItems}>
            Export
          </button>
          <button type="button" className="button ghost" onClick={() => fileRef.current?.click()}>
            Import
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={importFile}
            aria-label="Import items from JSON file"
          />
        </div>
      </div>
      {statusMessage ? (
        <p className={`import-status ${statusMessage.error ? 'error' : 'success'}`} role="status" aria-live="polite">
          {statusMessage.text}
        </p>
      ) : null}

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
