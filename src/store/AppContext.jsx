import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  theme: 'light',
  sidebarOpen: true,
  selectedExam: 'SSC CGL',
  dailyGoal: 4,
  streak: 7,
  xp: 2450,
  level: 12,
  notifications: [],
  studyTimer: { active: false, minutes: 25, seconds: 0, mode: '25/5' },
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      return { ...state, user: null, isAuthenticated: false };
    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_EXAM':
      return { ...state, selectedExam: action.payload };
    case 'ADD_XP':
      return { ...state, xp: state.xp + action.payload };
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'CLEAR_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    const savedUser = localStorage.getItem('rishant_user');
    if (savedUser) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(savedUser) });
    }
  }, []);

  const login = (userData) => {
    const user = {
      id: 1, name: userData.name || 'Aspirant',
      email: userData.email || 'student@rishantprep.ai',
      targetExam: userData.targetExam || 'SSC CGL',
      dailyGoal: 4, joinDate: new Date().toISOString(), ...userData
    };
    localStorage.setItem('rishant_user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', payload: user });
  };

  const logout = () => {
    localStorage.removeItem('rishant_user');
    dispatch({ type: 'LOGOUT' });
  };

  const value = {
    ...state, dispatch, login, logout,
    toggleTheme: () => dispatch({ type: 'TOGGLE_THEME' }),
    toggleSidebar: () => dispatch({ type: 'TOGGLE_SIDEBAR' }),
    addXP: (amount) => dispatch({ type: 'ADD_XP', payload: amount }),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export default AppContext;
