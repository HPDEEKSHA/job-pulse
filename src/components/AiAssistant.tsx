import { useState } from 'react';
import { geminiService, AIInsightsResponse, AIGapResponse, AIResumeResponse, AIRoadmapResponse, AIPredictionResponse } from '../services/geminiService';
import { Sparkles, Brain, Code, FileText, Compass, AlertCircle, RefreshCw, Layers, CheckCircle } from 'lucide-react';
import { JOB_CATEGORIES } from '../data/marketData';
import { UserProfile } from '../services/firebaseService';

interface AiAssistantProps {
  user: UserProfile | null;
  selectedCategory: string;
}

export default function AiAssistant({ user, selectedCategory }: AiAssistantProps) {
  const [activeTab, setActiveTab] = useState<'insights' | 'gap' | 'resume' | 'roadmap' | 'prediction'>('insights');
  const [loading, setLoading] = useState(false);
  const [isSimulatedBanner, setIsSimulatedBanner] = useState(false);
  
  // States of generated responses
  const [insights, setInsights] = useState<AIInsightsResponse | null>(null);
  const [gapAnalysis, setGapAnalysis] = useState<AIGapResponse | null>(null);
  const [resumeData, setResumeData] = useState<AIResumeResponse | null>(null);
  const [roadmap, setRoadmap] = useState<AIRoadmapResponse | null>(null);
  const [prediction, setPrediction] = useState<AIPredictionResponse | null>(null);

  // Input States
  const [skillsInput, setSkillsInput] = useState(user?.skills?.join(', ') || 'React, SQL, Node.js');
  const [roleInput, setRoleInput] = useState(user?.role || selectedCategory);
  
  // Pre-fill default resume template
  const [resumeText, setResumeText] = useState(
    "High-performing software developer with experience building web applications. Highly committed to writing scalable components, managing SQL queries, and optimizing layouts. Proficient in HTML, CSS, JavaScript, and React."
  );
  
  const [sectorPredicted, setSectorPredicted] = useState('Generative AI & LLMs');

  const getSkillsArray = () => {
    return skillsInput.split(',').map(s => s.trim()).filter(s => s.length > 0);
  };

  const handleFetchInsights = async () => {
    setLoading(true);
    try {
      const { data, isMocked } = await geminiService.getCareerInsights(roleInput, getSkillsArray());
      setInsights(data);
      setIsSimulatedBanner(isMocked);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchGap = async () => {
    setLoading(true);
    try {
      const { data, isMocked } = await geminiService.getSkillGapAnalysis(roleInput, getSkillsArray());
      setGapAnalysis(data);
      setIsSimulatedBanner(isMocked);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchResume = async () => {
    setLoading(true);
    try {
      const { data, isMocked } = await geminiService.getResumeRecommendations(roleInput, resumeText);
      setResumeData(data);
      setIsSimulatedBanner(isMocked);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchRoadmap = async () => {
    setLoading(true);
    try {
      const { data, isMocked } = await geminiService.getCareerRoadmap(roleInput, getSkillsArray());
      setRoadmap(data);
      setIsSimulatedBanner(isMocked);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchPrediction = async () => {
    setLoading(true);
    try {
      const { data, isMocked } = await geminiService.getFutureDemandPrediction(sectorPredicted);
      setPrediction(data);
      setIsSimulatedBanner(isMocked);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 bg-blue-500/10 rounded-xl flex items-center justify-center text-[#3B82F6]">
            <Brain size={20} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white uppercase tracking-tight">Gemini Career AI Workspace</h2>
            <p className="text-xs text-[#94A3B8]">Deploy server-side cognitive models to parse resumes, map skill curricula, and forecast industry trends.</p>
          </div>
        </div>
      </div>

      {/* AI Modes Selection tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 bg-[#0F172A] p-2 rounded-2xl border border-white/5">
        <button
          onClick={() => { setActiveTab('insights'); setIsSimulatedBanner(false); }}
          className={`py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'insights' ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
          }`}
        >
          <Compass size={14} />
          Career Insights
        </button>

        <button
          onClick={() => { setActiveTab('gap'); setIsSimulatedBanner(false); }}
          className={`py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'gap' ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
          }`}
        >
          <Code size={14} />
          Gap Analyzer
        </button>

        <button
          onClick={() => { setActiveTab('resume'); setIsSimulatedBanner(false); }}
          className={`py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'resume' ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
          }`}
        >
          <FileText size={14} />
          Resume Optimizer
        </button>

        <button
          onClick={() => { setActiveTab('roadmap'); setIsSimulatedBanner(false); }}
          className={`py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
            activeTab === 'roadmap' ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
          }`}
        >
          <Layers size={14} />
          Career Roadmaps
        </button>

        <button
          onClick={() => { setActiveTab('prediction'); setIsSimulatedBanner(false); }}
          className={`py-3 px-4 text-xs font-bold rounded-xl transition-all col-span-2 lg:col-span-1 flex items-center justify-center gap-2 ${
            activeTab === 'prediction' ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20' : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
          }`}
        >
          <Sparkles size={14} />
          Tech Forecaster
        </button>
      </div>

      {/* Model Parameter Configuration Area */}
      <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1.5">Target segment</label>
          <select
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
          >
            {JOB_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1.5">Known skill bundles (comma separated)</label>
          <input
            type="text"
            value={skillsInput}
            onChange={(e) => setSkillsInput(e.target.value)}
            placeholder="React, CSS, SQL"
            className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none placeholder-white/20"
          />
        </div>

        <button
          onClick={
            activeTab === 'insights' ? handleFetchInsights :
            activeTab === 'gap' ? handleFetchGap :
            activeTab === 'resume' ? handleFetchResume :
            activeTab === 'roadmap' ? handleFetchRoadmap :
            handleFetchPrediction
          }
          disabled={loading}
          className="bg-[#3B82F6] hover:bg-[#2563EB] disabled:bg-[#3B82F6]/40 text-white font-bold text-xs py-3.5 px-4 rounded-xl transition-colors shrink-0 flex items-center justify-center gap-2 "
        >
          {loading ? (
            <RefreshCw className="animate-spin text-white" size={14} />
          ) : (
            <Sparkles size={14} className="text-white" />
          )}
          {loading ? 'Consulting Gemini Cognitive Layers...' : 'Compute AI Predictions'}
        </button>
      </div>

      {/* WARNING HOVER DISCLOSURE */}
      {isSimulatedBanner && (
        <div className="bg-yellow-500/5 border border-yellow-500/10 text-yellow-500/80 px-4 py-3 rounded-2xl text-[11px] flex items-center gap-2 animate-in slide-in-from-top-1 duration-200">
          <AlertCircle size={14} className="shrink-0" />
          <span>Generating from premium pre-trained localized data cache. Connect your Gemini API Key in the settings Secrets panel for live generated custom summaries!</span>
        </div>
      )}

      {/* Main Results Board */}
      <div className="min-h-64">
        
        {/* TAB 1: INSIGHTS */}
        {activeTab === 'insights' && (
          <div className="space-y-6">
            {!insights && !loading && (
              <div className="bg-[#0F172A] border border-white/5 py-12 px-8 rounded-3xl text-center">
                <Compass size={40} className="text-white/20 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-white mb-1">Compute Market Intelligence</h4>
                <p className="text-[#94A3B8] text-xs max-w-sm mx-auto">Click "Compute AI Predictions" to inspect comparative recruitment intelligence, salary benchmarks, and interview feedback summaries.</p>
              </div>
            )}

            {insights && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
                <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                  <span className="text-[10px] text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-0.5 rounded font-black tracking-widest uppercase">Tech landscape</span>
                  <h4 className="text-base font-bold text-white leading-tight">Segment Intelligence</h4>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{insights.market_intelligence}</p>
                </div>

                <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-black tracking-widest uppercase">Negotiations</span>
                  <h4 className="text-base font-bold text-white leading-tight">Compensation Indicators</h4>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{insights.compensation_trends}</p>
                </div>

                <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                  <span className="text-[10px] text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded font-black tracking-widest uppercase">Screenings</span>
                  <h4 className="text-base font-bold text-white leading-tight">Interviews & Screenings</h4>
                  <p className="text-[#94A3B8] text-xs leading-relaxed">{insights.hiring_advice}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: GAP ANALYSIS */}
        {activeTab === 'gap' && (
          <div className="space-y-6">
            {!gapAnalysis && !loading && (
              <div className="bg-[#0F172A] border border-white/5 py-12 px-8 rounded-3xl text-center">
                <Code size={40} className="text-white/20 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-white mb-1">Analyze Active Skill Gaps</h4>
                <p className="text-[#94A3B8] text-xs max-w-sm mx-auto">Compare your established skills with real-time target vacancy densities to highlight critical missing modules.</p>
              </div>
            )}

            {gapAnalysis && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Missing Skills Cards */}
                  <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                    <h3 className="text-sm font-black text-white uppercase tracking-wider pb-2 border-b border-white/5">Spotlight on Missing Skills</h3>
                    <div className="space-y-2.5">
                      {gapAnalysis.skills.map(sk => (
                        <div key={sk} className="flex items-center gap-3 bg-[#020817] p-3 rounded-xl border border-white/5">
                          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
                          <span className="text-xs font-semibold text-white">{sk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation Actions list */}
                  <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                    <h3 className="text-sm font-black text-white uppercase tracking-wider pb-2 border-b border-white/5 font-bold text-[#3B82F6]">Recommended Actions</h3>
                    <p className="text-[#94A3B8] text-xs">Targeted projects calculated to build capabilities in missing zones:</p>
                    <div className="space-y-3 pt-1">
                      {gapAnalysis.projects.map((pr, idx) => (
                        <div key={idx} className="bg-[#020817] p-3.5 rounded-xl border border-white/5 text-xs text-[#E2E8F0] leading-relaxed">
                          <span className="text-[#3B82F6] font-extrabold mr-1">[PROJECT #{idx+1}]:</span>
                          {pr}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: RESUME OPTIMIZATION */}
        {activeTab === 'resume' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Input section (Left Column) */}
              <div className="lg:col-span-1 bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-4">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Your Resume Summary</h3>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full bg-[#020817] border border-white/5 rounded-2xl p-4 text-xs text-white h-56 focus:outline-none focus:border-[#3B82F6] leading-relaxed resize-none"
                  placeholder="Paste your resume bullet points or professional summary..."
                ></textarea>
                <p className="text-[10px] text-[#94A3B8]">Provide outline points with metrics, tech stacks used and historical output details.</p>
              </div>

              {/* Output section (Right Columns) */}
              <div className="lg:col-span-2 space-y-6">
                {!resumeData && !loading ? (
                  <div className="bg-[#0F172A] border border-white/5 py-16 px-8 rounded-3xl text-center h-full flex flex-col justify-center items-center">
                    <FileText size={40} className="text-white/20 mb-3" />
                    <h4 className="text-sm font-bold text-white mb-1">Check Resume Metrics</h4>
                    <p className="text-[#94A3B8] text-xs max-w-sm mt-1">Review grammatical constructs and receive dynamic bullet rewrites to boost executive credibility.</p>
                  </div>
                ) : null}

                {resumeData && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    
                    {/* Bullet Updates */}
                    <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3 text-left">
                      <h3 className="text-sm font-black text-white uppercase tracking-wider pb-2 border-b border-white/5">Bullet Enhancements</h3>
                      <div className="space-y-2.5">
                        {resumeData.enhancements.map((enh, idx) => (
                          <div key={idx} className="p-3.5 bg-[#020817] border border-white/5 rounded-2xl text-xs text-left leading-relaxed text-[#E2E8F0]">
                            <span className="text-emerald-400 font-bold block mb-1">REWRITE SUGGESTION {idx+1}:</span>
                            {enh}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Executive Profile Summary */}
                    <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-2">
                      <h4 className="text-xs uppercase tracking-widest font-black text-[#3B82F6]">Generated Profile Summary</h4>
                      <p className="text-xs text-[#E2E8F0] leading-relaxed italic border-l-2 border-[#3B82F6] pl-4">
                        "{resumeData.summary}"
                      </p>
                    </div>

                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: CAREER ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            {!roadmap && !loading && (
              <div className="bg-[#0F172A] border border-white/5 py-12 px-8 rounded-3xl text-center">
                <Layers size={40} className="text-white/20 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-white mb-1">Map Progressive Learning Roadmaps</h4>
                <p className="text-[#94A3B8] text-xs max-w-sm mx-auto">Generate a modular, 4-phase technical roadmap targeting advanced requirements based on your skills background.</p>
              </div>
            )}

            {roadmap && (
              <div className="max-w-3xl mx-auto relative animate-in fade-in duration-300">
                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#3B82F6] to-cyan-500/20 z-0"></div>
                
                <div className="space-y-8 relative z-10 text-left">
                  {roadmap.phases.map((ph, idx) => (
                    <div key={idx} className="flex gap-6 items-start">
                      <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border-2 border-[#3B82F6] text-[#3B82F6] shrink-0 font-bold flex items-center justify-center text-sm shadow shadow-[#3B82F6]/10">
                        P{idx+1}
                      </div>

                      <div className="bg-[#0F172A] border border-white/5 p-5 rounded-2xl space-y-2 flex-grow">
                        <h4 className="text-sm font-bold text-white">{ph.title}</h4>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">{ph.desc}</p>
                        
                        <div className="flex items-center gap-1.5 pt-1.5 text-[9px] text-[#3B82F6] font-bold">
                          <CheckCircle size={10} />
                          <span>Calculated milestone target</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: TECH FORECASTER */}
        {activeTab === 'prediction' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Sector Selector */}
              <div className="lg:col-span-1 bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-4">
                <h3 className="text-sm font-black text-white uppercase tracking-wider">Select Tech Segment</h3>
                <div className="space-y-2">
                  {['Generative AI & LLMs', 'Cloud SaaS Architectures', 'Cyber Security Networks', 'Edge IoT & Devices', 'Quant Computational Finance'].map(sec => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => setSectorPredicted(sec)}
                      className={`w-full text-left py-2.5 px-3.5 text-xs rounded-xl font-medium transition-all ${
                        sectorPredicted === sec ? 'bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-white' : 'border border-transparent hover:bg-white/5 text-[#94A3B8]'
                      }`}
                    >
                      {sec}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-[#94A3B8]">Compute predicted market size metrics and emerging components heading into 2030.</p>
              </div>

              {/* Yield Output */}
              <div className="lg:col-span-2">
                {!prediction && !loading ? (
                  <div className="bg-[#0F172A] border border-white/5 py-16 px-8 rounded-3xl text-center h-full flex flex-col justify-center items-center">
                    <Sparkles size={40} className="text-white/20 mb-3" />
                    <h4 className="text-sm font-bold text-white mb-1">Predict Future Market Growth</h4>
                    <p className="text-[#94A3B8] text-xs max-w-sm mt-1">Simulate compound annual growth rates (CAGR) and highlight 3 revolutionary technical tools currently launching.</p>
                  </div>
                ) : null}

                {prediction && (
                  <div className="space-y-6 animate-in fade-in duration-300">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-[#94A3B8]">Predicted Market Cap 2030</span>
                        <div className="text-2xl font-black text-white mt-1">{prediction.market_size}</div>
                      </div>

                      <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-[#94A3B8]">Compound Annual Growth (CAGR)</span>
                        <div className="text-2xl font-black text-[#3B82F6] mt-1">{prediction.cagr}</div>
                      </div>
                    </div>

                    <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-3">
                      <h4 className="text-xs uppercase tracking-widest font-black text-[#3B82F6]">Upcoming Toolchain Pillars</h4>
                      <div className="space-y-2 pt-1">
                        {prediction.tech.map((tc, idx) => (
                          <div key={idx} className="flex items-center gap-3 bg-[#020817] p-3 rounded-xl border border-white/5 text-xs text-white">
                            <span className="w-5 h-5 rounded-lg bg-[#3B82F6]/10 text-[#3B82F6] font-bold flex items-center justify-center text-[10px]">{idx+1}</span>
                            <span>{tc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
