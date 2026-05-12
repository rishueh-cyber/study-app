import { useApp } from '../store/AppContext';
import { User, Mail, Target, Clock, Calendar, Edit, LogOut, Moon, Sun, Bell, Shield, Globe } from 'lucide-react';
import './Pages.css';

export default function Profile() {
  const { user, theme, toggleTheme, logout, streak, xp, level } = useApp();

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>👤 Profile</h1>
      </div>

      <div className="profile-hero card">
        <div className="profile-avatar-large">
          <User size={48} />
        </div>
        <div className="profile-info">
          <h2>{user?.name || 'Aspirant'}</h2>
          <p className="profile-email">{user?.email || 'student@rishantprep.ai'}</p>
          <div className="profile-badges">
            <span className="badge badge-primary">Level {level}</span>
            <span className="badge badge-green">{streak} Day Streak</span>
            <span className="badge badge-purple">{xp.toLocaleString()} XP</span>
          </div>
        </div>
        <button className="btn btn-secondary btn-sm"><Edit size={14} /> Edit Profile</button>
      </div>

      <div className="grid grid-2" style={{ marginTop: 'var(--space-6)' }}>
        <div className="card">
          <h3>📋 Profile Details</h3>
          <div className="profile-details">
            <div className="pd-item"><Mail size={16} /><div><label>Email</label><span>{user?.email || 'student@rishantprep.ai'}</span></div></div>
            <div className="pd-item"><Target size={16} /><div><label>Target Exam</label><span>{user?.targetExam || 'SSC CGL'}</span></div></div>
            <div className="pd-item"><Clock size={16} /><div><label>Daily Goal</label><span>4 hours</span></div></div>
            <div className="pd-item"><Calendar size={16} /><div><label>Joined</label><span>{user?.joinDate ? new Date(user.joinDate).toLocaleDateString() : 'Today'}</span></div></div>
          </div>
        </div>

        <div className="card">
          <h3>⚙️ Settings</h3>
          <div className="settings-list">
            <div className="setting-item" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
              <div className={`toggle ${theme === 'dark' ? 'active' : ''}`}><div className="toggle-thumb"></div></div>
            </div>
            <div className="setting-item">
              <Bell size={16} /><span>Notifications</span>
              <div className="toggle active"><div className="toggle-thumb"></div></div>
            </div>
            <div className="setting-item">
              <Globe size={16} /><span>Language: English</span>
            </div>
            <div className="setting-item">
              <Shield size={16} /><span>Privacy Settings</span>
            </div>
            <div className="setting-item logout" onClick={logout}>
              <LogOut size={16} /><span>Logout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
