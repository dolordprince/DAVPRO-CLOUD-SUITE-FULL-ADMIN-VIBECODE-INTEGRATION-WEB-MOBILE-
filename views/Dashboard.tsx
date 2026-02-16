
import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell 
} from 'recharts';
import { geminiService } from '../services/geminiService';

const storageData = [
  { name: 'Documents', value: 45, color: '#020617' },
  { name: 'Images', value: 25, color: '#d97706' },
  { name: 'Videos', value: 15, color: '#334155' },
  { name: 'Others', value: 15, color: '#94a3b8' },
];

const trafficData = [
  { name: 'Mon', upload: 400, download: 240 },
  { name: 'Tue', upload: 300, download: 139 },
  { name: 'Wed', upload: 200, download: 980 },
  { name: 'Thu', upload: 278, download: 390 },
  { name: 'Fri', upload: 189, download: 480 },
  { name: 'Sat', upload: 239, download: 380 },
  { name: 'Sun', upload: 349, download: 430 },
];

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState('Generating security status...');

  useEffect(() => {
    const fetchInsight = async () => {
      const res = await geminiService.getVaultInsights({ used: 85, total: 100, filesCount: 1240 });
      setInsight(res);
    };
    fetchInsight();
  }, []);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 flex flex-col min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex items-center gap-2 text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">
            <i className="fas fa-home"></i>
            <span>Vault</span>
            <i className="fas fa-chevron-right text-[8px]"></i>
            <span className="text-navy-900">Intelligence Brief</span>
          </nav>
          <h1 className="text-3xl font-black text-navy-900 tracking-tight uppercase leading-none">Intelligence Hub</h1>
          <p className="text-gray-500 mt-2 text-sm">System protocols nominal. Your vault is 100% synchronized.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest text-navy-900 hover:bg-gray-50 transition shadow-sm active:scale-95">
            <i className="fas fa-file-contract mr-2"></i> Audit Report
          </button>
          <button className="bg-gold-600 text-white px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gold-700 transition shadow-xl shadow-gold-200 active:scale-95">
            <i className="fas fa-plus mr-2"></i> Secure Upload
          </button>
        </div>
      </header>

      {/* AI Intelligence Brief */}
      <div className="bg-navy-900 rounded-[2rem] p-8 text-white flex items-center gap-8 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-110 transition-transform duration-1000">
          <i className="fas fa-brain text-[12rem]"></i>
        </div>
        <div className="bg-gold-600 w-16 h-16 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-lg shadow-gold-600/20">
          <i className="fas fa-robot text-2xl"></i>
        </div>
        <div className="flex-1 relative z-10">
          <h3 className="text-gold-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2">Neural Intelligence Briefing</h3>
          <p className="text-xl font-medium leading-relaxed italic text-navy-50">"{insight}"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        <div className="lg:col-span-2 space-y-8 flex flex-col min-h-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 shrink-0">
            <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-xl transition-all group">
              <div>
                <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">Total Allocation</p>
                <h4 className="text-3xl font-black text-navy-900 leading-none">84.2 GB</h4>
                <div className="flex items-center gap-1 mt-2">
                  <i className="fas fa-caret-up text-green-500 text-xs"></i>
                  <span className="text-green-500 text-[10px] font-black uppercase tracking-widest">Protocol Delta +1.2GB</span>
                </div>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-navy-50 flex items-center justify-center text-navy-600 group-hover:bg-navy-900 group-hover:text-white transition-colors shadow-inner">
                 <i className="fas fa-database text-2xl"></i>
              </div>
            </div>
            <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-xl transition-all group">
              <div>
                <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">Encrypted Nodes</p>
                <h4 className="text-3xl font-black text-navy-900 leading-none">1,240</h4>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-navy-400 text-[10px] font-black uppercase tracking-widest">Active AES-256 Clusters</span>
                </div>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 group-hover:bg-gold-600 group-hover:text-white transition-colors shadow-inner">
                 <i className="fas fa-fingerprint text-2xl"></i>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex-1 flex flex-col min-h-[350px]">
            <div className="flex items-center justify-between mb-8 shrink-0">
               <h4 className="font-black text-navy-900 text-xs uppercase tracking-widest flex items-center gap-3">
                 <i className="fas fa-wave-square text-gold-600"></i> Traffic Manifest
               </h4>
               <div className="flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-navy-900"></div>
                    <span className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Inbound</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-gold-500"></div>
                    <span className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Outbound</span>
                  </div>
               </div>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#020617" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#020617" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 'bold'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 'bold'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '10px' }}
                  />
                  <Area type="monotone" dataKey="upload" stroke="#020617" fillOpacity={1} fill="url(#colorTraffic)" strokeWidth={3} />
                  <Area type="monotone" dataKey="download" stroke="#d97706" fillOpacity={0} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col min-h-0">
          <h4 className="font-black text-navy-900 text-xs uppercase tracking-widest mb-8 shrink-0">Resource Allocation</h4>
          <div className="flex-1 min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={storageData}
                  cx="50%"
                  cy="50%"
                  innerRadius="65%"
                  outerRadius="90%"
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em]">Sync Status</p>
               <h5 className="text-xl font-black text-navy-900">100%</h5>
            </div>
          </div>
          <div className="space-y-4 mt-8 shrink-0">
             {storageData.map((s) => (
               <div key={s.name} className="flex items-center justify-between group cursor-pointer">
                 <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: s.color }}></div>
                   <span className="text-[11px] font-bold text-gray-600 group-hover:text-navy-900 transition-colors uppercase tracking-tight">{s.name}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black text-navy-900">{s.value}%</span>
                    <div className="w-16 h-1 bg-gray-100 rounded-full overflow-hidden">
                       <div className="h-full transition-all duration-1000" style={{ backgroundColor: s.color, width: `${s.value}%` }}></div>
                    </div>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
