import { TrendingUp, Award, Map, DollarSign, ArrowRight, ShieldCheck, HelpCircle, GraduationCap } from 'lucide-react';

interface LandingPageProps {
  onStartExploring: () => void;
  onLoginClick: () => void;
}

export default function LandingPage({ onStartExploring, onLoginClick }: LandingPageProps) {
  return (
    <div className="space-y-16 animate-in fade-in duration-500 pb-16">
      
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-6 pt-8">
        <div className="inline-flex items-center gap-2 bg-[#3B82F6]/10 border border-[#3B82F6]/20 py-1.5 px-4 rounded-full text-xs text-[#3B82F6] font-bold tracking-wide uppercase animate-pulse">
          ⚡ Dual Mode AI Intelligence Engine Configured
        </div>
        
        <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tighter text-white">
          Decode the Job Market. <br />
          <span className="bg-gradient-to-r from-[#3B82F6] to-cyan-400 bg-clip-text text-transparent">
            Master Your Career.
          </span>
        </h1>
        
        <p className="text-[#94A3B8] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Gain powerful insights into salary benchmarks, in-demand technical skills, active region hiring weights, and personalized learning roadmaps through AI-powered market intelligence.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <button
            id="btn-landing-explore"
            onClick={onStartExploring}
            className="px-8 py-3.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold rounded-xl shadow-xl shadow-[#3B82F6]/20 transition-all hover:scale-[1.02] flex items-center gap-2 text-sm"
          >
            Explore Dashboard
            <ArrowRight size={16} />
          </button>
          
          <button
            id="btn-landing-profile"
            onClick={onLoginClick}
            className="px-8 py-3.5 border border-white/5 bg-[#0F172A] hover:bg-white/5 text-white font-semibold rounded-xl transition-colors text-sm"
          >
            Create Career Profile
          </button>
        </div>

        {/* Small Trust indicator */}
        <div className="pt-4 text-xs text-[#94A3B8] flex justify-center items-center gap-4">
          <span className="flex items-center gap-1">✅ Real-time Database</span>
          <span className="flex items-center gap-1">🤖 Gemini-2.5-Flash</span>
          <span className="flex items-center gap-1">🔒 Secure OAuth</span>
        </div>
      </div>

      {/* Mini Interactive Preview Graphic */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6 shadow-2xl relative overflow-hidden max-w-4xl mx-auto">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/5 rounded-full blur-3xl"></div>
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
            <span className="text-xs font-mono text-[#94A3B8] ml-2">jobpulse-live-intelligence-preview.json</span>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono font-semibold">● ACTIVE ANALYZER</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#020817] p-4 rounded-2xl border border-white/5">
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider block mb-1">Openings Tracked</span>
            <div className="text-xl md:text-2xl font-black text-white">12,847</div>
            <span className="text-[10px] text-emerald-400 block mt-1">+12.4% vs last mo.</span>
          </div>
          <div className="bg-[#020817] p-4 rounded-2xl border border-white/5">
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider block mb-1">Avg Base Salary</span>
            <div className="text-xl md:text-2xl font-black text-[#3B82F6]">₹10.54L</div>
            <span className="text-[10px] text-emerald-400 block mt-1">↑ Consistent Upward</span>
          </div>
          <div className="bg-[#020817] p-4 rounded-2xl border border-white/5">
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider block mb-1">Top Skills Identified</span>
            <div className="text-xl md:text-2xl font-black text-white">120</div>
            <span className="text-[10px] text-indigo-400 block mt-1">High Tech Denseness</span>
          </div>
          <div className="bg-[#020817] p-4 rounded-2xl border border-white/5">
            <span className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-wider block mb-1">Hiring Tech Clusters</span>
            <div className="text-xl md:text-2xl font-black text-white">342+</div>
            <span className="text-[10px] text-emerald-400 block mt-1">Active Enterprise</span>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">The Market Conundrum</h2>
          <p className="text-[#94A3B8] text-xs mt-1">
            Understanding fair market metrics is plagued by critical informational blockages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-[#0F172A] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-[#3B82F6]/30 transition-all text-left">
            <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center mb-4 text-red-400">
              <DollarSign size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Salary Opacity</h3>
            <p className="text-[#94A3B8] text-xs leading-relaxed">
              Compensation standards remain intentionally hidden. Staff and engineering candidates struggle to gather correct, transparent base benchmarks across categories.
            </p>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-[#3B82F6]/30 transition-all text-left">
            <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 text-yellow-400">
              <HelpCircle size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Skill Confusion</h3>
            <p className="text-[#94A3B8] text-xs leading-relaxed">
              Industrial technology sets transition rapidly. Engineers and self-taught learners are left confused about which skill bundles command maximum hiring weight.
            </p>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-[#3B82F6]/30 transition-all text-left">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 text-blue-400">
              <Map size={20} />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Regional Variances</h3>
            <p className="text-[#94A3B8] text-xs leading-relaxed">
              Opportunities are heavily clustered. Salary levels and growth momentum vary drastically depending on the target city and corporate development ecosystem.
            </p>
          </div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="space-y-8 bg-[#0F172A]/30 border border-white/5 py-12 px-6 rounded-3xl max-w-5xl mx-auto">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">Four Insights. One Smarter Career.</h2>
          <p className="text-[#94A3B8] text-xs mt-1">
            JobPulse delivers objective, telemetry-backed intelligence categorized to clarify your trajectory
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl flex gap-4">
            <div className="text-[#3B82F6] mt-1"><TrendingUp size={22} /></div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Market Trend Analysis</h4>
              <p className="text-[#94A3B8] text-xs">Examine longitudinal hiring metrics, openings volume changes, and specific category growth indices over multiple quarters.</p>
            </div>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl flex gap-4">
            <div className="text-emerald-400 mt-1"><DollarSign size={22} /></div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Salary Intelligence</h4>
              <p className="text-[#94A3B8] text-xs">Explore refined compensation percentiles ranging from entry up to staff lead, preventing low-ball recruiter negotiations.</p>
            </div>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl flex gap-4">
            <div className="text-indigo-400 mt-1"><Award size={22} /></div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Skill Demand Analysis</h4>
              <p className="text-[#94A3B8] text-xs">Identify specific core-technologies and framework densities requested across active real-time hiring descriptions.</p>
            </div>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl flex gap-4">
            <div className="text-purple-400 mt-1"><Map size={22} /></div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Regional Opportunity Highlights</h4>
              <p className="text-[#94A3B8] text-xs">Uncover geographically high-yield job locations, identifying cities with maximum opportunities and regional cost advantages.</p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">Operational Methodology</h2>
          <p className="text-[#94A3B8] text-xs mt-1">
            Standard workflow to map career goals with high-fidelity, data-driven predictions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto relative">
          
          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl relative text-left">
            <div className="absolute top-4 right-4 text-3xl font-black text-white/5">01</div>
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center font-bold text-xs mb-3">1</div>
            <h4 className="text-sm font-bold text-white mb-1.5">Select Job Segment</h4>
            <p className="text-[#94A3B8] text-xs leading-relaxed">Choose software sectors like Software Engineer, AI Developer, cyber protector, or Product Lead.</p>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl relative text-left">
            <div className="absolute top-4 right-4 text-3xl font-black text-white/5">02</div>
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center font-bold text-xs mb-3">2</div>
            <h4 className="text-sm font-bold text-white mb-1.5">Configure Region</h4>
            <p className="text-[#94A3B8] text-xs leading-relaxed">Pinpoint local cities: Bengaluru, Hyderabad, Chennai, or Mumbai NCR clusters.</p>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl relative text-left">
            <div className="absolute top-4 right-4 text-3xl font-black text-white/5">03</div>
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center font-bold text-xs mb-3">3</div>
            <h4 className="text-sm font-bold text-white mb-1.5">Run Intelligence Match</h4>
            <p className="text-[#94A3B8] text-xs leading-relaxed">Compute salary ranges and compare skills using secure, server-side Gemini prompt engines.</p>
          </div>

          <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl relative text-left">
            <div className="absolute top-4 right-4 text-3xl font-black text-white/5">04</div>
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] flex items-center justify-center font-bold text-xs mb-3">4</div>
            <h4 className="text-sm font-bold text-white mb-1.5">Access Premium Intel</h4>
            <p className="text-[#94A3B8] text-xs leading-relaxed">Inspect horizontal skill bars, download detailed CSV data sheets, or trace step-by-step roadmap paths.</p>
          </div>

        </div>
      </div>

    </div>
  );
}
