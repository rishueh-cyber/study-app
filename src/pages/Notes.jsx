import { useState } from 'react';
import { Plus, Search, Tag, Trash2, Edit, StickyNote, FileText, Mic } from 'lucide-react';
import './Pages.css';

const initialNotes = [
  { id: 1, title: 'Percentage Shortcuts', content: 'Key shortcuts for percentage calculations:\n- x% of y = y% of x\n- 10% = ÷10\n- 5% = half of 10%', tags: ['Quant', 'Shortcuts'], date: '2025-05-10', type: 'text' },
  { id: 2, title: 'Banking Awareness Notes', content: 'RBI Functions:\n- Monetary Policy\n- Banking Regulation\n- Currency Management\n- Foreign Exchange Management', tags: ['Banking', 'GA'], date: '2025-05-09', type: 'text' },
  { id: 3, title: 'English Grammar Rules', content: 'Subject-Verb Agreement:\n- Singular subject → singular verb\n- Neither...nor → verb matches nearest subject', tags: ['English', 'Grammar'], date: '2025-05-08', type: 'text' },
];

export default function Notes() {
  const [notes, setNotes] = useState(initialNotes);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', tags: '' });

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = () => {
    if (!newNote.title.trim()) return;
    setNotes([{ id: Date.now(), ...newNote, tags: newNote.tags.split(',').map(t => t.trim()).filter(Boolean), date: new Date().toISOString().slice(0, 10), type: 'text' }, ...notes]);
    setNewNote({ title: '', content: '', tags: '' });
    setShowAdd(false);
  };

  const handleDelete = (id) => setNotes(notes.filter(n => n.id !== id));

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📝 Notes Vault</h1>
        <p>Create, organize, and access your study notes</p>
      </div>

      <div className="notes-toolbar">
        <div className="input-wrapper" style={{ maxWidth: '400px' }}>
          <Search size={18} />
          <input type="text" className="input-field" placeholder="Search notes..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(true)}><Plus size={18} /> New Note</button>
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>Create Note</h2>
            <div className="input-group"><label>Title</label><input className="input-field" value={newNote.title} onChange={e => setNewNote({ ...newNote, title: e.target.value })} placeholder="Note title" /></div>
            <div className="input-group" style={{ marginTop: 'var(--space-4)' }}><label>Content</label><textarea className="input-field" rows={6} value={newNote.content} onChange={e => setNewNote({ ...newNote, content: e.target.value })} placeholder="Write your notes..." /></div>
            <div className="input-group" style={{ marginTop: 'var(--space-4)' }}><label>Tags (comma separated)</label><input className="input-field" value={newNote.tags} onChange={e => setNewNote({ ...newNote, tags: e.target.value })} placeholder="Quant, Shortcuts" /></div>
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              <button className="btn btn-primary" onClick={handleAdd}>Save Note</button>
              <button className="btn btn-secondary" onClick={() => setShowAdd(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="notes-grid">
        {filtered.map((note, i) => (
          <div key={note.id} className="note-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="note-header">
              <StickyNote size={16} className="blue" />
              <span className="note-date">{note.date}</span>
              <button className="btn btn-icon btn-ghost btn-sm" onClick={() => handleDelete(note.id)}><Trash2 size={14} /></button>
            </div>
            <h3>{note.title}</h3>
            <pre className="note-content">{note.content}</pre>
            <div className="note-tags">
              {note.tags.map((tag, j) => <span key={j} className="chip">{tag}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
