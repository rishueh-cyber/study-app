import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { Zap, Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, BookOpen } from 'lucide-react';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', targetExam: 'SSC CGL' });
  const { login } = useApp();
  const navigate = useNavigate();

  const exams = ['SSC CGL', 'SSC CHSL', 'SBI PO', 'IBPS PO', 'Railway', 'CAT', 'UPSC'];

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form);
    navigate('/');
  };

  const handleGuest = () => {
    login({ name: 'Guest User', email: 'guest@rishantprep.ai', targetExam: 'SSC CGL' });
    navigate('/');
  };

  return (
    <div className="login-page">
      <div className="login-bg">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>

      <div className="login-container animate-fadeIn">
        <div className="login-hero">
          <div className="hero-content">
            <div className="hero-logo">
              <Zap size={48} />
            </div>
            <h1>Rishant Prep AI</h1>
            <p>India's smartest AI-powered exam preparation platform</p>
            <div className="hero-features">
              <div className="hero-feature"><BookOpen size={16} /> 10,000+ Questions</div>
              <div className="hero-feature"><Zap size={16} /> AI-Powered Learning</div>
              <div className="hero-feature"><User size={16} /> 50K+ Students</div>
            </div>
          </div>
        </div>

        <div className="login-form-container">
          <div className="login-tabs">
            <button className={`login-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>Login</button>
            <button className={`login-tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => setMode('signup')}>Sign Up</button>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {mode === 'signup' && (
              <div className="input-group animate-fadeInUp">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <User size={18} />
                  <input type="text" className="input-field" placeholder="Enter your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
              </div>
            )}

            <div className="input-group animate-fadeInUp stagger-1">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={18} />
                <input type="email" className="input-field" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
            </div>

            <div className="input-group animate-fadeInUp stagger-2">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={18} />
                <input type={showPassword ? 'text' : 'password'} className="input-field" placeholder="Enter password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <>
                <div className="input-group animate-fadeInUp stagger-3">
                  <label>Phone Number</label>
                  <div className="input-wrapper">
                    <Phone size={18} />
                    <input type="tel" className="input-field" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div className="input-group animate-fadeInUp stagger-4">
                  <label>Target Exam</label>
                  <select className="input-field select-field" value={form.targetExam} onChange={(e) => setForm({ ...form, targetExam: e.target.value })}>
                    {exams.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>
              </>
            )}

            <button type="submit" className="btn btn-primary btn-lg login-btn">
              {mode === 'login' ? 'Login' : 'Create Account'}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="login-divider">
            <span>or</span>
          </div>

          <button className="btn btn-secondary btn-lg guest-btn" onClick={handleGuest}>
            Continue as Guest
          </button>

          <div className="social-login">
            <button className="social-btn google">
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
          </div>

          {mode === 'login' && (
            <p className="forgot-link">Forgot password? <a href="#">Reset here</a></p>
          )}
        </div>
      </div>
    </div>
  );
}
