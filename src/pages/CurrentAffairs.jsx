import { useState } from 'react';
import { currentAffairs } from '../data/mockData';
import { Search, Bookmark, BookmarkCheck, Volume2, Sparkles } from 'lucide-react';
import './Pages.css';

export default function CurrentAffairs() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [bookmarks, setBookmarks] = useState(new Set());
  const categories = ['All', 'Banking', 'Economy', 'Government Schemes', 'Sports', 'Science & Tech'];

  const filtered = currentAffairs.filter(a =>
    (category === 'All' || a.category === category) &&
    (a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleBookmark = (id) => {
    const n = new Set(bookmarks);
    n.has(id) ? n.delete(id) : n.add(id);
    setBookmarks(n);
  };

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📰 Current Affairs</h1>
        <p>Stay updated with the latest news for your exams</p>
      </div>
      <div className="ca-controls">
        <div className="input-wrapper" style={{ maxWidth: '400px' }}>
          <Search size={18} />
          <input type="text" className="input-field" placeholder="Search news..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="filter-chips">
          {categories.map(c => (
            <button key={c} className={`chip ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="ca-list">
        {filtered.map((item, i) => (
          <div key={item.id} className="ca-item card animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="ca-top">
              <div className="ca-meta">
                <span className={`badge ${item.important ? 'badge-red' : 'badge-primary'}`}>{item.category}</span>
                <span className="ca-date">{item.date}</span>
                {item.important && <span className="badge badge-orange">⭐ Important</span>}
              </div>
              <div className="ca-actions">
                <button className="btn btn-icon btn-ghost" onClick={() => toggleBookmark(item.id)}>
                  {bookmarks.has(item.id) ? <BookmarkCheck size={18} className="green" /> : <Bookmark size={18} />}
                </button>
                <button className="btn btn-icon btn-ghost"><Volume2 size={18} /></button>
              </div>
            </div>
            <h3>{item.title}</h3>
            <p className="ca-summary">{item.summary}</p>
            <div className="ca-bottom">
              <button className="btn btn-sm btn-ghost"><Sparkles size={14} /> AI Summary</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
