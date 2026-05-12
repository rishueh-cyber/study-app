import { useState } from 'react';
import { mockQuestions, subjects } from '../data/mockData';
import { useApp } from '../store/AppContext';
import { CheckCircle, XCircle, Clock, Zap, ArrowRight, RotateCcw, Filter } from 'lucide-react';
import './Pages.css';

export default function Practice() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [filter, setFilter] = useState('All');
  const [started, setStarted] = useState(false);
  const { addXP } = useApp();

  const questions = mockQuestions;
  const q = questions[currentQ];

  const handleSelect = (idx) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    const correct = idx === q.correct;
    if (correct) { setScore(s => s + 1); addXP(10); }
    setAnswers([...answers, { qId: q.id, selected: idx, correct }]);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  const handleReset = () => {
    setCurrentQ(0); setSelected(null); setShowResult(false);
    setScore(0); setAnswers([]); setStarted(false);
  };

  if (!started) {
    return (
      <div className="page animate-fadeIn">
        <div className="page-header"><h1>✍️ MCQ Practice</h1><p>Practice topic-wise questions and improve your accuracy</p></div>
        <div className="practice-filters">
          <h3><Filter size={18} /> Select Subject</h3>
          <div className="filter-chips">
            <button className={`chip ${filter === 'All' ? 'active' : ''}`} onClick={() => setFilter('All')}>All Subjects</button>
            {subjects.map(s => (
              <button key={s.id} className={`chip ${filter === s.name ? 'active' : ''}`} onClick={() => setFilter(s.name)}>{s.icon} {s.name}</button>
            ))}
          </div>
        </div>
        <div className="practice-start-card card">
          <div className="psc-info">
            <h2>Quick Practice Session</h2>
            <p>{questions.length} questions • Mixed difficulty • Instant solutions</p>
            <div className="psc-badges">
              <span className="badge badge-green">+10 XP per correct</span>
              <span className="badge badge-primary">Explanations included</span>
            </div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => setStarted(true)}>Start Practice <ArrowRight size={18} /></button>
        </div>
      </div>
    );
  }

  if (currentQ >= questions.length - 1 && showResult) {
    return (
      <div className="page animate-fadeIn">
        <div className="result-card card">
          <div className="result-header">
            <h2>🎉 Practice Complete!</h2>
            <div className="result-score">
              <div className="score-circle">
                <span className="score-num">{score}</span>
                <span className="score-den">/{questions.length}</span>
              </div>
              <span className="score-percent">{Math.round((score / questions.length) * 100)}%</span>
            </div>
          </div>
          <div className="result-stats">
            <div className="rs"><CheckCircle size={18} className="green" /> <span>Correct: {score}</span></div>
            <div className="rs"><XCircle size={18} className="red" /> <span>Wrong: {questions.length - score}</span></div>
            <div className="rs"><Zap size={18} className="purple" /> <span>XP Earned: +{score * 10}</span></div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={handleReset}><RotateCcw size={18} /> Practice Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page animate-fadeIn">
      <div className="quiz-header">
        <div className="quiz-progress">
          <span>Question {currentQ + 1}/{questions.length}</span>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}></div></div>
        </div>
        <div className="quiz-meta">
          <span className="badge badge-primary">{q.subject}</span>
          <span className={`badge badge-${q.difficulty === 'Hard' ? 'red' : q.difficulty === 'Medium' ? 'orange' : 'green'}`}>{q.difficulty}</span>
        </div>
      </div>

      <div className="question-card card">
        <h3 className="question-text">{q.question}</h3>
        <div className="options-list">
          {q.options.map((opt, idx) => (
            <button key={idx} className={`option-btn ${selected === idx ? (idx === q.correct ? 'correct' : 'wrong') : ''} ${showResult && idx === q.correct ? 'correct' : ''}`} onClick={() => handleSelect(idx)} disabled={showResult}>
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              <span className="option-text">{opt}</span>
              {showResult && idx === q.correct && <CheckCircle size={18} />}
              {showResult && selected === idx && idx !== q.correct && <XCircle size={18} />}
            </button>
          ))}
        </div>
        {showResult && (
          <div className="explanation animate-fadeInUp">
            <h4>💡 Explanation</h4>
            <p>{q.explanation}</p>
          </div>
        )}
      </div>

      {showResult && (
        <button className="btn btn-primary btn-lg" onClick={handleNext} style={{ marginTop: 'var(--space-4)' }}>
          Next Question <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
}
