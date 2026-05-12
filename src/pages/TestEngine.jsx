import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockQuestions, mockTests } from '../data/mockData';
import { Clock, Flag, ChevronLeft, ChevronRight, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import './Pages.css';

export default function TestEngine() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const test = mockTests.find(t => t.id === parseInt(testId)) || mockTests[0];
  const questions = [...mockQuestions, ...mockQuestions].slice(0, Math.min(10, test.questions));

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(test.duration * 60);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => { if (t <= 1) { handleSubmit(); return 0; } return t - 1; }), 1000);
    return () => clearInterval(timer);
  }, [submitted, timeLeft]);

  const handleSubmit = useCallback(() => setSubmitted(true), []);

  const formatTime = (s) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const score = Object.entries(answers).filter(([qIdx, ans]) => questions[parseInt(qIdx)]?.correct === ans).length;

  if (submitted) {
    return (
      <div className="page animate-fadeIn">
        <div className="test-result card">
          <h2>📊 Test Results: {test.name}</h2>
          <div className="result-grid">
            <div className="result-box green-bg"><h3>{score}</h3><p>Correct</p></div>
            <div className="result-box red-bg"><h3>{Object.keys(answers).length - score}</h3><p>Wrong</p></div>
            <div className="result-box blue-bg"><h3>{questions.length - Object.keys(answers).length}</h3><p>Skipped</p></div>
            <div className="result-box purple-bg"><h3>{Math.round((score / questions.length) * 100)}%</h3><p>Score</p></div>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/mock-tests')} style={{ marginTop: 'var(--space-6)' }}>Back to Tests</button>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="test-engine">
      <div className="te-header">
        <h3>{test.name}</h3>
        <div className={`te-timer ${timeLeft < 300 ? 'danger' : ''}`}><Clock size={16} />{formatTime(timeLeft)}</div>
        <button className="btn btn-danger btn-sm" onClick={handleSubmit}><Flag size={14} /> Submit</button>
      </div>
      <div className="te-body">
        <div className="te-question-panel">
          <div className="te-q-header">
            <span>Question {current + 1} of {questions.length}</span>
            <button className={`btn btn-sm ${marked.has(current) ? 'btn-accent' : 'btn-secondary'}`}
              onClick={() => { const n = new Set(marked); n.has(current) ? n.delete(current) : n.add(current); setMarked(n); }}>
              <Flag size={14} /> {marked.has(current) ? 'Marked' : 'Mark'}
            </button>
          </div>
          <div className="te-question"><h3>{q?.question || 'Question loading...'}</h3></div>
          <div className="te-options">
            {q?.options.map((opt, idx) => (
              <button key={idx} className={`te-option ${answers[current] === idx ? 'selected' : ''}`}
                onClick={() => setAnswers({ ...answers, [current]: idx })}>
                <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
          <div className="te-nav">
            <button className="btn btn-secondary" onClick={() => setCurrent(c => Math.max(0, c - 1))} disabled={current === 0}><ChevronLeft size={16} /> Previous</button>
            <button className="btn btn-primary" onClick={() => setCurrent(c => Math.min(questions.length - 1, c + 1))} disabled={current === questions.length - 1}>Next <ChevronRight size={16} /></button>
          </div>
        </div>
        <div className="te-palette">
          <h4>Question Palette</h4>
          <div className="palette-grid">
            {questions.map((_, i) => (
              <button key={i} className={`palette-btn ${i === current ? 'current' : ''} ${answers[i] !== undefined ? 'answered' : ''} ${marked.has(i) ? 'marked' : ''}`}
                onClick={() => setCurrent(i)}>{i + 1}</button>
            ))}
          </div>
          <div className="palette-legend">
            <span><span className="legend-dot answered"></span> Answered</span>
            <span><span className="legend-dot marked"></span> Marked</span>
            <span><span className="legend-dot"></span> Not Visited</span>
          </div>
        </div>
      </div>
    </div>
  );
}
