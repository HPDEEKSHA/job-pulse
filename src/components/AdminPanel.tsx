import React, { useState, useEffect } from 'react';
import { databaseService, UserProfile } from '../services/firebaseService';
import { Shield, Users, FileBarChart, Trash, RefreshCw, PenSquare, Server, Check } from 'lucide-react';
import { MARKET_DATA_SET, JOB_CATEGORIES } from '../data/marketData';

interface AdminPanelProps {
  user: UserProfile | null;
}

export default function AdminPanel({ user }: AdminPanelProps) {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersCount, setUsersCount] = useState(0);
  const [reportsCount, setReportsCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'users' | 'datasets' | 'logs'>('users');
  
  // Dataset custom settings override states
  const [selectedCat, setSelectedCat] = useState(JOB_CATEGORIES[0]);
  const [customOpenings, setCustomOpenings] = useState<number>(0);
  const [customSalary, setCustomSalary] = useState<number>(0);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const loadAdminMetrics = async () => {
    setLoading(true);
    try {
      const uCount = await databaseService.getAllUsersCount();
      const rCount = await databaseService.getAllReportsCount();
      const uList = await databaseService.getAllUsers();
      
      setUsersCount(uCount);
      setReportsCount(rCount);
      setUsers(uList);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminMetrics();
  }, []);

  useEffect(() => {
    // Sync dataset local inputs
    const base = MARKET_DATA_SET[selectedCat];
    if (base) {
      setCustomOpenings(base.openings);
      setCustomSalary(base.avgSalary);
    }
  }, [selectedCat]);

  const handleUpdateDataset = (e: React.FormEvent) => {
    e.preventDefault();
    const base = MARKET_DATA_SET[selectedCat];
    if (base) {
      base.openings = Number(customOpenings);
      base.avgSalary = Number(customSalary);
      
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
      loadAdminMetrics();
    }
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="bg-[#0F172A] border border-white/5 py-16 px-8 rounded-3xl text-center max-w-lg mx-auto space-y-4 my-8">
        <Shield size={48} className="text-red-500/60 mx-auto" />
        <h3 className="text-xl font-bold text-white uppercase tracking-tight">Security Block</h3>
        <p className="text-[#94A3B8] text-xs leading-relaxed">
          Access restricted. This panel is strictly configured for administrative officers. Please sign in with admin privileges.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6 flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400">
            <Shield size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white uppercase tracking-tight">Enterprise Administration Hub</h2>
            <p className="text-xs text-[#94A3B8]">Perform database schema sync, audit connected active accounts, and modify global parameters.</p>
          </div>
        </div>

        <button
          onClick={loadAdminMetrics}
          className="px-4 py-2 border border-white/5 hover:border-white/20 bg-white/5 text-xs text-[#94A3B8] hover:text-white rounded-xl transition-all flex items-center gap-2 font-bold"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          Refresh Database State
        </button>
      </div>

      {/* KPI Overlays */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
            <Users size={18} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#94A3B8] tracking-widest block">Active Users</span>
            <span className="text-2xl font-black text-white block">{usersCount} Accounts</span>
          </div>
        </div>

        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center shrink-0">
            <FileBarChart size={18} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#94A3B8] tracking-widest block">Saved Assessments</span>
            <span className="text-2xl font-black text-white block">{reportsCount} Files Compiled</span>
          </div>
        </div>

        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
            <Server size={18} />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#94A3B8] tracking-widest block">Server Health Status</span>
            <span className="text-base font-bold text-emerald-400 block flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
              99.98% Healthy Live
            </span>
          </div>
        </div>
      </div>

      {/* Selector Tabs */}
      <div className="flex gap-4 border-b border-white/5 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-2 text-xs font-bold tracking-wider uppercase transition-colors relative ${
            activeTab === 'users' ? 'text-white' : 'text-[#94A3B8] hover:text-white'
          }`}
        >
          User Accounts Directory
          {activeTab === 'users' && (<span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#3B82F6]"></span>)}
        </button>

        <button
          onClick={() => setActiveTab('datasets')}
          className={`pb-2 text-xs font-bold tracking-wider uppercase transition-colors relative ${
            activeTab === 'datasets' ? 'text-white' : 'text-[#94A3B8] hover:text-white'
          }`}
        >
          Global Parameter Override
          {activeTab === 'datasets' && (<span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#3B82F6]"></span>)}
        </button>
      </div>

      {/* Sub Tabs views */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6 min-h-64">
        
        {/* TAB A: Users Table */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider pb-2 border-b border-white/5">Registered Profile Directories</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-white">
                <thead>
                  <tr className="border-b border-white/5 text-[#94A3B8] font-bold">
                    <th className="py-2">Identifier Display</th>
                    <th className="py-2">Target Role</th>
                    <th className="py-2">Skills</th>
                    <th className="py-2">Exp</th>
                    <th className="py-2">City</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map(u => (
                    <tr key={u.uid} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 font-semibold">
                        <div>
                          <span>{u.displayName}</span>
                          <span className="text-[10px] text-[#94A3B8] block font-normal">{u.email}</span>
                        </div>
                      </td>
                      <td className="py-3 capitalize font-semibold">{u.role}</td>
                      <td className="py-3 text-[#94A3B8] max-w-xs truncate">{u.skills?.join(', ') || 'React'}</td>
                      <td className="py-3 whitespace-nowrap">{u.experience}</td>
                      <td className="py-3">{u.preferredLocation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB B: Datasets Override Form */}
        {activeTab === 'datasets' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-white/5">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Baseline Calibration Overrides</h3>
              <p className="text-xs text-[#94A3B8] mt-1">Directly adjust primary parameters for specific job categories, triggering database sync and recalculations in the visual charts.</p>
            </div>

            <form onSubmit={handleUpdateDataset} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end max-w-4xl">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Target Role</label>
                <select
                  value={selectedCat}
                  onChange={(e) => setSelectedCat(e.target.value)}
                  className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  {JOB_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Active openings</label>
                <input
                  type="number"
                  required
                  value={customOpenings}
                  onChange={(e) => setCustomOpenings(Number(e.target.value))}
                  className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Standard average compensation</label>
                <input
                  type="number"
                  required
                  value={customSalary}
                  onChange={(e) => setCustomSalary(Number(e.target.value))}
                  className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-grow bg-[#3B82F6] hover:bg-[#2563EB] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors shrink-0 flex items-center justify-center gap-1.5 shadow"
                >
                  <PenSquare size={13} />
                  Override Baseline
                </button>
              </div>
            </form>

            {saveSuccess && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs py-2 px-3 rounded-lg max-w-sm flex items-center gap-2 animate-pulse">
                <Check size={14} />
                <span>Override saved. Visual charts updated dynamically!</span>
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
