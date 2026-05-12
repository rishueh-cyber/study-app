import { useApp } from '../store/AppContext';
import { Link } from 'react-router-dom';
import { subjects, currentAffairs, mockTests, weeklyProgress, studyPlan } from '../data/mockData';
import {
  Flame, Zap, Target, Clock, TrendingUp, BookOpen, Brain, Calendar, ArrowRight, Star, CheckCircle, Play,
  BarChart3, Trophy
} from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { user, streak, xp, level } = useApp();
  const todayHours = 3.5;
  const goalHours = 4;
  const goalPercent = Math.round((todayHours / goalHours) * 100);

  return (
    <div className="dashboard animate-fadeIn">
      {/* Welcome Header */}
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome back, {user?.name || 'Aspirant'}! 👋</h1>
          <p>Let's make today count. You're preparing for <strong>{user?.targetExam || 'SSC CGL'}</strong></p>
        </div>
        <div className="welcome-stats">
          <div className="welcome-stat fire">
            <Flame size={20} />
            <div>
              <span className="stat-value">{streak}</span>
              <span className="stat-label">Day Streak</span>
            </div>
          </div>
          <div className="welcome-stat purple">
            <Zap size={20} />
            <div>
              <span className="stat-value">{xp.toLocaleString()}</span>
              <span className="stat-label">XP Points</span>
            </div>
          </div>
          <div className="welcome-stat blue">
            <Trophy size={20} />
            <div>
              <span className="stat-value">Level {level}</span>
              <span className="stat-label">Rank</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="quick-stats">
        <div className="quick-stat-card">
          <div className="qs-icon blue"><Target size={20} /></div>
          <div className="qs-info">
            <span className="qs-value">{goalPercent}%</span>
            <span className="qs-label">Daily Goal</span>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${goalPercent}%` }}></div></div>
        </div>
        <div className="quick-stat-card">
          <div className="qs-icon green"><Clock size={20} /></div>
          <div className="qs-info">
            <span className="qs-value">{todayHours}h</span>
            <span className="qs-label">Today's Study</span>
          </div>
          <div className="progress-bar"><div className="progress-fill green-fill" style={{ width: `${(todayHours/goalHours)*100}%` }}></div></div>
        </div>
        <div className="quick-stat-card">
          <div className="qs-icon orange"><TrendingUp size={20} /></div>
          <div className="qs-info">
            <span className="qs-value">82%</span>
            <span className="qs-label">Avg Accuracy</span>
          </div>
          <div className="progress-bar"><div className="progress-fill orange-fill" style={{ width: '82%' }}></div></div>
        </div>
        <div className="quick-stat-card">
          <div className="qs-icon purple"><BarChart3 size={20} /></div>
          <div className="qs-info">
            <span className="qs-value">156</span>
            <span className="qs-label">Questions Today</span>
          </div>
          <div className="progress-bar"><div className="progress-fill purple-fill" style={{ width: '65%' }}></div></div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Today's Schedule */}
        <div className="card schedule-card">
          <div className="card-header">
            <h3><Calendar size={18} /> Today's Schedule</h3>
            <Link to="/study-planner" className="card-link">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="schedule-list">
            {studyPlan.slice(0, 5).map((item, i) => (
              <div key={i} className={`schedule-item ${item.done ? 'done' : ''}`}>
                <div className="schedule-time">{item.time}</div>
                <div className="schedule-content">
                  <span className="schedule-task">{item.task}</span>
                  <span className="schedule-duration">{item.duration} min</span>
                </div>
                {item.done && <CheckCircle size={16} className="check-icon" />}
              </div>
            ))}
          </div>
        </div>

        {/* Subject Progress */}
        <div className="card subjects-card">
          <div className="card-header">
            <h3><BookOpen size={18} /> Subject Progress</h3>
            <Link to="/subjects" className="card-link">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="subject-list">
            {subjects.map((sub) => (
              <Link to={`/subjects/${sub.id}`} key={sub.id} className="subject-row">
                <span className="subject-icon">{sub.icon}</span>
                <div className="subject-info">
                  <span className="subject-name">{sub.name}</span>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${sub.progress}%`, background: sub.color }}></div>
                  </div>
                </div>
                <span className="subject-percent">{sub.progress}%</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card actions-card">
          <h3>⚡ Quick Start</h3>
          <div className="quick-actions">
            <Link to="/practice" className="action-btn">
              <div className="action-icon blue-bg"><Play size={20} /></div>
              <span>Practice MCQs</span>
            </Link>
            <Link to="/mock-tests" className="action-btn">
              <div className="action-icon green-bg"><BookOpen size={20} /></div>
              <span>Mock Test</span>
            </Link>
            <Link to="/ai-doubt" className="action-btn">
              <div className="action-icon purple-bg"><Brain size={20} /></div>
              <span>AI Doubt</span>
            </Link>
            <Link to="/revision" className="action-btn">
              <div className="action-icon orange-bg"><Star size={20} /></div>
              <span>Revision</span>
            </Link>
          </div>
        </div>

        {/* Current Affairs */}
        <div className="card affairs-card">
          <div className="card-header">
            <h3>📰 Current Affairs</h3>
            <Link to="/current-affairs" className="card-link">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="affairs-list">
            {currentAffairs.slice(0, 4).map((item) => (
              <div key={item.id} className="affair-item">
                <div className="affair-meta">
                  <span className={`badge badge-${item.important ? 'red' : 'primary'}`}>{item.category}</span>
                  <span className="affair-date">{item.date}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Mock Tests */}
        <div className="card mocks-card">
          <div className="card-header">
            <h3>📝 Upcoming Tests</h3>
            <Link to="/mock-tests" className="card-link">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="mock-list">
            {mockTests.slice(0, 3).map((test) => (
              <Link to={`/test/${test.id}`} key={test.id} className="mock-item">
                <div className="mock-info">
                  <h4>{test.name}</h4>
                  <div className="mock-meta">
                    <span>{test.questions} Q</span>
                    <span>{test.duration} min</span>
                    <span className={`badge badge-${test.difficulty === 'Hard' ? 'red' : test.difficulty === 'Medium' ? 'orange' : 'green'}`}>{test.difficulty}</span>
                  </div>
                </div>
                {test.free ? <span className="badge badge-green">FREE</span> : <span className="badge badge-purple">PRO</span>}
              </Link>
            ))}
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="card ai-card">
          <div className="ai-card-header">
            <Brain size={24} />
            <h3>AI Recommendations</h3>
          </div>
          <div className="ai-suggestions">
            <div className="ai-suggestion">
              <span className="ai-dot red"></span>
              <p>Your <strong>Compound Interest</strong> accuracy is low (40%). Practice 20 questions today.</p>
            </div>
            <div className="ai-suggestion">
              <span className="ai-dot orange"></span>
              <p>Revise <strong>Seating Arrangement</strong> — last studied 5 days ago.</p>
            </div>
            <div className="ai-suggestion">
              <span className="ai-dot green"></span>
              <p>Great progress in <strong>English</strong>! Try a sectional mock test.</p>
            </div>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="card weekly-card">
          <div className="card-header">
            <h3><BarChart3 size={18} /> Weekly Progress</h3>
          </div>
          <div className="weekly-chart">
            {weeklyProgress.map((day, i) => (
              <div key={i} className="chart-bar-group">
                <div className="chart-bar-container">
                  <div className="chart-bar" style={{ height: `${(day.hours / 8) * 100}%` }}>
                    <span className="chart-value">{day.hours}h</span>
                  </div>
                </div>
                <span className="chart-label">{day.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
