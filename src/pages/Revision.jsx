import { formulas } from '../data/mockData';
import { RotateCcw, Brain, BookOpen, Zap, Calendar } from 'lucide-react';
import './Pages.css';

export default function Revision() {
  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>🔄 Smart Revision</h1>
        <p>Revise efficiently with spaced repetition and formula vault</p>
      </div>

      <div className="revision-modes">
        <div className="rev-mode card">
          <div className="rev-icon blue-bg"><RotateCcw size={24} /></div>
          <h3>Daily Revision</h3>
          <p>Review topics studied yesterday</p>
          <span className="badge badge-green">5 topics due</span>
        </div>
        <div className="rev-mode card">
          <div className="rev-icon green-bg"><Calendar size={24} /></div>
          <h3>Weekly Revision</h3>
          <p>Consolidate this week's learning</p>
          <span className="badge badge-orange">12 topics due</span>
        </div>
        <div className="rev-mode card">
          <div className="rev-icon purple-bg"><Brain size={24} /></div>
          <h3>Weak Topics</h3>
          <p>Focus on your weakest areas</p>
          <span className="badge badge-red">3 critical</span>
        </div>
        <div className="rev-mode card">
          <div className="rev-icon orange-bg"><Zap size={24} /></div>
          <h3>Formula Vault</h3>
          <p>Quick formula reference</p>
          <span className="badge badge-primary">120+ formulas</span>
        </div>
      </div>

      <div className="formula-section">
        <h2>📐 Formula & Shortcut Vault</h2>
        {Object.entries(formulas).map(([subject, topics]) => (
          <div key={subject} className="formula-subject">
            <h3>{subject}</h3>
            {topics.map((topic, i) => (
              <div key={i} className="formula-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <h4>{topic.topic}</h4>
                <ul className="formula-list">
                  {topic.formulas.map((f, j) => (
                    <li key={j}><code>{f}</code></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
