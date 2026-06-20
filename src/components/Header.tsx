import { UserProfile } from '../services/firebaseService';
import { LogOut, User, Activity, Bot, Database, Download } from 'lucide-react';

interface HeaderProps {
  user: UserProfile | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export default function Header({ user, activeTab, setActiveTab, onLoginClick, onLogoutClick }: HeaderProps) {
  return (
    <nav id="header-nav" className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('landing')}>
        <div className="w-9 h-9 bg-[#3B82F6] rounded-xl flex items-center justify-center shadow-lg shadow-[#3B82F6]/20">
          <div className="w-4 h-4 bg-white rounded-md rotate-45 transition-transform hover:rotate-90 duration-500"></div>
        </div>
        <div>
          <span className="text-xl font-extrabold tracking-tighter text-white uppercase block">JobPulse</span>
          <span className="text-[9px] text-[#3B82F6] font-bold tracking-widest uppercase block -mt-1">Market Intel</span>
        </div>
      </div>
      
      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#94A3B8]">
        <button 
          id="btn-nav-insights"
          onClick={() => setActiveTab('dashboard')} 
          className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all ${
            activeTab === 'dashboard' ? 'text-white font-bold bg-white/5' : 'hover:text-white'
          }`}
        >
          <Activity size={14} className={activeTab === 'dashboard' ? 'text-[#3B82F6]' : ''} />
          Market Intelligence
        </button>
        <button 
          id="btn-nav-ai"
          onClick={() => setActiveTab('ai')} 
          className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all ${
            activeTab === 'ai' ? 'text-white font-bold bg-white/5' : 'hover:text-white'
          }`}
        >
          <Bot size={14} className={activeTab === 'ai' ? 'text-[#3B82F6]' : ''} />
          AI Workspace
        </button>
        <button 
          id="btn-nav-reports"
          onClick={() => setActiveTab('reports')} 
          className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all ${
            activeTab === 'reports' ? 'text-white font-bold bg-white/5' : 'hover:text-white'
          }`}
        >
          <Download size={14} className={activeTab === 'reports' ? 'text-[#3B82F6]' : ''} />
          Reports
        </button>
        
        {user?.isAdmin && (
          <button 
            id="btn-nav-admin"
            onClick={() => setActiveTab('admin')} 
            className={`flex items-center gap-1.5 py-1 px-1.5 rounded-lg transition-all text-xs font-semibold ${
              activeTab === 'admin' ? 'text-[#3B82F6] bg-[#3B82F6]/10' : 'text-purple-400 hover:text-purple-300'
            }`}
          >
            <Database size={13} />
            Admin Panel
          </button>
        )}
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <span className="text-xs font-bold text-white block">{user.displayName || user.email?.split('@')[0]}</span>
              <span className="text-[9px] text-[#94A3B8] block capitalize bg-white/5 px-2 py-0.5 rounded-md mt-0.5">
                {user.role} ({user.experience.replace(' Level', '')})
              </span>
            </div>
            <div className="w-9 h-9 bg-gradient-to-tr from-[#0F172A] to-[#1E293B] border border-white/10 rounded-full flex items-center justify-center text-white text-xs font-bold relative group">
              <User size={14} className="text-[#3B82F6]" />
              <div className="absolute right-0 top-full mt-2 w-48 bg-[#0F172A] border border-white/5 rounded-2xl p-2 hidden group-hover:block shadow-xl z-50">
                <div className="px-3 py-2 border-b border-white/5 text-[10px] text-[#94A3B8] font-semibold text-left">
                  Skills: {user.skills?.join(', ') || 'None Added'}
                </div>
                <button
                  id="btn-logout-hidden"
                  onClick={onLogoutClick}
                  className="w-full flex items-center gap-2 p-2 text-xs text-red-400 hover:bg-white/5 rounded-xl transition-colors text-left font-semibold mt-1"
                >
                  <LogOut size={12} />
                  Log Out Session
                </button>
              </div>
            </div>
            
            <button
              id="btn-logout"
              onClick={onLogoutClick}
              className="p-2 border border-white/5 hover:border-red-500/20 hover:bg-red-500/5 text-[#94A3B8] hover:text-red-400 rounded-xl transition-all"
              title="Logout session"
            >
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button 
              id="btn-login"
              onClick={onLoginClick} 
              className="px-4 py-2 text-xs text-[#94A3B8] hover:text-white transition-colors font-semibold"
            >
              Log In
            </button>
            <button 
              id="btn-explore-now"
              onClick={() => {
                onLoginClick(); // Simply toggle Login so they can establish profile or use pre-configured details
              }} 
              className="px-5 py-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-full text-xs font-bold shadow-lg shadow-[#3B82F6]/20 transition-all hover:-translate-y-0.5"
            >
              Explore Insights
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
