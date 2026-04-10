import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const NavBar = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const displayName = user.username || 'Guest';
  const displayRole = user.role || 'User';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 flex items-center justify-between px-8">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" 
            size={18} 
          />
          <input 
            type="text" 
            placeholder="Search career resources..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-900 leading-none">{displayName}</p>
            <p className="text-xs font-medium text-slate-500 mt-1 capitalize">{displayRole.toLowerCase()}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-sm">
            {initial}
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
