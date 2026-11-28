import { useEffect, useMemo, useState } from 'react';
import {
  AIAssistant, ClarityPanel, IconPlus, IconSearch, ItemDrawer, ItemsTable, NewItemModal,
  Sidebar, StatCard, Topbar,
} from './components';
import { generateSuggestion } from './lib/ai';
import { analyzeText, type ClarityResult } from './lib/clarity';
import { createId, loadItems, saveItems } from './lib/storage';
import type { AssistantMessage, Item, View } from './types';

const initialItems: Item[] = [
  { id: 'seed-1', title: 'Watch for the challenge reveal', notes: 'Problem statement drops at the start of the 24-hour sprint.', status: 'in-progress', priority: 'high', createdAt: '2026-11-28T12:00:00.000Z', updatedAt: '2026-11-28T12:00:00.000Z' },
  { id: 'seed-2', title: 'Pick one user + one painful moment', notes: 'Narrow scope before writing code.', status: 'new', priority: 'high', createdAt: '2026-11-28T12:01:00.000Z', updatedAt: '2026-11-28T12:01:00.000Z' },
  { id: 'seed-3', title: 'Record a 60-second demo', notes: 'Show the happy path first, then one edge case.', status: 'new', priority: 'medium', createdAt: '2026-11-28T12:02:00.000Z', updatedAt: '2026-11-28T12:02:00.000Z' },
];

export default function App() {
  const [items, setItems] = useState<Item[]>(() => {
    const stored = loadItems();
    return stored.length > 0 ? stored : initialItems;
  });
  const [view, setView] = useState<View>('dashboard');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [thinking, setThinking] = useState(false);
  const [clarity, setClarity] = useState<ClarityResult | null>(null);

  useEffect(() => saveItems(items), [items]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.title} ${i.notes}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const selected = items.find((i) => i.id === selectedId) ?? null;
  const done = items.filter((i) => i.status === 'done').length;

  const addItem = (title: string, notes: string) => {
    const now = new Date().toISOString();
    setItems((prev) => [{ id: createId(), title, notes, status: 'new', priority: 'medium', createdAt: now, updatedAt: now }, ...prev]);
    setShowNew(false);
  };

  const updateSelected = (patch: Partial<Item>) => {
    if (!selectedId) return;
    setItems((prev) => prev.map((i) => i.id === selectedId ? { ...i, ...patch, updatedAt: new Date().toISOString() } : i));
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setItems((prev) => prev.filter((i) => i.id !== selectedId));
    setSelectedId(null);
  };

  const sendMessage = async (text: string) => {
    setMessages((prev) => [...prev, { id: createId(), role: 'user', content: text }]);
    setThinking(true);
    const answer = await generateSuggestion(text);
    setMessages((prev) => [...prev, { id: createId(), role: 'assistant', content: answer }]);
    setThinking(false);
  };

  const title = view === 'dashboard' ? 'Sprint overview' : view === 'items' ? 'Work items' : view === 'clarity' ? 'Clarity' : 'Idea assistant';

  return (
    <div className="app-shell">
      <Sidebar view={view} onChange={setView} />
      <main className="main">
        <Topbar title={title} theme={theme} onToggleTheme={() => setTheme((t) => t === 'dark' ? 'light' : 'dark')} />

        {view === 'dashboard' && (
          <>
            <section className="hero">
              <div className="eyebrow">READY FOR THE 24-HOUR SPRINT</div>
              <h2>Build small. Demo fast. Win the room.</h2>
              <p>The challenge stays secret until it drops. This workspace keeps the boring parts solved so you can spend the clock on the idea.</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => setView('assistant')}> brainstorm with the assistant <IconPlus size={16} /></button>
                <button className="ghost-button" onClick={() => setView('items')}>Open work items</button>
              </div>
            </section>

            <section className="stats">
              <StatCard label="Total items" value={items.length} hint="Across the sprint" tone="violet" />
              <StatCard label="Completed" value={done} hint="Ready to demo" tone="teal" />
              <StatCard label="High priority" value={items.filter((i) => i.priority === 'high').length} hint="Do these first" tone="amber" />
            </section>

            <section className="panel">
              <div className="panel-head">
                <h3>Recent work items</h3>
                <button className="ghost-button" onClick={() => setView('items')}>View all →</button>
              </div>
              <ItemsTable items={items.slice(0, 4)} onSelect={(i) => setSelectedId(i.id)} />
            </section>
          </>
        )}

        {view === 'items' && (
          <section className="panel full-panel">
            <div className="panel-head">
              <div className="search-box"><IconSearch size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search items…" aria-label="Search items" /></div>
              <button className="primary-button" onClick={() => setShowNew(true)}><IconPlus size={17} /> New item</button>
            </div>
            <ItemsTable items={filtered} onSelect={(i) => setSelectedId(i.id)} />
          </section>
        )}

        {view === 'clarity' && (
          <ClarityPanel
            result={clarity}
            onAnalyze={(text) => setClarity(analyzeText(text))}
            onCopy={() => clarity && void navigator.clipboard?.writeText(clarity.response)}
          />
        )}

        {view === 'assistant' && <AIAssistant messages={messages} loading={thinking} onSend={sendMessage} />}
      </main>

      {selected && <ItemDrawer item={selected} onClose={() => setSelectedId(null)} onUpdate={updateSelected} onDelete={deleteSelected} />}
      {showNew && <NewItemModal onClose={() => setShowNew(false)} onCreate={addItem} />}
    </div>
  );
}
