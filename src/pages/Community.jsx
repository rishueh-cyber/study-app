import { useState } from 'react';
import { MessageCircle, ThumbsUp, Share2, Users, Plus, Search, TrendingUp } from 'lucide-react';
import './Pages.css';

const posts = [
  { id: 1, author: 'Priya Sharma', avatar: '👩‍🎓', time: '2h ago', content: 'Just scored 92% in SSC CGL Mock Test 5! The key was focusing on time management. Happy to share my strategy!', likes: 45, comments: 12, topic: 'Strategy' },
  { id: 2, author: 'Rahul Kumar', avatar: '👨‍🎓', time: '4h ago', content: 'Can someone explain the concept of Coded Inequalities? I keep making mistakes in this topic.', likes: 23, comments: 8, topic: 'Doubt' },
  { id: 3, author: 'Sneha Gupta', avatar: '👩‍🔬', time: '6h ago', content: 'Sharing my handwritten notes for Percentage, Profit & Loss, and SI/CI. All formulas in one place! 📝', likes: 89, comments: 32, topic: 'Notes' },
  { id: 4, author: 'Amit Joshi', avatar: '👨‍🏫', time: '1d ago', content: 'RBI just changed repo rate — expect questions on this in upcoming exams. Here\'s a quick summary of the key points...', likes: 156, comments: 45, topic: 'Current Affairs' },
];

const groups = [
  { id: 1, name: 'SSC CGL 2025 Aspirants', members: 12500, icon: '🎯' },
  { id: 2, name: 'Banking Exam Warriors', members: 8900, icon: '🏦' },
  { id: 3, name: 'Quant Problem Solvers', members: 5600, icon: '📐' },
  { id: 4, name: 'English Grammar Club', members: 3200, icon: '📝' },
];

export default function Community() {
  const [tab, setTab] = useState('feed');

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>👥 Community</h1>
        <p>Connect with fellow aspirants, share strategies, and grow together</p>
      </div>

      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        <button className={`tab ${tab === 'feed' ? 'active' : ''}`} onClick={() => setTab('feed')}>📢 Feed</button>
        <button className={`tab ${tab === 'groups' ? 'active' : ''}`} onClick={() => setTab('groups')}>👥 Study Groups</button>
        <button className={`tab ${tab === 'trending' ? 'active' : ''}`} onClick={() => setTab('trending')}>🔥 Trending</button>
      </div>

      {tab === 'feed' && (
        <div className="community-feed">
          <div className="post-composer card">
            <input className="input-field" placeholder="Share something with the community..." />
            <button className="btn btn-primary btn-sm"><Plus size={14} /> Post</button>
          </div>
          {posts.map((post, i) => (
            <div key={post.id} className="post-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="post-header">
                <span className="post-avatar">{post.avatar}</span>
                <div className="post-author-info">
                  <span className="post-author">{post.author}</span>
                  <span className="post-time">{post.time}</span>
                </div>
                <span className="badge badge-primary">{post.topic}</span>
              </div>
              <p className="post-content">{post.content}</p>
              <div className="post-actions">
                <button className="btn btn-ghost btn-sm"><ThumbsUp size={14} /> {post.likes}</button>
                <button className="btn btn-ghost btn-sm"><MessageCircle size={14} /> {post.comments}</button>
                <button className="btn btn-ghost btn-sm"><Share2 size={14} /> Share</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'groups' && (
        <div className="grid grid-2">
          {groups.map((group, i) => (
            <div key={group.id} className="group-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="group-icon">{group.icon}</span>
              <h3>{group.name}</h3>
              <span className="group-members"><Users size={14} /> {group.members.toLocaleString()} members</span>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-4)' }}>Join Group</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'trending' && (
        <div className="trending-list">
          {['#SSCStrategy', '#BankingExam2025', '#MockTestTips', '#QuantShortcuts', '#CurrentAffairsDaily'].map((tag, i) => (
            <div key={tag} className="trending-item card animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
              <TrendingUp size={16} className="blue" />
              <span className="trending-tag">{tag}</span>
              <span className="trending-count">{Math.floor(Math.random() * 500 + 100)} posts</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
