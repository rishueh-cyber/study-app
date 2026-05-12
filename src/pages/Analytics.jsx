import { weeklyProgress, subjects } from '../data/mockData';
import { TrendingUp, Target, Clock, Zap, BarChart3 } from 'lucide-react';
import './Pages.css';

export default function Analytics() {
  const totalHours = weeklyProgress.reduce((s, d) => s + d.hours, 0);
  const totalQuestions = weeklyProgress.reduce((s, d) => s + d.questions, 0);
  const avgAccuracy = Math.round(weeklyProgress.reduce((s, d) => s + d.accuracy, 0) / weeklyProgress.length);

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📊 Analytics Dashboard</h1>
        <p>Track your preparation progress and identify areas for improvement</p>
      </div>

      <div className="analytics-stats">
        <div className="a-stat card">
          <div className="a-stat-icon blue-bg"><Clock size={20} /></div>
          <div><h3>{totalHours.toFixed(1)}h</h3><p>Weekly Study Time</p></div>
        </div>
        <div className="a-stat card">
          <div className="a-stat-icon green-bg"><Target size={20} /></div>
          <div><h3>{totalQuestions}</h3><p>Questions Solved</p></div>
        </div>
        <div className="a-stat card">
          <div className="a-stat-icon orange-bg"><TrendingUp size={20} /></div>
          <div><h3>{avgAccuracy}%</h3><p>Avg Accuracy</p></div>
        </div>
        <div className="a-stat card">
          <div className="a-stat-icon purple-bg"><Zap size={20} /></div>
          <div><h3>45s</h3><p>Avg Time/Question</p></div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="card analytics-chart-card">
          <h3><BarChart3 size={18} /> Weekly Study Hours</h3>
          <div className="a-chart">
            {weeklyProgress.map((day, i) => (
              <div key={i} className="a-bar-group">
                <div className="a-bar-container">
                  <div className="a-bar" style={{ height: `${(day.hours / 8) * 100}%` }}>
                    <span className="a-bar-value">{day.hours}h</span>
                  </div>
                </div>
                <span className="a-bar-label">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card analytics-chart-card">
          <h3><Target size={18} /> Accuracy Trend</h3>
          <div className="a-chart">
            {weeklyProgress.map((day, i) => (
              <div key={i} className="a-bar-group">
                <div className="a-bar-container">
                  <div className="a-bar green-bar" style={{ height: `${day.accuracy}%` }}>
                    <span className="a-bar-value">{day.accuracy}%</span>
                  </div>
                </div>
                <span className="a-bar-label">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card subject-strength-card">
          <h3>Subject Strength</h3>
          <div className="strength-list">
            {subjects.map(sub => (
              <div key={sub.id} className="strength-item">
                <div className="strength-header">
                  <span>{sub.icon} {sub.name}</span>
                  <span className="strength-percent">{sub.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${sub.progress}%`, background: sub.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
