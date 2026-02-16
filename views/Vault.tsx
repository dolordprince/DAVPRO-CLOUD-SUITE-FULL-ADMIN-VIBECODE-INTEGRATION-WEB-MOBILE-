
import React, { useState, useRef } from 'react';
import { User, FileData } from '../types';
import { geminiService } from '../services/geminiService';

const MOCK_FILES: FileData[] = [
  { id: '1', name: 'Identity_Verification.pdf', size: 1.2 * 1024 * 1024, type: 'PDF', lastModified: '2024-05-15', ownerId: 'default', encryptionStatus: 'AES-256' },
];

interface VaultProps {
  user: User;
}

const Vault: React.FC<VaultProps> = ({ user }) => {
  const [files, setFiles] = useState<FileData[]>(MOCK_FILES);
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Users see ONLY their own files. Admin sees everything.
  const accessibleFiles = user.role === 'admin' 
    ? files 
    : files.filter(f => f.ownerId === user.id || f.ownerId === 'default');

  const filteredFiles = accessibleFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAiLoading(true);
    setAiResponse('');
    
    const fileNames = filteredFiles.map(f => f.name);
    const response = await geminiService.analyzeFiles(fileNames, query);
    
    setAiResponse(response);
    setIsAiLoading(false);
    setQuery('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // SaaS Role Restriction: Upload Limit 50MB
    const MAX_UPLOAD_SIZE = 50 * 1024 * 1024;
    if (file.size > MAX_UPLOAD_SIZE) {
      alert("SECURITY REJECTION: Resource exceeds the 50MB allocation protocol.");
      return;
    }

    setIsUploading(true);
    setTimeout(() => {
      const newFile: FileData = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.name.split('.').pop()?.toUpperCase() || 'DATA',
        lastModified: new Date().toISOString().split('T')[0],
        ownerId: user.id,
        encryptionStatus: 'AES-256'
      };
      setFiles(prev => [newFile, ...prev]);
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 1200);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`SHRED PROTOCOL: Permanently erase ${name}?`)) {
      setFiles(prev => prev.filter(f => f.id !== id));
    }
  };

  const handleRename = (id: string, oldName: string) => {
    const newName = prompt("New Identifier:", oldName);
    if (newName && newName !== oldName) {
      setFiles(prev => prev.map(f => f.id === id ? { ...f, name: newName } : f));
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="p-8 h-full flex flex-col gap-8 bg-gray-50 min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex items-center gap-2 text-[10px] font-black text-navy-400 uppercase tracking-widest mb-2">
            <i className="fas fa-vault"></i>
            <span>Resource Storage</span>
            <i className="fas fa-chevron-right text-[8px]"></i>
            <span className="text-navy-900">Personal Vault</span>
          </nav>
          <h1 className="text-3xl font-black text-navy-900 tracking-tight uppercase leading-none">Secure Repository</h1>
          <p className="text-gray-500 mt-2 text-sm">Owner-restricted access active. AES-256 encryption enabled.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-navy-900 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Filter resources..."
              className="pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-navy-900/5 transition w-72 shadow-sm text-sm font-bold"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="bg-navy-900 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-navy-800 transition shadow-xl flex items-center gap-2 active:scale-95 disabled:opacity-50"
          >
             {isUploading ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-upload"></i>}
             {isUploading ? 'Encrypting...' : 'Sync New File'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-8 border-b border-gray-100 flex items-center justify-between bg-gray-50/30">
             <div className="flex items-center gap-3">
               <h3 className="font-black text-navy-900 uppercase tracking-widest text-xs">Resource Manifest</h3>
               {user.role === 'admin' && (
                 <span className="px-2.5 py-1 rounded-full bg-gold-600 text-white text-[8px] font-black uppercase tracking-widest">Global Admin Override</span>
               )}
             </div>
             <div className="text-[10px] font-black text-navy-400 uppercase">
                Usage: {(user.storageUsed / 1024**2).toFixed(2)} MB / {(user.storageLimit / 1024**2).toFixed(2)} MB
             </div>
          </div>
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">
                  <th className="px-8 py-5">Entity Name</th>
                  <th className="px-8 py-5">Allocation</th>
                  <th className="px-8 py-5">Security</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredFiles.map((file) => (
                  <tr key={file.id} className="group hover:bg-navy-50/20 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-navy-900">
                          <i className={`fas ${file.type === 'PDF' ? 'fa-file-pdf' : 'fa-file'} text-xl`}></i>
                        </div>
                        <div>
                          <p className="text-sm font-black text-navy-900 leading-none mb-1.5">{file.name}</p>
                          <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest">Sync: {file.lastModified}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-xs font-black text-navy-400">{formatSize(file.size)}</td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-[10px] font-black uppercase text-navy-700 tracking-tight">{file.encryptionStatus}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <button onClick={() => handleRename(file.id, file.name)} className="w-8 h-8 rounded-lg text-navy-300 hover:text-navy-900 transition flex items-center justify-center">
                          <i className="fas fa-edit text-[10px]"></i>
                        </button>
                        <button onClick={() => handleDelete(file.id, file.name)} className="w-8 h-8 rounded-lg text-navy-300 hover:text-red-600 transition flex items-center justify-center">
                          <i className="fas fa-trash-can text-[10px]"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-navy-900 rounded-[2.5rem] shadow-2xl flex flex-col text-white overflow-hidden border border-navy-800">
          <div className="p-8 bg-navy-950 border-b border-navy-800 flex items-center gap-5 relative overflow-hidden shrink-0">
             <div className="absolute -right-4 -top-4 w-32 h-32 bg-gold-600/10 rounded-full blur-3xl"></div>
             <div className="w-12 h-12 rounded-2xl bg-gold-600 flex items-center justify-center shadow-2xl z-10">
                <i className="fas fa-robot text-white text-xl"></i>
             </div>
             <div className="z-10">
               <h3 className="font-black tracking-tight leading-none uppercase text-sm">Vault Intel</h3>
               <p className="text-[9px] text-gold-500 uppercase font-black tracking-widest mt-1.5">Neural Analysis Active</p>
             </div>
          </div>

          <div className="flex-1 p-8 overflow-y-auto space-y-6">
            {aiResponse ? (
              <div className="bg-navy-800/40 rounded-3xl p-6 border-l-4 border-gold-600 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-sm leading-relaxed text-navy-50 font-medium">{aiResponse}</p>
              </div>
            ) : (
              <div className="text-center py-20 px-4 opacity-50">
                <i className="fas fa-wand-magic-sparkles text-3xl text-navy-700 mb-6 block"></i>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] mb-4">Neural Analytics</h4>
                <p className="text-xs text-navy-500 italic leading-relaxed">"Ask about resource contents, request summaries, or check node security protocols."</p>
              </div>
            )}
            {isAiLoading && (
              <div className="flex items-center justify-center gap-4">
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-gold-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gold-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gold-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleAiAsk} className="p-8 bg-navy-950 border-t border-navy-800">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Query repository..."
                className="w-full bg-navy-900 border border-navy-700 rounded-2xl py-4 pl-6 pr-14 text-sm font-bold focus:ring-4 focus:ring-gold-600/10 focus:border-gold-600 transition outline-none"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={isAiLoading}
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-gold-600 flex items-center justify-center hover:bg-gold-500 transition shadow-xl disabled:opacity-50"
                disabled={!query.trim() || isAiLoading}
              >
                <i className="fas fa-arrow-right text-sm"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Vault;
