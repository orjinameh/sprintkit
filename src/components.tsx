import { useState, type FormEvent, type ReactNode } from 'react';
import type { AssistantMessage, Item, ItemStatus, View } from './types';
import type { ClarityResult } from './lib/clarity';
import { relativeTime } from './lib/storage';

type IconProps = { size?: number };

const svg = (children: ReactNode, size = 18) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const IconDashboard = ({ size }: IconProps) => svg(<><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>, size);
export const IconItems = ({ size }: IconProps) => svg(<><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="3.5" cy="6" r="1" /><circle cx="3.5" cy="12" r="1" /><circle cx="3.5" cy="18" r="1" /></>, size);
export const IconSpark = ({ size }: IconProps) => svg(<><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" /><path d="M19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z" /></>, size);
export const IconPlus = ({ size }: IconProps) => svg(<path d="M12 5v14M5 12h14" />, size);
export const IconSearch = ({ size }: IconProps) => svg(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>, size);
export const IconSun = ({ size }: IconProps) => svg(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>, size);
export const IconMoon = ({ size }: IconProps) => svg(<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />, size);
export const IconTrash = ({ size }: IconProps) => svg(<><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></>, size);
export const IconClose = ({ size }: IconProps) => svg(<path d="M6 6l12 12M18 6L6 18" />, size);
export const IconArrow = ({ size }: IconProps) => svg(<path d="M5 12h14m-6-6 6 6-6 6" />, size);
export const IconClarity = ({ size }: IconProps) => svg(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h4M10 12h6M10 16h6" /></>, size);

const nav: { id: View; label: string; icon: (p: IconProps) => ReactNode }[] = [
  { id: 'dashboard', label: 'Overview', icon: IconDashboard },
  { id: 'items', label: 'Work items', icon: IconItems },
  { id: 'clarity', label: 'Clarity', icon: IconClarity },
  { id: 'assistant', label: 'Idea assistant', icon: IconSpark },
];

export function Sidebar({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">S</span><span>SprintKit</span></div>
      <nav aria-label="Main navigation">
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-item ${view === id ? 'active' : ''}`} onClick={() => onChange(id)}>
            <Icon size={18} /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-foot">
        <div className="tip-label">24-hour rule</div>
        <p>Ship the smallest thing that proves the idea. Polish after the demo exists.</p>
      </div>
    </aside>
  );
}

export function Topbar({ title, theme, onToggleTheme }: { title: string; theme: 'dark' | 'light'; onToggleTheme: () => void }) {
  return (
    <header className="topbar">
      <div>
        <div className="eyebrow">PROMPTWAVES · 2026</div>
        <h1>{title}</h1>
      </div>
      <button className="icon-button" onClick={onToggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? <IconSun size={19} /> : <IconMoon size={19} />}
      </button>
    </header>
  );
}

export function StatCard({ label, value, hint, tone = 'violet' }: { label: string; value: string | number; hint: string; tone?: 'violet' | 'teal' | 'amber' }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-hint">{hint}</div>
    </div>
  );
}

export function ItemsTable({ items, onSelect }: { items: Item[]; onSelect: (item: Item) => void }) {
  if (items.length === 0) return <EmptyState title="Nothing here yet" text="Add your first work item to start tracking the sprint." />;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr><th>Item</th><th>Status</th><th>Priority</th><th>Updated</th><th aria-label="Open" /></tr></thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} onClick={() => onSelect(item)}>
              <td><strong>{item.title}</strong><span className="row-sub">{item.notes.slice(0, 70) || 'No notes'}</span></td>
              <td><span className={`pill status-${item.status}`}>{item.status.replace('-', ' ')}</span></td>
              <td><span className={`dot priority-${item.priority}`} /> {item.priority}</td>
              <td className="muted">{relativeTime(item.updatedAt)}</td>
              <td><IconArrow size={16} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ItemDrawer({ item, onClose, onUpdate, onDelete }: { item: Item; onClose: () => void; onUpdate: (patch: Partial<Item>) => void; onDelete: () => void }) {
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div className="eyebrow">WORK ITEM</div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><IconClose size={18} /></button>
        </div>
        <h2>{item.title}</h2>
        <label className="field-label">Notes</label>
        <textarea value={item.notes} rows={8} onChange={(e) => onUpdate({ notes: e.target.value })} />
        <label className="field-label">Status</label>
        <div className="chip-row">
          {(['new', 'in-progress', 'done'] as ItemStatus[]).map((s) => (
            <button key={s} className={`chip ${item.status === s ? 'selected' : ''}`} onClick={() => onUpdate({ status: s })}>{s.replace('-', ' ')}</button>
          ))}
        </div>
        <label className="field-label">Priority</label>
        <div className="chip-row">
          {(['low', 'medium', 'high'] as const).map((p) => (
            <button key={p} className={`chip ${item.priority === p ? 'selected' : ''}`} onClick={() => onUpdate({ priority: p })}>{p}</button>
          ))}
        </div>
        <button className="danger-button" onClick={onDelete}><IconTrash size={16} /> Delete item</button>
      </aside>
    </div>
  );
}

export function NewItemModal({ onClose, onCreate }: { onClose: () => void; onCreate: (title: string, notes: string) => void }) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim()) onCreate(title.trim(), notes.trim());
  };
  return (
    <div className="overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="drawer-head"><h2>New work item</h2><button type="button" className="icon-button" onClick={onClose} aria-label="Close"><IconClose size={18} /></button></div>
        <label className="field-label">Title</label>
        <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs to happen?" required />
        <label className="field-label">Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder="Context, links, acceptance criteria…" />
        <button className="primary-button" type="submit"><IconPlus size={17} /> Add item</button>
      </form>
    </div>
  );
}

export function AIAssistant({ messages, loading, onSend }: { messages: AssistantMessage[]; loading: boolean; onSend: (text: string) => void }) {
  const [text, setText] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || loading) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <section className="assistant">
      <div className="assistant-intro">
        <div className="spark-badge"><IconSpark size={20} /></div>
        <h2>Idea assistant</h2>
        <p>Paste the challenge statement when it drops, then ask for a plan, a name, or a first screen.</p>
      </div>
      <div className="messages">
        {messages.length === 0 && <div className="message assistant">Ask me anything about your build. Try: “Give me 3 project ideas for this challenge.”</div>}
        {messages.map((m) => <div key={m.id} className={`message ${m.role}`}>{m.content}</div>)}
        {loading && <div className="message assistant typing">Thinking…</div>}
      </div>
      <form className="composer" onSubmit={submit}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask for a plan, a name, a first screen…" aria-label="Message" />
        <button className="primary-button" type="submit" disabled={loading || !text.trim()}><IconArrow size={17} /> Send</button>
      </form>
    </section>
  );
}

export function ClarityPanel({ result, onAnalyze, onCopy }: { result: ClarityResult | null; onAnalyze: (text: string) => void; onCopy: () => void }) {
  const [text, setText] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) onAnalyze(text.trim());
  };
  return (
    <section className="clarity-panel">
      <div className="clarity-intro">
        <div className="spark-badge"><IconClarity size={20} /></div>
        <h2>Turn noise into a next step</h2>
        <p>Paste a messy message, complaint, note or report. Get a summary, the key points and a copy-ready reply.</p>
      </div>
      <form className="clarity-form" onSubmit={submit}>
        <textarea
          value={text}
          rows={6}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste a message, meeting note, support ticket or field report…"
          aria-label="Text to analyze"
        />
        <div className="clarity-actions">
          <span className="muted">Runs locally — nothing leaves your browser.</span>
          <button className="primary-button" type="submit" disabled={!text.trim()}><IconClarity size={16} /> Analyze</button>
        </div>
      </form>
      {result && (
        <div className="clarity-result">
          <div className="result-head">
            <h3>Clear output</h3>
            <span className="pill status-done">{result.source === 'model' ? 'AI' : 'local'}</span>
          </div>
          <div className="result-block">
            <div className="eyebrow">SUMMARY</div>
            <p>{result.summary}</p>
          </div>
          {result.keyPoints.length > 0 && (
            <div className="result-block">
              <div className="eyebrow">KEY POINTS</div>
              <ul>{result.keyPoints.map((p, i) => <li key={i}>{p}</li>)}</ul>
            </div>
          )}
          {result.actions.length > 0 && (
            <div className="result-block">
              <div className="eyebrow">NEXT STEPS</div>
              <ul>{result.actions.map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          )}
          {result.response && (
            <div className="result-block">
              <div className="eyebrow">COPY-READY RESPONSE</div>
              <pre className="response-box">{result.response}</pre>
              <button className="ghost-button" onClick={onCopy}>Copy response</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return <div className="empty-state"><div className="empty-glyph">✦</div><h3>{title}</h3><p>{text}</p></div>;
}
