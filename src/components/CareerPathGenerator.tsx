import React, { useState } from 'react';
import { 
  Sparkles, Award, Map, CheckCircle2, Circle, Clock, 
  HelpCircle, ChevronRight, Briefcase, Database, Cpu, ArrowRight 
} from 'lucide-react';
import { CareerNode, UserProfile } from '../types';

interface CareerPathGeneratorProps {
  userProfile: UserProfile | null;
}

export default function CareerPathGenerator({ userProfile }: CareerPathGeneratorProps) {
  const [currentSkill, setCurrentSkill] = useState(userProfile?.skills[0] || 'Python');
  const [targetGoal, setTargetGoal] = useState(userProfile?.role || 'AI Systems Engineer');
  const [generating, setGenerating] = useState(false);
  const [infoMsg, setInfoMsg] = useState('');
  
  // Roadmap result state
  const [targetRole, setTargetRole] = useState('Senior Machine Learning Engineer');
  const [nodes, setNodes] = useState<CareerNode[]>([
    {
      id: 'step-1',
      title: 'Advanced Python Core & Algorithms',
      skillsNeeded: ['Multiprocessing', 'Asynchronous Programming', 'Algorithms', 'PyTest'],
      timeframe: '1-3 Months',
      estimatedSalary: '₹8,00,000 - ₹12,00,000',
      description: 'Strengthen essential system competencies, memory allocations, profiling scripts, and mock execution paradigms.',
      status: 'completed'
    },
    {
      id: 'step-2',
      title: 'Data Wrangling & Statistical Foundations',
      skillsNeeded: ['NumPy', 'Pandas', 'PostgreSQL', 'SciPy', 'Data Pipelines'],
      timeframe: '3-6 Months',
      estimatedSalary: '₹14,00,000 - ₹18,00,000',
      description: 'Master cleaning unstructured data pools, setting up transactional databases, and performing statistical distributions.',
      status: 'current'
    },
    {
      id: 'step-3',
      title: 'Neural Network Frameworks & Cloud Integrations',
      skillsNeeded: ['PyTorch', 'TensorFlow', 'Docker', 'MLOps pipelines', 'AWS S3'],
      timeframe: '6-9 Months',
      estimatedSalary: '₹20,0,000 - ₹32,00,000',
      description: 'Create real ML regression nets, save weights models, package engines into containers, and deploy on AWS nodes.',
      status: 'next'
    },
    {
      id: 'step-4',
      title: 'Staff Architect & Future Agentic Orchestrations',
      skillsNeeded: ['LlamaIndex', 'LangChain', 'Vector Embedding databases', 'Security SLAs'],
      timeframe: '9-12 Months',
      estimatedSalary: '₹35,00,000 - ₹55,00,000',
      description: 'Configure multi-agent orchestration meshes, evaluate vector context metrics, design failsafe API gateways, and lead division tech targets.',
      status: 'locked'
    }
  ]);

  const [expandedNodeId, setExpandedNodeId] = useState<string | null>('step-2');

  const handleGenerateRoadmap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSkill.trim()) return;

    setGenerating(true);
    setInfoMsg('');

    fetch('/api/career/roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentSkill, targetCareerGoal: targetGoal })
    })
    .then(res => res.json())
    .then(data => {
      if (data.roadmap && data.roadmap.length > 0) {
        setNodes(data.roadmap);
        setTargetRole(data.targetRole || targetGoal);
        setExpandedNodeId(data.roadmap[0].id);
        setInfoMsg(`Branching career program compiled using server-side Gemini intelligence!`);
      } else {
        setInfoMsg('Failed to formulate structured nodes from deep research pipeline.');
      }
    })
    .catch(err => {
      console.error(err);
      setInfoMsg('Gateway error formulating career roadmaps. Reverted to offline backups.');
    })
    .finally(() => {
      setGenerating(false);
    });
  };

  const handleToggleNode = (id: string) => {
    setExpandedNodeId(expandedNodeId === id ? null : id);
  };

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div>
        <h2 className="text-2xl font-bold font-display text-white">AI-Powered Career Path Generator</h2>
        <p className="text-brand-subtext text-xs mt-1">
          Input your current tech competence and desired milestone. Gemini AI will formulate an interactive learning syllabus, step timetable, and salary expectations guide.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Formulator */}
        <div className="lg:col-span-4 space-y-6">
          <form onSubmit={handleGenerateRoadmap} className="bg-brand-card/70 border border-white/5 rounded-2xl p-6 shadow-xl space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#3B82F6] bg-brand-accent/10 px-2.5 py-1 rounded-md inline-block">
              Input Parameters
            </span>

            <div>
              <label className="block text-brand-subtext text-xs font-semibold mb-2">1. Your Current Active Skill</label>
              <input
                type="text"
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                placeholder="e.g. Python, React, Java..."
                className="w-full bg-brand-bg border border-white/10 rounded-xl py-2 px-3.5 text-xs text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                required
                disabled={generating}
              />
              <span className="text-[10px] text-brand-subtext/60 mt-1 block">Specify a framework or coding language context.</span>
            </div>

            <div>
              <label className="block text-brand-subtext text-xs font-semibold mb-2">2. Desired Job Milestone</label>
              <input
                type="text"
                value={targetGoal}
                onChange={(e) => setTargetGoal(e.target.value)}
                placeholder="e.g. Chief ML Officer, Tech Lead..."
                className="w-full bg-brand-bg border border-white/10 rounded-xl py-2 px-3.5 text-xs text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                required
                disabled={generating}
              />
              <span className="text-[10px] text-brand-subtext/60 mt-1 block">What role do you aim to secure next?</span>
            </div>

            {infoMsg && (
              <div className="bg-brand-bg border border-brand-accent/10 text-brand-accent text-[10px] p-2.5 rounded-xl leading-relaxed">
                {infoMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={generating}
              className="w-full py-2.5 bg-brand-accent hover:opacity-95 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow-lg shadow-brand-accent/15 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              {generating ? 'Compiling Path Blueprint...' : 'Formulate Carrier Roadmap'}
            </button>
          </form>

          {/* Prompt Suggestion Card */}
          <div className="bg-brand-card/30 border border-white/5 rounded-2xl p-5 text-xs text-brand-subtext space-y-3">
            <h4 className="font-bold text-white flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-brand-accent" />
              Evaluation Guidelines
            </h4>
            <p className="leading-relaxed text-[11px]">
              Our engine evaluates market job requirements across Indian metro cities, comparing skill densities before returning milestones. Expand nodes to inspect certified requirements.
            </p>
          </div>
        </div>

        {/* Right Column: Visual branching timeline */}
        <div className="lg:col-span-8">
          <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-6">
            <div className="absolute top-0 right-0 w-36 h-36 bg-brand-accent/5 rounded-full blur-3xl -z-10"></div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-white/5">
              <div>
                <span className="text-[10px] text-brand-subtext font-mono block">STARTING POINT: <span className="text-white font-bold font-sans uppercase">{currentSkill}</span></span>
                <h3 className="text-lg font-bold font-display text-white mt-1 flex items-center gap-2">
                  <Map className="w-5 h-5 text-indigo-400" />
                  Target Role Roadmap: {targetRole}
                </h3>
              </div>
              <span className="mt-2 sm:mt-0 text-[10px] px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg font-semibold tracking-wide flex items-center gap-1">
                <Clock className="w-3 h-3" />
                ~12 Months Timeline
              </span>
            </div>

            {/* Step Timeline Path container */}
            <div className="relative pl-12 sm:pl-16 space-y-6 py-2">
              {/* Central decorative dashed connector line */}
              <div className="absolute top-4 bottom-4 left-[21px] sm:left-[29px] w-[2px] bg-gradient-to-b from-brand-accent via-indigo-500 to-slate-800 border-dashed border-white/10"></div>

              {nodes.map((node, i) => {
                const isExpanded = expandedNodeId === node.id;
                
                // Colors state indices
                let bulletBg = "bg-slate-800 border-slate-700 text-slate-400";
                if (node.status === 'completed') {
                  bulletBg = "bg-emerald-500/10 border-emerald-500 text-emerald-400";
                } else if (node.status === 'current') {
                  bulletBg = "bg-brand-accent/20 border-brand-accent text-brand-accent animate-pulse";
                } else if (node.status === 'next') {
                  bulletBg = "bg-indigo-500/10 border-indigo-400 text-indigo-400";
                }

                return (
                  <div key={node.id} className="relative text-xs">
                    {/* Visual Connector Dot */}
                    <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center z-10 transition-all font-mono text-xs font-bold ${bulletBg}`}>
                      {node.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        `0${i + 1}`
                      )}
                    </div>

                    {/* Step Card */}
                    <div 
                      onClick={() => handleToggleNode(node.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${
                        isExpanded 
                          ? 'bg-brand-bg border-brand-accent/30 shadow-md' 
                          : 'bg-brand-bg/40 border-white/5 hover:border-white/15'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold text-brand-subtext block tracking-wider font-mono">
                            Milestone Step {i + 1} • {node.timeframe}
                          </span>
                          <span className="text-white font-bold text-sm block font-sans">
                            {node.title}
                          </span>
                        </div>
                        <span className="px-2 py-0.5 bg-brand-accent/5 rounded-md text-[9px] text-brand-accent font-medium uppercase tracking-wide">
                          {node.status}
                        </span>
                      </div>

                      {/* Expanded Section Details */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-white/5 space-y-4 animate-fadeIn">
                          <div>
                            <span className="text-brand-subtext text-[10px] uppercase font-bold tracking-wider block mb-1">Target Description</span>
                            <p className="text-slate-200 leading-relaxed text-[11px] font-sans">
                              {node.description}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <span className="text-brand-subtext text-[10px] uppercase font-bold tracking-wider block mb-1.5">Required Skills To Acquire</span>
                              <div className="flex flex-wrap gap-1">
                                {node.skillsNeeded.map((sk, skIdx) => (
                                  <span key={skIdx} className="px-1.5 py-0.5 bg-brand-accent/10 rounded text-[10px] text-brand-accent font-mono">
                                    {sk}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <span className="text-brand-subtext text-[10px] uppercase font-bold tracking-wider block mb-1">Projected Annual Base Salary</span>
                              <span className="text-emerald-400 font-bold font-mono text-sm block">
                                {node.estimatedSalary}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* CTA suggestion */}
            <div className="bg-brand-bg/60 p-4 border border-white/5 rounded-xl flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white block">Ready to tackle Step 1?</span>
                <span className="text-[10px] text-brand-subtext">Address the skill gaps on your live candidate dashboard.</span>
              </div>
              <span className="px-3 py-1 bg-brand-accent text-white rounded-lg text-xs font-bold cursor-pointer">
                Track Progress
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
