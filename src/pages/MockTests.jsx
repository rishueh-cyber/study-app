import { Link } from 'react-router-dom';
import { mockTests } from '../data/mockData';
import { Play, Clock, Users, BarChart3, Lock, Star } from 'lucide-react';
import './Pages.css';

export default function MockTests() {
  const types = ['All', 'Full Length', 'Sectional', 'Mini Mock', 'Speed Test'];
  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📝 Mock Tests</h1>
        <p>Simulate real exam conditions and track your performance</p>
      </div>
      <div className="tabs" style={{ marginBottom: 'var(--space-6)' }}>
        {types.map(t => <button key={t} className={`tab ${t === 'All' ? 'active' : ''}`}>{t}</button>)}
      </div>
      <div className="grid grid-2">
        {mockTests.map((test, i) => (
          <div key={test.id} className="mock-test-card card animate-fadeInUp" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="mtc-header">
              <div>
                <h3>{test.name}</h3>
                <span className="badge badge-primary">{test.type}</span>
              </div>
              {test.free ? <span className="badge badge-green">FREE</span> : <span className="badge badge-purple"><Lock size={10} /> PRO</span>}
            </div>
            <div className="mtc-stats">
              <div className="mtc-stat"><Clock size={14} /><span>{test.duration} min</span></div>
              <div className="mtc-stat"><BarChart3 size={14} /><span>{test.questions} Q</span></div>
              <div className="mtc-stat"><Users size={14} /><span>{test.attempts.toLocaleString()} attempts</span></div>
              <div className="mtc-stat"><Star size={14} /><span>Avg: {test.avgScore}%</span></div>
            </div>
            <div className="mtc-footer">
              <span className={`badge badge-${test.difficulty === 'Hard' ? 'red' : test.difficulty === 'Medium' ? 'orange' : 'green'}`}>{test.difficulty}</span>
              <Link to={`/test/${test.id}`} className="btn btn-primary btn-sm"><Play size={14} /> Start Test</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
