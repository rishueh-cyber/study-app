import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import TopicView from './pages/TopicView';
import Practice from './pages/Practice';
import MockTests from './pages/MockTests';
import TestEngine from './pages/TestEngine';
import PYQ from './pages/PYQ';
import AIDoubt from './pages/AIDoubt';
import CurrentAffairs from './pages/CurrentAffairs';
import StudyPlanner from './pages/StudyPlanner';
import Revision from './pages/Revision';
import Notes from './pages/Notes';
import Analytics from './pages/Analytics';
import Gamification from './pages/Gamification';
import Community from './pages/Community';
import Profile from './pages/Profile';
import Pomodoro from './pages/Pomodoro';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="subjects" element={<Subjects />} />
        <Route path="subjects/:subjectId" element={<TopicView />} />
        <Route path="practice" element={<Practice />} />
        <Route path="mock-tests" element={<MockTests />} />
        <Route path="test/:testId" element={<TestEngine />} />
        <Route path="pyq" element={<PYQ />} />
        <Route path="ai-doubt" element={<AIDoubt />} />
        <Route path="current-affairs" element={<CurrentAffairs />} />
        <Route path="study-planner" element={<StudyPlanner />} />
        <Route path="revision" element={<Revision />} />
        <Route path="notes" element={<Notes />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="gamification" element={<Gamification />} />
        <Route path="community" element={<Community />} />
        <Route path="profile" element={<Profile />} />
        <Route path="pomodoro" element={<Pomodoro />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
