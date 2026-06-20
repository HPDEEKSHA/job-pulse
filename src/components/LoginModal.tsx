import React, { useState } from 'react';
import { authService, UserProfile } from '../services/firebaseService';
import { X, Lock, Mail, User, Briefcase, MapPin, Sparkles, Check } from 'lucide-react';
import { JOB_CATEGORIES } from '../data/marketData';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export default function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState(JOB_CATEGORIES[0]);
  const [experience, setExperience] = useState('Mid Level');
  const [preferredLocation, setPreferredLocation] = useState('Bengaluru');
  const [skillsCsv, setSkillsCsv] = useState('React, Python, SQL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let user: UserProfile;
      if (isSignUp) {
        const skillsList = skillsCsv
          .split(',')
          .map(s => s.trim())
          .filter(s => s.length > 0);

        user = await authService.signUp(
          email, 
          password, 
          displayName || email.split('@')[0], 
          role, 
          skillsList, 
          experience, 
          preferredLocation
        );
      } else {
        user = await authService.signIn(email, password);
      }
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'An authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const user = await authService.signInGoogle();
      onSuccess(user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate via Google Auth.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#020817]/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#0F172A] border border-white/5 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-[#3B82F6]/20 to-purple-600/10 p-6 border-b border-white/5 relative">
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-[#94A3B8] hover:text-white transition-colors p-1.5 hover:bg-white/5 rounded-full"
          >
            <X size={18} />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#3B82F6] rounded-xl flex items-center justify-center shadow-lg shadow-[#3B82F6]/20">
              <Sparkles className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {isSignUp ? 'Join JobPulse SaaS' : 'Welcome Back'}
              </h2>
              <p className="text-[#94A3B8] text-xs">
                {isSignUp ? 'Establish your premium intelligence profile' : 'Sign in to access real-time job metrics'}
              </p>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs py-2.5 px-3 rounded-xl">
              {error}
            </div>
          )}

          {/* SIMULATED CREDENTIALS TIP */}
          {!isSignUp && (
            <div className="bg-blue-500/5 border border-blue-500/10 text-[#94A3B8] p-2.5 rounded-xl text-[11px] flex items-start gap-2">
              <span className="text-[#3B82F6] font-bold">💡 Tip:</span>
              <div>
                Use <code className="text-white font-mono">admin@jobpulse.io</code> or <code className="text-white font-mono">user@jobpulse.io</code> with password <code className="text-white font-mono">password123</code> for rapid instant login!
              </div>
            </div>
          )}

          {isSignUp && (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Display Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 text-[#94A3B8]" size={16} />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-[#020817] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#3B82F6] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Target Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6] transition-colors"
                  >
                    {JOB_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Experience Level</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#3B82F6] transition-colors"
                  >
                    <option value="Entry Level">Entry Level</option>
                    <option value="Mid Level">Mid Level</option>
                    <option value="Senior Level">Senior Level</option>
                    <option value="Lead Level">Lead Level</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Preferred City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-[#94A3B8]" size={14} />
                    <input
                      type="text"
                      placeholder="e.g. Bengaluru"
                      value={preferredLocation}
                      onChange={(e) => setPreferredLocation(e.target.value)}
                      className="w-full bg-[#020817] border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Your Skills (CSV)</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-3 text-[#94A3B8]" size={14} />
                    <input
                      type="text"
                      placeholder="React, Java, AWS"
                      value={skillsCsv}
                      onChange={(e) => setSkillsCsv(e.target.value)}
                      className="w-full bg-[#020817] border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 text-[#94A3B8]" size={16} />
              <input
                type="email"
                required
                placeholder="jane@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#020817] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#3B82F6] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold tracking-widest text-[#94A3B8] block mb-1">Account Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 text-[#94A3B8]" size={16} />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#020817] border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#3B82F6] transition-colors"
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3B82F6] hover:bg-[#2563EB] disabled:bg-[#3B82F6]/50 text-white font-semibold text-sm py-3 rounded-xl transition-colors shadow-lg shadow-[#3B82F6]/25 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? 'Processing Workspace...' : (isSignUp ? 'Configure Profile & Start' : 'Login Secure Session')}
          </button>

          {/* Divider */}
          <div className="relative my-4 flex items-center">
            <div className="flex-1 border-t border-white/5"></div>
            <span className="px-3 text-[10px] text-[#94A3B8] uppercase font-bold tracking-widest bg-[#0F172A]">Or connect with</span>
            <div className="flex-1 border-t border-white/5"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full border border-white/5 bg-[#020817] hover:bg-[#0F172A] text-white font-medium text-xs py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            Connect using Google Account
          </button>

          {/* Toggle */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-[#3B82F6] hover:underline"
            >
              {isSignUp ? 'Already an active member? Sign in instead' : "New to JobPulse? Create full credential profile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
