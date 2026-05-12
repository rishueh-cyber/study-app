import { useApp } from '../store/AppContext';
import { leaderboard, badges } from '../data/mockData';
import { Trophy, Flame, Zap, Medal, Star, Target } from 'lucide-react';
import './Pages.css';

export default function Gamification() {
  const { xp, streak, level } = useApp();

  const dailyChallenges = [
    { id: 1, task: 'Solve 50 MCQs', reward: 100, progress: 35, total: 50, icon: '🎯' },
    { id: 2, task: 'Study for 3 hours', reward: 75, progress: 2.5, total: 3, icon: '⏰' },
    { id: 3, task: 'Complete a mock test', reward: 200, progress: 0, total: 1, icon: '📝' },
    { id: 4, task: 'Revise 5 topics', reward: 50, progress: 3, total: 5, icon: '🔄' },
  ];

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>🏆 Gamification</h1>
        <p>Earn XP, maintain streaks, and climb the leaderboard</p>
      </div>

      <div className="gami-hero card">
        <div className="gami-level">
          <div className="level-circle">
            <span className="level-num">{level}</span>
          </div>
          <div>
            <h2>Level {level} — Scholar</h2>
            <p>{xp.toLocaleString()} XP • {550} XP to Level {level + 1}</p>
            <div className="progress-bar" style={{ width: '200px', marginTop: 'var(--space-2)' }}>
              <div className="progress-fill purple-fill" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
        <div className="gami-hero-stats">
          <div className="ghs"><Flame size={20} className="orange" /><span>{streak} Day Streak</span></div>
          <div className="ghs"><Trophy size={20} className="blue" /><span>Rank #42</span></div>
        </div>
      </div>

      <h2 style={{ margin: 'var(--space-8) 0 var(--space-4)' }}>🎯 Daily Challenges</h2>
      <div className="grid grid-2">
        {dailyChallenges.map((ch, i) => (
          <div key={ch.id} className="challenge-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="ch-header">
              <span className="ch-icon">{ch.icon}</span>
              <span className="badge badge-purple">+{ch.reward} XP</span>
            </div>
            <h4>{ch.task}</h4>
            <div className="progress-bar" style={{ margin: 'var(--space-3) 0' }}>
              <div className="progress-fill" style={{ width: `${(ch.progress / ch.total) * 100}%` }}></div>
            </div>
            <span className="ch-progress">{ch.progress}/{ch.total}</span>
          </div>
        ))}
      </div>

      <div className="gami-grid">
        <div className="card">
          <h3><Medal size={18} /> Badges</h3>
          <div className="badges-grid">
            {badges.map((b) => (
              <div key={b.id} className={`badge-item ${b.earned ? 'earned' : 'locked'}`}>
                <span className="badge-icon-lg">{b.icon}</span>
                <span className="badge-name">{b.name}</span>
                <span className="badge-desc">{b.description}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3><Trophy size={18} /> Leaderboard</h3>
          <div className="lb-list">
            {leaderboard.map((u) => (
              <div key={u.rank} className={`lb-item ${u.rank <= 3 ? 'top' : ''}`}>
                <span className={`lb-rank ${u.rank === 1 ? 'gold' : u.rank === 2 ? 'silver' : u.rank === 3 ? 'bronze' : ''}`}>{u.rank}</span>
                <span className="lb-avatar">{u.avatar}</span>
                <div className="lb-info">
                  <span className="lb-name">{u.name}</span>
                  <span className="lb-xp">{u.xp.toLocaleString()} XP • {u.streak} streak</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
