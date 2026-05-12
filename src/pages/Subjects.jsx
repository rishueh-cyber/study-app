import { Link } from 'react-router-dom';
import { subjects } from '../data/mockData';
import { BookOpen, ArrowRight, CheckCircle } from 'lucide-react';
import './Pages.css';

export default function Subjects() {
  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📚 Subject Learning</h1>
        <p>Master each subject with structured learning paths and track your progress.</p>
      </div>
      <div className="grid grid-3">
        {subjects.map((sub, i) => (
          <Link to={`/subjects/${sub.id}`} key={sub.id} className="subject-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="sc-header">
              <span className="sc-icon" style={{ background: `${sub.color}20` }}>{sub.icon}</span>
              <span className="badge badge-primary">{sub.topics} Topics</span>
            </div>
            <h3>{sub.name}</h3>
            <div className="sc-stats">
              <div className="sc-stat">
                <CheckCircle size={14} style={{ color: sub.color }} />
                <span>{sub.completed}/{sub.topics} completed</span>
              </div>
            </div>
            <div className="progress-bar" style={{ marginTop: 'var(--space-3)' }}>
              <div className="progress-fill" style={{ width: `${sub.progress}%`, background: sub.color }}></div>
            </div>
            <div className="sc-footer">
              <span className="sc-progress">{sub.progress}% Complete</span>
              <ArrowRight size={16} style={{ color: sub.color }} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
