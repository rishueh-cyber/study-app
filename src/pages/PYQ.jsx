import { useState } from 'react';
import { pyqExams, mockQuestions } from '../data/mockData';
import { Filter, Search, BookOpen, Calendar } from 'lucide-react';
import './Pages.css';

export default function PYQ() {
  const [selectedExam, setSelectedExam] = useState('ssc-cgl');
  const [selectedYear, setSelectedYear] = useState('2024');
  const exam = pyqExams.find(e => e.id === selectedExam);

  return (
    <div className="page animate-fadeIn">
      <div className="page-header">
        <h1>📋 Previous Year Questions</h1>
        <p>Practice with actual questions from past exams</p>
      </div>
      <div className="pyq-filters card">
        <div className="pyq-filter-group">
          <label><BookOpen size={16} /> Select Exam</label>
          <div className="filter-chips">
            {pyqExams.map(e => (
              <button key={e.id} className={`chip ${selectedExam === e.id ? 'active' : ''}`} onClick={() => setSelectedExam(e.id)}>{e.name}</button>
            ))}
          </div>
        </div>
        <div className="pyq-filter-group">
          <label><Calendar size={16} /> Select Year</label>
          <div className="filter-chips">
            {exam?.years.map(y => (
              <button key={y} className={`chip ${selectedYear === y ? 'active' : ''}`} onClick={() => setSelectedYear(y)}>{y}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="pyq-results">
        <h3>{exam?.name} {selectedYear} — Previous Year Questions</h3>
        <div className="pyq-list">
          {mockQuestions.map((q, i) => (
            <div key={q.id} className="pyq-item card animate-fadeInUp" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="pyq-q-header">
                <span className="pyq-num">Q{i + 1}</span>
                <span className={`badge badge-${q.difficulty === 'Hard' ? 'red' : q.difficulty === 'Medium' ? 'orange' : 'green'}`}>{q.difficulty}</span>
              </div>
              <p className="pyq-question">{q.question}</p>
              <div className="pyq-options">
                {q.options.map((opt, idx) => (
                  <div key={idx} className={`pyq-option ${idx === q.correct ? 'correct' : ''}`}>
                    <span>{String.fromCharCode(65 + idx)}.</span> {opt}
                  </div>
                ))}
              </div>
              <div className="pyq-explanation">
                <strong>Solution:</strong> {q.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
