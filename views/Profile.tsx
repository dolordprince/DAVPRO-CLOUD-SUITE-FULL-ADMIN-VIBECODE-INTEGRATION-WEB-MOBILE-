
import React, { useState } from 'react';
import { User, NextcloudCredentials, SecurityLog } from '../types';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUpdate, onLogout }) => {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [email, setEmail] = useState(user.email);
  const [nextcloud, setNextcloud] = useState<NextcloudCredentials>({
    serverUrl: '',
    username: '',
    appPassword: '',
  });

  const MOCK_ACTIVITY: SecurityLog[] = [
    { id: 'a1', event: 'Identity Verification', user: user.email, userId: user.id, ipAddress: '192.168.1.1', resource: 'Auth Module', timestamp: '2024-05-22 10:00:00', icon: 'fa-user-check', color: 'text-green-500', severity: 'low' },
    { id: 'a2', event: 'File Access Request', user: user.email, userId: user.id, ipAddress: '192.168.1.1', resource: 'Q4_Financials.pdf', timestamp: '2024-05-22 09:45:00', icon: 'fa-file-shield', color: 'text-navy-500', severity: 'low' },
  ];

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ ...user, fullName, email });
    alert("PROFILE SYNCED: Local identity protocols updated.");
  };

  const handleNextcloudSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert("NEXTCLOUD SYNCED: Remote credentials securely cached.");
  };

  const handleDeleteAccount = () => {
    if (confirm("FINAL WARNING: This will shred your identity node and all associated encrypted resources. This cannot be undone. Proceed?")) {
      onLogout();
    }
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 bg-gray-50 min-h-screen">
      <header>
        <nav className="flex items-center gap-2 text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">
          <i className="fas fa-id-card"></i>
          <span>Identity</span>
          <i className="fas fa-chevron-right text-[8px]"></i>
          <span className="text-navy-900">Personal Profile</span>
        </nav>
        <h1 className="text-3xl font-black text-navy-900 tracking-tight uppercase leading-none">Identity Management</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Card */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="font-black text-navy-900 uppercase tracking-widest text-xs mb-8 flex items-center gap-3">
               <i className="fas fa-user-pen text-gold-600"></i> Local Identity Info
            </h3>
            <form onSubmit={handleProfileSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">Full Legal Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-navy-900/5 transition outline-none"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">Email Identity</label>
                  <input 
                    type="email" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-navy-900/5 transition outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-navy-900 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-navy-800 transition shadow-xl active:scale-95">
                  Update Identity
                </button>
              </div>
            </form>
          </div>

          {/* Nextcloud Integration */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="font-black text-navy-900 uppercase tracking-widest text-xs mb-8 flex items-center gap-3">
               <i className="fas fa-cloud-nodes text-gold-600"></i> Nextcloud Credentials
            </h3>
            <form onSubmit={handleNextcloudSave} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">Server URL</label>
                  <input 
                    type="url" 
                    placeholder="https://nextcloud.example.com"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-navy-900/5 transition outline-none"
                    value={nextcloud.serverUrl}
                    onChange={(e) => setNextcloud({...nextcloud, serverUrl: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">Username</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-navy-900/5 transition outline-none"
                      value={nextcloud.username}
                      onChange={(e) => setNextcloud({...nextcloud, username: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">App Password</label>
                    <input 
                      type="password" 
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold focus:ring-4 focus:ring-navy-900/5 transition outline-none"
                      value={nextcloud.appPassword}
                      onChange={(e) => setNextcloud({...nextcloud, appPassword: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="bg-gold-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-gold-700 transition shadow-xl active:scale-95">
                  Save Credentials
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="space-y-8">
          {/* Quick Info */}
          <div className="bg-navy-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <i className="fas fa-shield text-7xl"></i>
             </div>
             <p className="text-[10px] font-black text-gold-500 uppercase tracking-widest mb-4">Node Metadata</p>
             <div className="space-y-4">
                <div>
                   <p className="text-[9px] font-black text-navy-400 uppercase tracking-widest">Protocol Role</p>
                   <p className="text-xl font-black uppercase text-gold-600">{user.role}</p>
                </div>
                <div>
                   <p className="text-[9px] font-black text-navy-400 uppercase tracking-widest">Initialization Date</p>
                   <p className="text-sm font-bold">{user.joinedDate}</p>
                </div>
             </div>
          </div>

          {/* Activity Logs */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h3 className="font-black text-navy-900 uppercase tracking-widest text-xs mb-6">Activity Logs</h3>
            <div className="space-y-4">
              {MOCK_ACTIVITY.map(log => (
                <div key={log.id} className="flex gap-4 group">
                  <div className={`w-8 h-8 rounded-lg ${log.color} bg-gray-50 flex items-center justify-center shrink-0`}>
                    <i className={`fas ${log.icon} text-xs`}></i>
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-navy-900 uppercase leading-none mb-1">{log.event}</p>
                    <p className="text-[9px] text-gray-400 font-bold">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Destructive Zone */}
          <div className="bg-red-50 p-8 rounded-[2.5rem] border border-red-100">
             <h3 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-4">Critical Actions</h3>
             <p className="text-xs text-red-500/70 mb-6 font-medium leading-relaxed">Shredding your identity node is irreversible and will purge all data from the secure vault.</p>
             <button 
               onClick={handleDeleteAccount}
               className="w-full py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition shadow-lg active:scale-95"
             >
               Delete Identity Node
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
