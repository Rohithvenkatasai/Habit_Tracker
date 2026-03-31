import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import HabitsPage from './pages/HabitsPage';
import ExpensesPage from './pages/ExpensesPage';
import AIInsightsPage from './pages/AIInsightsPage';
import Navigation from './components/Navigation';

function App() {
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  const handleLogin = (id) => {
    localStorage.setItem('userId', id);
    setUserId(id);
  };

  const handleLogout = () => {
    localStorage.removeItem('userId');
    setUserId(null);
  };

  if (!userId) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pl-64">
      <Navigation onLogout={handleLogout} />
      <main className="p-4 md:p-8">
        <Routes>
          <Route path="/" element={<Dashboard userId={userId} />} />
          <Route path="/habits" element={<HabitsPage userId={userId} />} />
          <Route path="/expenses" element={<ExpensesPage userId={userId} />} />
          <Route path="/insights" element={<AIInsightsPage userId={userId} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
