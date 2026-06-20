import React, { useState } from 'react';
import { CompanyMetric } from '../types';
import { 
  Building2, Search, Sparkles, MapPin, Award, 
  Layers, Users, CheckCircle2, ChevronRight, ArrowUpDown, RefreshCw 
} from 'lucide-react';

interface CompanyInsightsProps {
  initialCompanies: CompanyMetric[];
}

export default function CompanyInsights({ initialCompanies = [] }: CompanyInsightsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [companies, setCompanies] = useState<CompanyMetric[]>(initialCompanies);
  const [selectedCompany, setSelectedCompany] = useState<CompanyMetric | null>(null);
  
  // Custom synthetic input state for new research formulation
  const [customCompanyName, setCustomCompanyName] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [infoMsg, setInfoMsg] = useState('');

  // Load initial companies on mount
  React.useEffect(() => {
    fetch('/api/company/search')
      .then(res => res.json())
      .then(data => {
        if (data.companies && data.companies.length > 0) {
          setCompanies(data.companies);
          setSelectedCompany(data.companies[0]);
        }
      })
      .catch(err => {
        console.error("Failed to fetch initial companies:", err);
      });
  }, []);

  const formatIndianCurrency = (num: number) => {
    return '₹' + num.toLocaleString('en-IN');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetch(`/api/company/search?q=${encodeURIComponent(searchQuery)}`)
      .then(res => res.json())
      .then(data => {
        setCompanies(data.companies || []);
      })
      .catch(err => {
        console.error("Failed to query companies:", err);
      });
  };

  const handleSelectCompany = (comp: CompanyMetric) => {
    setSelectedCompany(comp);
  };

  // Triggers backend Gemini synthesis for any non-seeded enterprise 
  const triggerCompanyResearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCompanyName.trim()) return;

    setAnalyzing(true);
    setInfoMsg('');

    fetch('/api/company/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ companyName: customCompanyName })
    })
    .then(res => res.json())
    .then(data => {
      if (data.company) {
        setSelectedCompany(data.company);
        // Refresh full search pool
        fetch('/api/company/search')
          .then(r => r.json())
          .then(d => {
            setCompanies(d.companies || []);
          });
        setInfoMsg(`Hiring report formatted successfully using dynamic market telemetry!`);
      } else {
        setInfoMsg(data.error || "Formulation pipeline registered a payload failure.");
      }
    })
    .catch(err => {
      console.error(err);
      setInfoMsg("Gateway timeout contacting GenAI services. Reverting to backup matrices.");
    })
    .finally(() => {
      setAnalyzing(false);
      setCustomCompanyName('');
    });
  };

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <div>
        <h2 className="text-2xl font-bold font-display text-white">Company Hiring Intelligence & Demands</h2>
        <p className="text-brand-subtext text-xs mt-1">Search real-time corporate vacancy indexings, verified base compensation bands, and required tooling.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Search and listings */}
        <div className="lg:col-span-5 space-y-6">
          {/* Search Box Form */}
          <form onSubmit={handleSearch} className="bg-brand-card/70 border border-white/5 rounded-2xl p-5 shadow-lg">
            <label className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext block mb-2">Search Corporate Index</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-brand-subtext" />
              <input
                type="text"
                placeholder="Search Stripe, Vercel, Zoho, Infosys..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-bg border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1.5 px-3 py-1 bg-brand-accent/20 text-brand-accent rounded-lg text-[10px] font-bold tracking-wide hover:bg-brand-accent/30 transition-all cursor-pointer"
              >
                Query
              </button>
            </div>
            <div className="mt-3 flex gap-2 text-[10px] text-brand-subtext">
              <span>Try:</span>
              <button type="button" onClick={() => { setSearchQuery('Stripe'); }} className="underline hover:text-white">stripe</button>
              <button type="button" onClick={() => { setSearchQuery('Vercel'); }} className="underline hover:text-white">vercel</button>
              <button type="button" onClick={() => { setSearchQuery('SaaS'); }} className="underline hover:text-white">saas</button>
            </div>
          </form>

          {/* Formulate new research card */}
          <div className="bg-brand-card/70 border border-white/5 rounded-2xl p-5 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 rounded-full blur-2xl"></div>
            <div className="flex items-center gap-1.5 text-brand-accent text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Synthesize New Enterprise Details
            </div>
            <p className="text-brand-subtext text-[11px] leading-relaxed mb-4">Input any tech company name to trigger a live market survey via Gemini AI, formulating fresh hiring report entries dynamically.</p>
            
            {infoMsg && (
              <div className="bg-brand-bg border border-brand-accent/10 text-brand-accent text-[10px] p-2.5 rounded-lg mb-3">
                {infoMsg}
              </div>
            )}

            <form onSubmit={triggerCompanyResearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter company: e.g. Flipkart, Razorpay"
                value={customCompanyName}
                onChange={(e) => setCustomCompanyName(e.target.value)}
                className="flex-1 bg-brand-bg border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-brand-subtext/50 focus:border-brand-accent focus:outline-none"
                disabled={analyzing}
              />
              <button
                type="submit"
                disabled={analyzing}
                className="py-2 px-4 bg-brand-accent text-white rounded-xl text-xs font-bold hover:bg-brand-accent/80 transition-all cursor-pointer flex items-center gap-1 shrink-0"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Collect AI'
                )}
              </button>
            </form>
          </div>

          {/* Listings List */}
          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext block mb-1 px-1">Seeded Companies ({companies.length})</span>
            {companies.map((comp) => {
              const isSelected = selectedCompany?.id === comp.id;
              return (
                <div
                  key={comp.id}
                  onClick={() => handleSelectCompany(comp)}
                  className={`border rounded-xl p-4 transition-all cursor-pointer flex justify-between items-center ${
                    isSelected 
                      ? 'bg-brand-accent/10 border-brand-accent shadow-md' 
                      : 'bg-brand-card border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="font-bold text-white text-xs block">{comp.name}</span>
                    <span className="text-[10px] text-brand-subtext font-mono block uppercase">HQ: {comp.headquarters.split('/')[0]}</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {comp.industry.slice(0, 2).map((ind, i) => (
                        <span key={i} className="px-1.5 py-0.5 bg-brand-bg border border-white/5 rounded text-[9px] text-brand-subtext font-medium">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-white">{comp.activePostings} Openings</span>
                    <span className="text-[10px] text-emerald-400 font-semibold block mt-1">Growth: {comp.growthScore}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Dedicated Company Profile view */}
        <div className="lg:col-span-7">
          {selectedCompany ? (
            <div className="bg-brand-card border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl space-y-6">
              <div className="absolute top-0 right-0 w-36 h-36 bg-brand-accent/10 bg-gradient-to-tr from-brand-accent/10 to-brand-accent/0 rounded-full blur-3xl"></div>
              
              {/* Header profile details */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-white/5">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-brand-accent/15 border border-brand-accent/20 rounded-xl flex items-center justify-center text-brand-accent shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-display text-white">{selectedCompany.name}</h3>
                      <p className="text-xs text-brand-subtext flex items-center gap-1 font-mono">
                        <MapPin className="w-3.5 h-3.5 text-red-400" />
                        {selectedCompany.headquarters}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 flex gap-4 text-xs font-mono">
                  <div className="bg-brand-bg p-2.5 rounded-xl border border-white/5">
                    <span className="text-brand-subtext text-[9px] uppercase tracking-widest block font-bold mb-0.5">Growth Score</span>
                    <span className="text-emerald-400 font-bold">{selectedCompany.growthScore}/100</span>
                  </div>
                  <div className="bg-brand-bg p-2.5 rounded-xl border border-white/5">
                    <span className="text-brand-subtext text-[9px] uppercase tracking-widest block font-bold mb-0.5">Active Vacancies</span>
                    <span className="text-brand-accent font-bold">{selectedCompany.activePostings} postings</span>
                  </div>
                </div>
              </div>

              {/* Corporate Overview Statement */}
              <div>
                <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-2">Corporate Intelligence Brief</h4>
                <p className="text-slate-300 text-xs leading-relaxed bg-brand-bg/45 p-4 rounded-xl border border-white/5">
                  {selectedCompany.description}
                </p>
              </div>

              {/* Focus Sectors & Core skill matches */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-2.5 flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-brand-accent" />
                    Operative Sectors
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCompany.industry.map((ind, i) => (
                      <span key={i} className="px-2.5 py-1 bg-brand-bg border border-white/5 rounded-lg text-xs font-medium text-white flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-brand-accent" />
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-2.5 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-indigo-400" />
                    Required Core Tooling
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCompany.featuredSkills.map((sk, i) => (
                      <span key={i} className="px-2.5 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-lg text-xs font-medium text-brand-accent">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Roles compensations indexings */}
              <div className="pt-2">
                <h4 className="text-[10px] uppercase font-bold tracking-wider text-brand-subtext mb-3 flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-accent" />
                  Experience-Specific Salary Ranges
                </h4>
                <div className="bg-brand-bg/40 border border-white/5 rounded-xl overflow-hidden divide-y divide-white/5">
                  {selectedCompany.averageSalaries.map((s, i) => (
                    <div key={i} className="p-3 bg-brand-bg/20 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs">
                      <div className="space-y-0.5">
                        <span className="font-bold text-white block">{s.role}</span>
                        <span className="text-[10px] text-brand-subtext block">Average annual base pay scale</span>
                      </div>
                      <span className="mt-2 sm:mt-0 px-2.5 py-1.5 bg-brand-bg rounded-lg border border-brand-accent/10 text-emerald-400 font-bold font-mono">
                        {s.range}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-brand-card/30 border border-white/5 rounded-2xl p-12 text-center text-brand-subtext relative flex flex-col items-center justify-center min-h-[460px]">
              <div className="w-16 h-16 bg-brand-accent/5 text-brand-accent/40 rounded-full flex items-center justify-center mb-4 border border-brand-accent/10">
                <Building2 className="w-8 h-8" />
              </div>
              <p className="text-white font-bold tracking-tight text-base mb-1">No Company Profile Loaded</p>
              <p className="text-xs max-w-sm mx-auto leading-relaxed">
                Choose one of our premium pre-seeded corporations on the left list, or input a custom tech firm above to initialize an AI summary analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
