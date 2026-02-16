
import React from 'react';
import { NavLink } from 'react-router-dom';
import { User } from '../types';

interface SidebarProps {
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  const links = [
    { to: '/dashboard', icon: 'fa-chart-line', label: 'Intelligence', roles: ['admin', 'user'] },
    { to: '/vault', icon: 'fa-vault', label: 'Secure Vault', roles: ['admin', 'user'] },
    { to: '/profile', icon: 'fa-id-card', label: 'Identity Node', roles: ['admin', 'user'] },
    { to: '/admin', icon: 'fa-crown', label: 'Master Console', roles: ['admin'] },
  ];

  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-navy-900 text-white z-50 hidden md:flex flex-col shadow-2xl border-r border-navy-800">
      <div className="p-8 border-b border-navy-800">
        <h1 className="text-2xl font-black tracking-tighter uppercase flex items-center gap-3">
          <i className="fas fa-shield-halved text-gold-500"></i>
          <span>DavPro</span>
        </h1>
        <p className="text-[9px] text-gold-500 font-black tracking-[0.3em] mt-2">SECURE VAULT v2.0</p>
      </div>

      <nav className="flex-1 px-5 py-8 space-y-2">
        {links.filter(link => link.roles.includes(user.role)).map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-gold-600 text-white shadow-xl shadow-gold-600/20' 
                  : 'text-navy-400 hover:bg-navy-800/50 hover:text-navy-100'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <i className={`fas ${link.icon} w-5 text-center text-sm ${isActive ? 'text-white' : 'text-navy-500 group-hover:text-gold-500'}`}></i>
                <span className="font-black uppercase tracking-widest text-[10px]">{link.label}</span>
              </>
            )}
          </NavLink>
        ))}
        
        <div className="pt-8 opacity-50">
           <p className="px-5 text-[8px] font-black text-navy-600 uppercase tracking-[0.4em] mb-4">External Links</p>
           <a href="https://office.com" target="_blank" className="flex items-center gap-4 px-5 py-3 text-navy-400 hover:text-navy-100 transition-colors">
              <i className="fas fa-file-word w-5 text-center text-sm"></i>
              <span className="font-black uppercase tracking-widest text-[10px]">Office Tools</span>
           </a>
        </div>
      </nav>

      <div className="p-6 border-t border-navy-800">
        <div className="bg-navy-950/50 rounded-2xl p-4 mb-4 border border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gold-600 flex items-center justify-center text-white font-black">
              {user.email[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-black truncate text-white">{user.email.split('@')[0]}</p>
              <div className="flex items-center gap-1.5">
                 <div className="w-1 h-1 rounded-full bg-green-500"></div>
                 <p className="text-[9px] uppercase text-gold-500 font-black tracking-widest">{user.role}</p>
              </div>
            </div>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-red-500/10 text-red-400 font-black uppercase tracking-widest text-[10px] hover:bg-red-500 hover:text-white transition-all active:scale-95"
        >
          <i className="fas fa-power-off"></i>
          <span>Revoke Session</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
