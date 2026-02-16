
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Vault from './views/Vault';
import Admin from './views/Admin';
import Profile from './views/Profile';
import Sidebar from './components/Sidebar';
import AdminGuard from './components/AdminGuard';
import { User } from './types';
import { getRedirectPath } from './lib/roleCheck';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('davpro_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('davpro_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('davpro_user');
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('davpro_user', JSON.stringify(updatedUser));
  };

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-gray-50 font-sans selection:bg-gold-600 selection:text-white">
        {user && <Sidebar user={user} onLogout={handleLogout} />}
        <main className={`flex-1 ${user ? 'md:ml-64' : ''}`}>
          <Routes>
            <Route 
              path="/login" 
              element={
                user 
                  ? <Navigate to={getRedirectPath(user)} replace /> 
                  : <Login onLogin={handleLogin} />
              } 
            />
            
            <Route 
              path="/dashboard" 
              element={user ? <Dashboard /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/vault" 
              element={user ? <Vault user={user} /> : <Navigate to="/login" replace />} 
            />
            <Route 
              path="/profile" 
              element={user ? <Profile user={user} onUpdate={updateUser} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
            />

            {/* Strict Admin Protection */}
            <Route 
              path="/admin" 
              element={
                <AdminGuard user={user}>
                  <Admin />
                </AdminGuard>
              } 
            />

            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to={getRedirectPath(user)} replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
