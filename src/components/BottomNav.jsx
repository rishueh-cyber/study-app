import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PenTool, FileText, RotateCcw, User } from 'lucide-react';
import './BottomNav.css';

const navItems = [
  { path: '/', label: 'Home', icon: LayoutDashboard },
  { path: '/practice', label: 'Practice', icon: PenTool },
  { path: '/mock-tests', label: 'Mocks', icon: FileText },
  { path: '/revision', label: 'Revision', icon: RotateCcw },
  { path: '/profile', label: 'Profile', icon: User },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === '/'}
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
        >
          <item.icon size={20} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
