import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Award, Star, ListChecks, CheckCircle2, AlertTriangle, 
  HelpCircle, RefreshCw, Layers, ShieldCheck, Cpu, Send, Clipboard 
} from 'lucide-react';
import { UserProfile } from '../types';

interface AIPanelProps {
  userProfile: UserProfile | null;
}

export default function AIPanel({ userProfile }: AIPanelProps) {
  const [activeTab, setActiveTab] = useState<'insights' | 'gap' | 'resume' | 'future'>('insights');
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState('');

  // 1. Insights tab state
  const [insights, setInsights] = useState<any[]>([]);

  // 2. Skill Gap tab state
  const [gapScore, setGapScore] = useState(72);
  const [matchingSkills, setMatchingSkills] = useState<string[]>([]);
  const [gaps, setGaps] = useState<any[]>([]);

  // 3. Resume Optimization state
  const [resumeText, setResumeText] = useState('Responsible for writing backend APIs in Python and working on databases.');
  const [recommendations, setRecommendations] = useState<any[]>([]);

  // 4. Future Predictions State
  const [predictions, setPredictions] = useState<any[]>([]);

  // Fetch initial profile-aware intelligence
  const fetchInsights = () => {
    setLoading(true);
    setResultMsg('');
    fetch('/api/ai/career-insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userProfile })
    })
    .then(res => res.json())
    .then(data => {
      setInsights(data.insights || []);
    })
    .catch(err => {
      console.error(err);
      setResultMsg('Service connectivity error occurred fetching insight telemetry.');
    })
    .finally(() => {
      setLoading(false);
    });
  };

  const fetchSkillGap = () => {
    setLoading(true);
    setResultMsg('');
    fetch('/api/ai/skill-gap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userProfile })
    })
    .then(res => res.json())
    .then(data => {
      setGapScore(data.score || 72);
      setMatchingSkills(data.matchingSkills || []);
      setGaps(data.gaps || []);
    })
    .catch(err => {
      console.error(err);
    })
    .finally(() => {
      setLoading(false);
    });
  };

  const optimizeResume = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResultMsg('');
    fetch('/api/ai/resume-recommendations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userProfile, resumeText })
    })
    .then(res => res.json())
    .then(data => {
      setRecommendations(data.recommendations || []);
      setResultMsg('Credentials optimized safely based on current industry benchmarks.');
    })
    .catch(err => {
      console.error(err);
      setResultMsg('Failed to process text parser.');
    })
    .finally(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchInsights();
    fetchSkillGap();
    // Pre-populate future predictions
    setPredictions([
      { year: '2026', technology: 'Agentic Workflow Integrators', driver: 'Autonomous APIs executing corporate compliance tasks safely', confidenceLevel: 94 },
      { year: '2027', technology: 'Edge Computing Micro-Orchestrators', driver: 'Transitioning cluster loads to ultra-low latency localized nodes', confidenceLevel: 88 },
      { year: '2027', technology: 'Post-Quantum Cryptography APIs', driver: 'Securing active user database tables to quantum-resistant indices', confidenceLevel: 75 },
      { year: '2028', technology: 'Self-Organizing API Mesh Networks', driver: 'Declarative data routing across hybrid servers and multiple clouds', confidenceLevel: 82 }
    ]);
  }, [userProfile]);

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h2 className="text-2xl font-bold font-display text-white flex items-center gap-1.5">
            <Sparkles className="w-6 h-6 text-brand-accent animate-pulse" />
            Gemini AI Career recommendation Engine
          </h2>
          <p className="text-brand-subtext text-xs mt-1">
            Leveraging server-side model integrations to perform profile audits, trace skill gaps, and optimize CV statements.
          </p>
        </div>
        <button
          onClick={() => {
            if (activeTab === 'insights') fetchInsights();
            else if (activeTab === 'gap') fetchSkillGap();
          }}
          className="mt-4 sm:mt-0 py-2 px-3.5 bg-brand-card hover:bg-white/5 border border-white/5 rounded-xl text-xs font-semibold text-brand-accent flex items-center gap-1.5 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Recalculate AI Scores
        </button>
      </div>

      {/* AI workspaces navigation */}
      <div className="flex flex-nowrap overflow-x-auto gap-2 bg-brand-card/30 p-1.5 rounded-xl border border-white/5 max-w-full">
        {[
          { tabClass: 'insights', label: '1. Strategic Alerts', desc: 'Career Insights' },
          { tabClass: 'gap', label: '2. Skill Diagnoses', desc: 'Gap Analyser' },
          { tabClass: 'resume', label: '3. CV Phrasing Tuner', desc: 'Resume Optimizer' },
          { tabClass: 'future', label: '4. Future Forecasts', desc: 'Technology Predictions' }
        ].map(tb => (
          <button
            key={tb.tabClass}
            onClick={() => setActiveTab(tb.tabClass as any)}
            className={`py-2 px-4 rounded-lg text-xs font-semibold text-left transition-all shrink-0 cursor-pointer ${
              activeTab === tb.tabClass
                ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/25'
                : 'bg-brand-card/50 text-brand-subtext hover:bg-white/5'
            }`}
          >
            <span className="block font-bold text-[10px] opacity-75">{tb.label}</span>
            <span className="block text-xs font-medium">{tb.desc}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Workspace Display Area */}
        <div className="lg:col-span-8">
          {loading ? (
            <div className="bg-brand-card border border-white/5 rounded-2xl p-16 text-center space-y-4">
              <RefreshCw className="w-8 h-8 text-brand-accent animate-spin mx-auto" />
              <p className="text-white font-bold">Querying Gemini AI Pipelines...</p>
              <p className="text-xs text-brand-subtext">Evaluating professional profile against active Indian technology hiring indices.</p>
            </div>
          ) : (
            <>
              {/* TAB 1: INSIGHTS COACH */}
              {activeTab === 'insights' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider block">Strategic Hiring Alerts</h3>
                    <p className="text-brand-subtext text-xs leading-relaxed">
                      Recommendations formulated for <span className="text-white font-semibold">{userProfile?.name || 'Guest User'}</span> based on current expertise in <span className="text-brand-accent font-semibold">{userProfile?.preferredLocation || 'Bengaluru'}</span>.
                    </p>

                    <div className="space-y-4 pt-2">
                      {insights.map((ins, idx) => {
                        const isUrgent = ins.priority === 'Urgent';
                        return (
                          <div key={idx} className="bg-brand-bg/40 border border-white/5 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-start relative overflow-hidden">
                            <span className={`absolute left-0 top-0 bottom-0 w-1 ${isUrgent ? 'bg-red-500' : 'bg-brand-accent'}`}></span>
                            <div className="shrink-0 pt-0.5">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase ${isUrgent ? 'bg-red-500/25 text-red-400' : 'bg-brand-accent/20 text-brand-accent'}`}>
                                {ins.priority} Priority
                              </span>
                            </div>
                            <div className="space-y-1">
                              <span className="font-bold text-white text-xs block">{ins.heading}</span>
                              <p className="text-brand-subtext text-xs leading-relaxed">{ins.concept}</p>
                              <div className="mt-2 pl-3 border-l border-brand-accent/20">
                                <span className="text-brand-accent font-bold text-[10px] block uppercase font-mono">Actionable Step:</span>
                                <span className="text-white text-[11px] block mt-0.5">{ins.actionableStep}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: SKILL GAP ANALYSER */}
              {activeTab === 'gap' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                      <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider block">Skill Maturity Matrix</h3>
                        <p className="text-brand-subtext text-xs mt-0.5">Diagnosing competence match indicators against leading enterprise demands.</p>
                      </div>
                      <div className="text-right">
                        <span className="text-emerald-400 font-bold text-lg block">{gapScore}% Score</span>
                        <span className="text-[9px] text-brand-subtext block uppercase font-mono">Match grade</span>
                      </div>
                    </div>

                    {/* Simple dynamic bar visualization */}
                    <div className="space-y-1.5 bg-brand-bg/40 p-4 border border-white/5 rounded-xl">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-brand-subtext">Overall Skills Match Maturity</span>
                        <span className="text-white">{gapScore}% matched</span>
                      </div>
                      <div className="h-2 w-full bg-brand-card rounded-full overflow-hidden">
                        <div className="h-full bg-brand-accent rounded-full" style={{ width: `${gapScore}%` }}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-2.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          Validated Assets
                        </h4>
                        <div className="flex flex-wrap gap-1.5 bg-brand-bg/25 p-3 rounded-xl border border-white/5 min-h-[140px]">
                          {matchingSkills.map((sk, idx) => (
                            <span key={idx} className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs font-medium text-emerald-400">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-2.5 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-yellow-500" />
                          Identified Competency Gaps
                        </h4>
                        <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                          {gaps.map((gp, idx) => (
                            <div key={idx} className="bg-brand-bg/40 border border-white/5 rounded-xl p-3 text-xs space-y-1">
                              <div className="flex justify-between font-semibold">
                                <span className="text-white">{gp.missingSkill}</span>
                                <span className="text-yellow-500 text-[10px]">{gp.impact} Impact</span>
                              </div>
                              <p className="text-brand-subtext text-[10px] leading-relaxed">
                                <span className="font-mono text-brand-accent font-bold">Suggested Remedy: </span>
                                {gp.remedy}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: RESUME PHRASING TUNER */}
              {activeTab === 'resume' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider block">CV Phrasing Metric Optimizer</h3>
                    <p className="text-brand-subtext text-xs leading-relaxed">
                      Passive wording results in lost recruitment screening opportunities. Provide a sentence detailing project activity, and Gemini AI will translate it into a metrics-oriented achievement.
                    </p>

                    {resultMsg && (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs p-3 rounded-xl leading-relaxed">
                        {resultMsg}
                      </div>
                    )}

                    <form onSubmit={optimizeResume} className="space-y-4.5">
                      <div>
                        <label className="text-brand-subtext text-[10px] uppercase font-bold tracking-wider block mb-1.5">CV Draft Sentence Phrase</label>
                        <div className="relative">
                          <Clipboard className="absolute left-3.5 top-3.5 w-4 f-4 text-brand-subtext" />
                          <textarea
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            placeholder="Responsible for database setup and checking code entries."
                            className="w-full bg-brand-bg border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none min-h-[90px]"
                            required
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="py-2.5 px-5 bg-brand-accent text-white rounded-xl text-xs font-bold hover:bg-brand-accent/90 transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Compile Metric Phrase
                      </button>
                    </form>

                    {/* Results lists */}
                    {recommendations.length > 0 && (
                      <div className="pt-4 border-t border-white/5 space-y-4">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 block">Optimized equivalents generated</span>
                        <div className="space-y-3">
                          {recommendations.map((rec, idx) => (
                            <div key={idx} className="bg-brand-bg/40 border border-white/5 rounded-xl p-4.5 text-xs space-y-2">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-red-400 font-mono block">Before Draft:</span>
                                <p className="text-brand-subtext italic mt-0.5">"{rec.before}"</p>
                              </div>
                              <div className="pt-2 border-t border-white/5">
                                <span className="text-[10px] uppercase font-bold text-emerald-400 font-mono block">Optimized Equivalent:</span>
                                <p className="text-white font-medium mt-0.5">"{rec.after}"</p>
                              </div>
                              <div className="bg-brand-bg p-2.5 border border-white/5 rounded-lg text-[10px] text-brand-subtext leading-relaxed">
                                <span className="font-bold text-slate-300">Recruiter Rationale: </span>
                                {rec.reason}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: FUTURE OUTLOOKS */}
              {activeTab === 'future' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-4">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider block">5-Year Technology Horizons Predictions</h3>
                    <p className="text-brand-subtext text-xs leading-relaxed">
                      Emerging vectors expected to register massive indexing activity across systems and enterprise architectures. Focus planning coordinates accordingly.
                    </p>

                    <div className="space-y-3 pt-2">
                      {predictions.map((pred, i) => (
                        <div key={i} className="bg-brand-bg/40 border border-white/5 rounded-xl p-3.5 flex justify-between items-center text-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] text-brand-subtext font-mono font-bold uppercase block">Predicted Horizon: {pred.year}</span>
                            <span className="text-white font-bold text-sm block">{pred.technology}</span>
                            <span className="text-[10px] text-brand-subtext block leading-relaxed">{pred.driver}</span>
                          </div>
                          <div className="text-right shrink-0 ml-4">
                            <span className="text-emerald-400 font-bold block">{pred.confidenceLevel}% Confidence</span>
                            <div className="h-1 w-20 bg-brand-card rounded-full mt-1.5 overflow-hidden">
                              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${pred.confidenceLevel}%` }}></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Info Column */}
        <div className="lg:col-span-4 bg-brand-card/60 border border-white/5 rounded-2xl p-5 shadow-xl space-y-4">
          <h4 className="text-xs font-bold text-brand-accent uppercase tracking-wider block">Candidate Intelligence Advisor</h4>
          
          <div className="bg-brand-bg/40 p-3 rounded-xl border border-white/5 space-y-1">
            <span className="font-bold text-white text-xs block">Why use AI recommendations?</span>
            <p className="text-[10px] text-brand-subtext leading-relaxed">
              Applying to roles blindly is highly inefficient. Mapping specific skill maturities and converting generic duties into results-centric descriptions increases recruiter interest indices by up to 300%.
            </p>
          </div>

          <div className="bg-brand-bg/40 p-3 rounded-xl border border-white/5 space-y-1">
            <span className="font-bold text-white text-xs block">Updating your Profile</span>
            <p className="text-[10px] text-brand-subtext leading-relaxed">
              Tweak your experience coordinates or edit your active competency deck via the Profile Onboarding gate to get customized evaluations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
