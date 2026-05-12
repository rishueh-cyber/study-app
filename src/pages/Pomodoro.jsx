import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';
import './Pages.css';

const MODES = {
  '25/5': { work: 25, break: 5 },
  '50/10': { work: 50, break: 10 },
  'Deep Focus': { work: 90, break: 15 },
};

export default function Pomodoro() {
  const [mode, setMode] = useState('25/5');
  const [isWork, setIsWork] = useState(true);
  const [time, setTime] = useState(MODES['25/5'].work * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [totalFocus, setTotalFocus] = useState(0);

  const resetTimer = useCallback((m) => {
    setRunning(false);
    setIsWork(true);
    setTime(MODES[m || mode].work * 60);
  }, [mode]);

  useEffect(() => {
    if (!running || time <= 0) {
      if (time <= 0 && running) {
        if (isWork) {
          setSessions(s => s + 1);
          setTotalFocus(t => t + MODES[mode].work);
          setIsWork(false);
          setTime(MODES[mode].break * 60);
        } else {
          setIsWork(true);
          setTime(MODES[mode].work * 60);
        }
      }
      return;
    }
    const timer = setInterval(() => setTime(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [running, time]);

  const mins = Math.floor(time / 60);
  const secs = time % 60;
  const total = isWork ? MODES[mode].work * 60 : MODES[mode].break * 60;
  const percent = ((total - time) / total) * 100;
  const circumference = 2 * Math.PI * 120;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="page animate-fadeIn">
      <div className="page-header" style={{ textAlign: 'center' }}>
        <h1>🍅 Pomodoro Timer</h1>
        <p>Stay focused with timed study sessions</p>
      </div>

      <div className="pomo-modes">
        {Object.keys(MODES).map(m => (
          <button key={m} className={`chip ${mode === m ? 'active' : ''}`}
            onClick={() => { setMode(m); resetTimer(m); }}>{m}</button>
        ))}
      </div>

      <div className="pomo-timer-container">
        <div className="pomo-circle">
          <svg viewBox="0 0 260 260" className="pomo-svg">
            <circle cx="130" cy="130" r="120" fill="none" stroke="var(--border-color)" strokeWidth="8" />
            <circle cx="130" cy="130" r="120" fill="none"
              stroke={isWork ? 'var(--primary-electric)' : 'var(--accent-green)'}
              strokeWidth="8" strokeDasharray={circumference} strokeDashoffset={dashOffset}
              strokeLinecap="round" transform="rotate(-90 130 130)"
              style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="pomo-display">
            <span className="pomo-label">{isWork ? '🎯 Focus Time' : '☕ Break Time'}</span>
            <span className="pomo-time">{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      <div className="pomo-controls">
        <button className="btn btn-secondary btn-icon" onClick={() => resetTimer()}><RotateCcw size={20} /></button>
        <button className={`btn ${running ? 'btn-danger' : 'btn-primary'} btn-lg`} onClick={() => setRunning(!running)}>
          {running ? <><Pause size={20} /> Pause</> : <><Play size={20} /> {time === total ? 'Start' : 'Resume'}</>}
        </button>
        <button className="btn btn-secondary btn-icon" onClick={() => { setIsWork(false); setTime(MODES[mode].break * 60); setRunning(false); }}><Coffee size={20} /></button>
      </div>

      <div className="pomo-stats">
        <div className="pomo-stat card"><Zap size={20} className="purple" /><div><h3>{sessions}</h3><p>Sessions</p></div></div>
        <div className="pomo-stat card"><Coffee size={20} className="green" /><div><h3>{totalFocus} min</h3><p>Focus Time</p></div></div>
      </div>
    </div>
  );
}
