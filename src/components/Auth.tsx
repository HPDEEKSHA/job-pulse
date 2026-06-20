import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Mail, Shield, MapPin, Briefcase, Award, Sparkles, LogIn } from 'lucide-react';

interface AuthProps {
  onSuccess: (profile: UserProfile) => void;
  currentProfile: UserProfile | null;
  onLogout: () => void;
}

const AVAILABLE_SKILLS_POOL = [
  'Python', 'React', 'Next.js', 'TypeScript', 'Node.js', 
  'SQL', 'AWS', 'Docker', 'Kubernetes', 'Go', 'Java', 
  'Machine Learning', 'AI Systems', 'Product Management', 'Cyber Security'
];

const LOCATIONS_POOL = [
  'Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Delhi NCR', 'Remote First'
];

export default function Auth({ onSuccess, currentProfile, onLogout }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [step, setStep] = useState(1); // 1 = Creds, 2 = Profile Onboarding
  const [errMsg, setErrMsg] = useState('');

  // Form onboarding state
  const [role, setRole] = useState('Full Stack Engineer');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(['Python', 'React']);
  const [experience, setExperience] = useState<'Entry' | 'Mid' | 'Senior' | 'Lead'>('Mid');
  const [location, setLocation] = useState('Bengaluru');

  const handleCredentialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrMsg('Please fill out all credential inputs.');
      return;
    }
    if (!isLogin && !name) {
      setErrMsg('Please enter your full name for signup.');
      return;
    }

    setErrMsg('');
    if (isLogin) {
      // Simulate quick Firebase authentication
      const mockUid = "usr-" + Math.random().toString(36).slice(2, 7);
      const simulatedProfile: UserProfile = {
        uid: mockUid,
        name: name || email.split('@')[0].toUpperCase(),
        email: email,
        role: "Software Developer",
        skills: ["React", "TypeScript", "SQL"],
        experience: "Mid",
        preferredLocation: "Bengaluru"
      };
      
      // Update server state 
      fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(simulatedProfile)
      })
      .then(res => res.json())
      .then(data => {
        onSuccess(data.user);
      })
      .catch(() => {
        onSuccess(simulatedProfile);
      });
    } else {
      // Create user: proceed to skills onboarding wizard
      setStep(2);
    }
  };

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUid = "usr-" + Math.random().toString(36).slice(2, 7);
    const newProfile: UserProfile = {
      uid: mockUid,
      name: name,
      email: email,
      role: role,
      skills: selectedSkills,
      experience: experience,
      preferredLocation: location
    };

    fetch('/api/auth/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProfile)
    })
    .then(res => res.json())
    .then(data => {
      onSuccess(data.user);
    })
    .catch(() => {
      onSuccess(newProfile);
    });
  };

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleGuestLogin = () => {
    const demoProfile: UserProfile = {
      uid: "usr-demo",
      name: "Akash Sharma",
      email: "akash@jobpulse.ai",
      role: "Full Stack Developer",
      skills: ["Python", "React", "AWS", "SQL"],
      experience: "Mid",
      preferredLocation: "Bengaluru"
    };
    onSuccess(demoProfile);
  };

  if (currentProfile) {
    return (
      <div className="bg-brand-card/60 border border-white/5 rounded-2xl p-6 text-center max-w-md mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl"></div>
        <div className="w-16 h-16 bg-brand-accent/20 text-brand-accent rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold tracking-tight text-white mb-1">{currentProfile.name}</h3>
        <p className="text-brand-subtext text-xs mb-3 flex items-center justify-center gap-1">
          <Mail className="w-3.5 h-3.5" /> {currentProfile.email}
        </p>
        <div className="grid grid-cols-2 gap-2 text-left bg-brand-bg/40 p-3 rounded-lg text-xs mb-4">
          <div>
            <span className="text-brand-subtext dark:text-gray-400 block uppercase font-bold text-[9px] tracking-wider">Target Title</span>
            <span className="text-white font-medium">{currentProfile.role}</span>
          </div>
          <div>
            <span className="text-brand-subtext dark:text-gray-400 block uppercase font-bold text-[9px] tracking-wider">Location</span>
            <span className="text-white font-medium">{currentProfile.preferredLocation}</span>
          </div>
          <div className="col-span-2 mt-2 pt-2 border-t border-white/5">
            <span className="text-brand-subtext dark:text-gray-400 block uppercase font-bold text-[9px] tracking-wider mb-1">Affiliated Skills</span>
            <div className="flex flex-wrap gap-1">
              {currentProfile.skills.map(s => (
                <span key={s} className="px-1.5 py-0.5 bg-brand-accent/10 border border-brand-accent/20 rounded-md text-[10px] text-brand-accent font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg text-xs font-semibold tracking-wide transition-all"
        >
          Sign Out of Account
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {step === 1 ? (
        <div className="bg-brand-card border border-white/5 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className="w-7 h-7 bg-brand-accent rounded-lg flex items-center justify-center">
              <div className="w-3.5 h-3.5 bg-white rounded-sm rotate-45"></div>
            </div>
            <span className="text-lg font-bold tracking-tight uppercase font-display">JobPulse Gate</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-white mb-1 text-center">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-brand-subtext text-xs text-center mb-6">
            {isLogin ? 'Access Job Market Intelligence & Roadmaps' : 'Identify skill demand gaps and plan your learning path.'}
          </p>

          {errMsg && (
            <div className="bg-red-500/15 border border-red-500/20 text-red-300 text-xs p-3 rounded-lg mb-4">
              {errMsg}
            </div>
          )}

          <form onSubmit={handleCredentialSubmit} className="space-y-4 text-xs">
            {!isLogin && (
              <div>
                <label className="block text-brand-subtext mb-2 font-medium">Your Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-brand-subtext" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Akash Sharma"
                    className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 pl-9 pr-4 text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                    required
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block text-brand-subtext mb-2 font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-4 h-4 text-brand-subtext" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 pl-9 pr-4 text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-brand-subtext mb-2 font-medium">Security Password</label>
              <div className="relative">
                <Shield className="absolute left-3 top-2.5 w-4 h-4 text-brand-subtext" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 pl-9 pr-4 text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-lg font-semibold tracking-wide transition-all shadow-lg shadow-brand-accent/15 flex items-center justify-center gap-2 mt-2"
            >
              <LogIn className="w-4 h-4" />
              {isLogin ? 'Sign In' : 'Join Next Steps'}
            </button>
          </form>

          <div className="mt-4 flex justify-between text-xs text-brand-subtext">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="hover:text-white transition-colors underline"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-white/5 flex flex-col items-center">
            <span className="text-brand-subtext/60 text-[10px] mb-3">Want immediate exploring?</span>
            <button
              onClick={handleGuestLogin}
              className="w-full py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
              Analyze as Guest Candidate
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-brand-card border border-white/5 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl"></div>

          <h2 className="text-xl font-bold tracking-tight text-white mb-1">Onboarding Wizard</h2>
          <p className="text-brand-subtext text-xs mb-6">Customize candidate parameters to optimize Gemini recommendations.</p>

          <form onSubmit={handleOnboardingSubmit} className="space-y-5 text-xs">
            <div>
              <label className="block text-brand-subtext mb-2 font-medium flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-brand-accent" />
                Target Job Title
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Data Scientist / DevOps Engineer"
                className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 px-3 text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-brand-subtext mb-2 font-medium flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-brand-accent" />
                  Experience Level
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value as any)}
                  className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 px-3 text-white focus:border-brand-accent focus:outline-none"
                >
                  <option value="Entry">Entry Level (~0-2yr)</option>
                  <option value="Mid">Mid Level (~2-5yr)</option>
                  <option value="Senior">Senior Level (~5-8yr)</option>
                  <option value="Lead">Lead / Strategy (8yr+)</option>
                </select>
              </div>
              <div>
                <label className="block text-brand-subtext mb-2 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                  Job Location
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-brand-bg border border-white/10 rounded-lg py-2 px-3 text-white focus:border-brand-accent focus:outline-none"
                >
                  {LOCATIONS_POOL.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-brand-subtext mb-2 font-medium">
                Pill Selection (Choose your current active skills)
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto bg-brand-bg/60 p-2.5 border border-white/5 rounded-lg">
                {AVAILABLE_SKILLS_POOL.map(sk => {
                  const hasSkill = selectedSkills.includes(sk);
                  return (
                    <button
                      type="button"
                      key={sk}
                      onClick={() => toggleSkill(sk)}
                      className={`px-2 py-1 rounded-md text-[10px] font-medium border transition-all ${
                        hasSkill
                          ? 'bg-brand-accent/20 border-brand-accent text-white'
                          : 'bg-brand-bg border-white/5 text-brand-subtext hover:border-white/20'
                      }`}
                    >
                      {sk}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-2 bg-transparent hover:bg-white/5 text-brand-subtext border border-white/10 rounded-lg font-semibold tracking-wide transition-all"
              >
                Go Back
              </button>
              <button
                type="submit"
                className="w-2/3 py-2 bg-brand-accent hover:bg-brand-accent/90 text-white rounded-lg font-semibold tracking-wide transition-all shadow-lg shadow-brand-accent/20"
              >
                Register Credentials
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
