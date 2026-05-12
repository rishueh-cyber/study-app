import { useParams, Link } from 'react-router-dom';
import { subjects, topics } from '../data/mockData';
import { ArrowLeft, Play, Lock, CheckCircle } from 'lucide-react';
import './Pages.css';

export default function TopicView() {
  const { subjectId } = useParams();
  const subject = subjects.find(s => s.id === parseInt(subjectId));
  const topicList = topics[subjectId] || topics[1];

  if (!subject) return <div className="page"><h2>Subject not found</h2></div>;

  return (
    <div className="page animate-fadeIn">
      <Link to="/subjects" className="back-link"><ArrowLeft size={18} /> Back to Subjects</Link>
      <div className="page-header">
        <h1>{subject.icon} {subject.name}</h1>
        <p>{subject.completed}/{subject.topics} topics completed • {subject.progress}% progress</p>
      </div>
      <div className="progress-bar" style={{ marginBottom: 'var(--space-8)', height: '12px' }}>
        <div className="progress-fill" style={{ width: `${subject.progress}%`, background: subject.color }}></div>
      </div>
      <div className="topics-list">
        {topicList.map((topic, i) => (
          <div key={topic.id} className={`topic-item card animate-fadeInUp`} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="topic-left">
              <div className={`topic-status ${topic.progress === 100 ? 'complete' : topic.progress > 0 ? 'in-progress' : ''}`}>
                {topic.progress === 100 ? <CheckCircle size={20} /> : <span>{i + 1}</span>}
              </div>
              <div className="topic-info">
                <h4>{topic.name}</h4>
                <div className="topic-meta">
                  <span>{topic.questions} Questions</span>
                  <span className={`badge badge-${topic.difficulty === 'Hard' ? 'red' : topic.difficulty === 'Medium' ? 'orange' : 'green'}`}>{topic.difficulty}</span>
                </div>
              </div>
            </div>
            <div className="topic-right">
              <div className="topic-progress-circle">
                <svg viewBox="0 0 36 36" className="circular-chart">
                  <path className="circle-bg" d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="circle-fill" strokeDasharray={`${topic.progress}, 100`} style={{ stroke: subject.color }} d="M18 2.0845a 15.9155 15.9155 0 0 1 0 31.831a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <span className="circle-text">{topic.progress}%</span>
              </div>
              <Link to="/practice" className="btn btn-sm btn-primary"><Play size={14} /> Practice</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
