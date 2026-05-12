import { NavLink } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { 
  LayoutDashboard, BookOpen, PenTool, FileText, Brain, 
  Newspaper, Calendar, RotateCcw, StickyNote, BarChart3,
  Trophy, Users, User, Clock, MessageCircle, ChevronLeft, 
  ChevronRight, Sun, Moon, LogOut, Zap, GraduationCap, Flame
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/subjects', label: 'Subjects', icon: BookOpen },
  { path: '/practice', label: 'Practice', icon: PenTool },
  { path: '/mock-tests', label: 'Mock Tests', icon: FileText },
  { path: '/pyq', label: 'PYQ', icon: GraduationCap },
  { path: '/ai-doubt', label: 'AI Doubt Solver', icon: Brain },
  { path: '/current-affairs', label: 'Current Affairs', icon: Newspaper },
  { path: '/study-planner', label: 'Study Planner', icon: Calendar },
  { path: '/pomodoro', label: 'Pomodoro Timer', icon: Clock },
  { path: '/revision', label: 'Revision', icon: RotateCcw },
  { path: '/notes', label: 'Notes', icon: StickyNote },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/gamification', label: 'Gamification', icon: Trophy },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, toggleTheme, theme, logout, user, xp, streak } = useApp();

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Zap size={24} />
          </div>
          {sidebarOpen && <span className="logo-text">Rishant Prep AI</span>}
        </div>
        <button className="sidebar-toggle btn-ghost btn-icon" onClick={toggleSidebar}>
          {sidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {sidebarOpen && (
        <div className="sidebar-stats">
          <div className="stat-chip">
            <Flame size={14} className="flame-icon" />
            <span>{streak} day streak</span>
          </div>
          <div className="stat-chip">
            <Zap size={14} className="xp-icon" />
            <span>{xp} XP</span>
          </div>
        </div>
      )}

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={item.label}
          >
            <item.icon size={20} />
            {sidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          {sidebarOpen && <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
        </button>
        <button className="nav-item logout" onClick={logout}>
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
