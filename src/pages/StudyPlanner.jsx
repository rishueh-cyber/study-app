import { studyPlan } from '../data/mockData';
import { CheckCircle, Circle, Clock, Target, Calendar, Brain, Plus } from 'lucide-react';
import './Pages.css';

export default function StudyPlanner() {
  const completedTasks = studyPlan.filter(s => s.done).length;
  const totalMinutes = studyPlan.reduce((sum, s) => sum + (s.done ? s.duration : 0), 0);
  const examDate = new Date('2025-08-15');
  const today = new Date();
  const daysLeft = Math.ceil((examDate - today) / (1000 * 60 * 60 * 24));

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📅 Study Planner</h1>
        <p>Plan your day, stay consistent, and crush your goals</p>
      </div>

      <div className="planner-stats">
        <div className="planner-stat card">
          <Target size={24} className="blue" />
          <div><h3>{completedTasks}/{studyPlan.length}</h3><p>Tasks Done</p></div>
        </div>
        <div className="planner-stat card">
          <Clock size={24} className="green" />
          <div><h3>{totalMinutes} min</h3><p>Studied Today</p></div>
        </div>
        <div className="planner-stat card">
          <Calendar size={24} className="orange" />
          <div><h3>{Math.max(0, daysLeft)} days</h3><p>Until Exam</p></div>
        </div>
        <div className="planner-stat card">
          <Brain size={24} className="purple" />
          <div><h3>AI</h3><p>Smart Plan</p></div>
        </div>
      </div>

      <div className="planner-timeline card">
        <div className="card-header">
          <h3>Today's Schedule</h3>
          <button className="btn btn-sm btn-primary"><Plus size={14} /> Add Task</button>
        </div>
        <div className="timeline">
          {studyPlan.map((item, i) => (
            <div key={i} className={`timeline-item ${item.done ? 'done' : ''} animate-fadeInLeft`} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="timeline-marker">
                {item.done ? <CheckCircle size={20} /> : <Circle size={20} />}
                {i < studyPlan.length - 1 && <div className="timeline-line"></div>}
              </div>
              <div className="timeline-content">
                <div className="timeline-time">{item.time}</div>
                <h4>{item.task}</h4>
                <div className="timeline-meta">
                  <span>{item.duration} min</span>
                  {item.subject && <span className="badge badge-primary">{item.subject}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
