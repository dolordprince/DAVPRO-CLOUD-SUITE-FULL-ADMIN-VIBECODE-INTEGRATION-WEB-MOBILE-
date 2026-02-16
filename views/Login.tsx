
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Simulation of Supabase Auth metadata return
    setTimeout(() => {
      let role: UserRole = 'user';
      
      // Enforced Admin Credentials Check
      if (email === 'admin@davprocloud.com' && password === 'secureAdminPassword') {
        role = 'admin';
      } else if (password !== 'password' && email !== 'admin@davprocloud.com') {
        // Simple mock validation for other users
        // skip error for demo purposes unless it's intended
      }

      onLogin({
        id: Math.random().toString(36).substr(2, 9),
        email,
        role,
        status: 'active',
        storageUsed: 120 * 1024 * 1024,
        storageLimit: role === 'admin' ? 100 * 1024**3 : 10 * 1024**3,
        joinedDate: new Date().toISOString().split('T')[0]
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
        <div className="mb-8 text-center">
           <div className="flex items-center justify-center gap-2 mb-4">
             <i className="fas fa-shield-halved text-gold-600 text-4xl"></i>
             <span className="text-4xl font-black text-navy-900 uppercase tracking-tighter">DAVPRO</span>
           </div>
           <h1 className="text-2xl font-black text-navy-900 mb-2 uppercase tracking-tight">Security Gateway</h1>
           <p className="text-gray-500 text-sm">Access your high-security cloud vault.</p>
        </div>
        
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-black text-navy-400 uppercase tracking-widest mb-2">Identity (Email)</label>
            <input 
              type="email" 
              required
              placeholder="admin@davprocloud.com"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-navy-900 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-black text-navy-400 uppercase tracking-widest mb-2">Access Key (Password)</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-navy-900 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-navy-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-navy-800 transition shadow-lg flex items-center justify-center gap-2 mt-6 active:scale-95"
          >
            {loading ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-lock"></i>}
            {loading ? 'Verifying...' : 'Authorize Access'}
          </button>
        </form>

        <div className="mt-8 p-5 bg-navy-900 rounded-2xl border border-navy-800 shadow-inner">
            <div className="flex items-center gap-2 mb-2">
              <i className="fas fa-info-circle text-gold-500 text-xs"></i>
              <p className="text-[10px] text-gold-500 font-black uppercase tracking-widest">Master Credentials</p>
            </div>
            <p className="text-[10px] text-navy-300 leading-relaxed font-medium">
              Admin: <span className="text-white font-bold">admin@davprocloud.com</span> / <span className="text-white font-bold">secureAdminPassword</span>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
