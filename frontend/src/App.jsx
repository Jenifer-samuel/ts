import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import RecordPage from './pages/RecordPage';
import LifeStoryPage from './pages/LifeStoryPage';
import MemoryChainPage from './pages/MemoryChainPage';

function Protected({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
      <Route path="/record" element={<Protected><RecordPage /></Protected>} />
      <Route path="/story/:id" element={<Protected><LifeStoryPage /></Protected>} />
      <Route path="/chain/:id" element={<Protected><MemoryChainPage /></Protected>} />
    </Routes>
  );
}
