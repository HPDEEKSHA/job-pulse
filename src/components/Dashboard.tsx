import { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { 
  MARKET_DATA_SET, JOB_CATEGORIES, REGIONS, GLOBAL_SUMMARY 
} from '../data/marketData';
import { 
  Building2, TrendingUp, Sparkles, AlertCircle, FileSpreadsheet, MapPin, Search, ArrowUpRight 
} from 'lucide-react';

interface DashboardProps {
  onAnalyzeAiRequest: (category: string) => void;
  onSaveReportClick: (reportData: { title: string; category: string; data: any }) => void;
}

export default function Dashboard({ onAnalyzeAiRequest, onSaveReportClick }: DashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState(JOB_CATEGORIES[0]);
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [timeRange, setTimeRange] = useState<'yearly' | 'monthly'>('yearly');

  const activeData = MARKET_DATA_SET[selectedCategory];

  // Formatting currency helper (INR Lakhs/L)
  const formatCurrency = (val: number) => {
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)}L`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  // Prepare chart datasets
  const salaryChartData = [
    { name: 'Entry', salary: activeData.salary.entry },
    { name: 'Mid', salary: activeData.salary.mid },
    { name: 'Senior', salary: activeData.salary.senior },
    { name: 'Lead', salary: activeData.salary.lead }
  ];

  const regionalChartData = activeData.regions.map(r => ({
    name: r.name,
    salary: r.avgSalary,
    score: r.demandScore,
    growth: r.growthIndex
  }));

  const growthChartData = activeData.industryGrowth;

  const handleExportCSV = () => {
    // Generate simple simulation CSV download
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Metric,Value\n";
    csvContent += `Category,${selectedCategory}\n`;
    csvContent += `Total Openings,${activeData.openings}\n`;
    csvContent += `Estimated Avg Salary,${activeData.avgSalary}\n`;
    csvContent += `Entry Level Salary,${activeData.salary.entry}\n`;
    csvContent += `Mid Level Salary,${activeData.salary.mid}\n`;
    csvContent += `Senior Level Salary,${activeData.salary.senior}\n`;
    csvContent += `Lead Level Salary,${activeData.salary.lead}\n`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `jobpulse_market_report_${selectedCategory.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleTriggerSaveReport = () => {
    onSaveReportClick({
      title: `${selectedCategory} Strategic Market Assessment`,
      category: selectedCategory,
      data: {
        openings: activeData.openings,
        avgSalary: activeData.avgSalary,
        salary: activeData.salary,
        skills: activeData.skills
      }
    });
  };

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-300">
      
      {/* Selection Control Panel */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-white uppercase tracking-tight">Market Intelligence Terminal</h2>
          <p className="text-[#94A3B8] text-xs">Analyze hiring capacity, skill weights, compensation bands and geographic clusters.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 bg-[#020817] border border-white/5 px-3 py-1.5 rounded-xl">
            <Search size={14} className="text-[#94A3B8]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent border-none text-xs text-white font-bold max-w-[180px] focus:outline-none"
            >
              {JOB_CATEGORIES.map(cat => (
                <option key={cat} value={cat} className="bg-[#020817] text-white">{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-[#020817] border border-white/5 px-3 py-1.5 rounded-xl">
            <MapPin size={14} className="text-[#94A3B8]" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-transparent border-none text-xs text-white font-semibold max-w-[130px] focus:outline-none"
            >
              <option value="All Regions" className="bg-[#020817] text-white">All India</option>
              {REGIONS.map(reg => (
                <option key={reg} value={reg} className="bg-[#020817] text-white">{reg}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleExportCSV}
            className="p-2 border border-white/5 bg-[#020817] hover:bg-white/5 text-[#94A3B8] hover:text-white rounded-xl transition-all"
            title="Export CSV data"
          >
            <FileSpreadsheet size={15} />
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl relative overflow-hidden">
          <span className="text-[10px] text-[#94A3B8] font-black uppercase tracking-widest block mb-1">Hiring Volume</span>
          <div className="text-3xl font-black text-white">
            {activeData.openings.toLocaleString()}
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-xs mt-1.5 font-bold">
            <span>+12.4% MoM ↑</span>
          </div>
          <div className="absolute right-3 bottom-3 text-white/5"><TrendingUp size={48} /></div>
        </div>

        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl relative overflow-hidden">
          <span className="text-[10px] text-[#94A3B8] font-black uppercase tracking-widest block mb-1">Median Compensation</span>
          <div className="text-3xl font-black text-[#3B82F6]">
            {formatCurrency(activeData.avgSalary)}
          </div>
          <div className="flex items-center gap-1 text-sky-400 text-xs mt-1.5 font-bold">
            <span>+5.2% Growth ↑</span>
          </div>
          <div className="absolute right-3 bottom-3 text-white/5">₹</div>
        </div>

        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl relative overflow-hidden">
          <span className="text-[10px] text-[#94A3B8] font-black uppercase tracking-widest block mb-1">Tracked Skills Matrix</span>
          <div className="text-3xl font-black text-white">
            {activeData.skillsCount}
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-xs mt-1.5 font-bold">
            <span>Real-time analysis active</span>
          </div>
          <div className="absolute right-3 bottom-3 text-white/5"><Sparkles size={48} /></div>
        </div>

        <div className="bg-[#0F172A] border border-white/5 p-5 rounded-3xl relative overflow-hidden">
          <span className="text-[10px] text-[#94A3B8] font-black uppercase tracking-widest block mb-1">hiring companies</span>
          <div className="text-3xl font-black text-white">
            {activeData.companiesCount}+
          </div>
          <div className="flex items-center gap-1 text-indigo-400 text-xs mt-1.5 font-bold">
            <span>High density clusters</span>
          </div>
          <div className="absolute right-3 bottom-3 text-white/5"><Building2 size={48} /></div>
        </div>

      </div>

      {/* Main Charts & Skills Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Span: Salary Bands Chart (8 Columns) */}
        <div className="lg:col-span-8 bg-[#0F172A] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6 pb-2 border-b border-white/5">
            <div>
              <h3 className="text-base font-bold text-white uppercase tracking-tight">Salary Intelligence Ranges</h3>
              <p className="text-[#94A3B8] text-xs">Standard compensation scaling from entry-level up to lead principal roles.</p>
            </div>
            
            <div className="flex items-center gap-1 bg-[#020817] p-1 rounded-lg border border-white/5">
              <button
                onClick={() => setTimeRange('monthly')}
                className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${
                  timeRange === 'monthly' ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setTimeRange('yearly')}
                className={`px-3 py-1 text-[10px] font-bold uppercase rounded ${
                  timeRange === 'yearly' ? 'bg-[#3B82F6] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          <div className="h-64 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis 
                  stroke="#94A3B8" 
                  fontSize={11} 
                  tickLine={false}
                  tickFormatter={(val) => timeRange === 'monthly' ? `₹${(val / (12 * 1000)).toFixed(0)}k` : `₹${(val / 100000).toFixed(0)}L`} 
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff04' }}
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#ffffff10', borderRadius: '12px' }}
                  labelStyle={{ fontWeight: 'bold', color: 'white', fontSize: '12px' }}
                  itemStyle={{ fontSize: '11px', color: '#3B82F6' }}
                  formatter={(value: any) => [
                    timeRange === 'monthly' 
                      ? `₹${(Number(value) / 12).toLocaleString('en-IN', { maximumFractionDigits: 0 })}/mo` 
                      : `₹${Number(value).toLocaleString('en-IN')}`, 
                    'Benchmark'
                  ]}
                />
                <Bar 
                  dataKey="salary" 
                  fill="#3B82F6" 
                  radius={[10, 10, 0, 0]} 
                  maxBarSize={60}
                  className="transition-all duration-300"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex gap-4 pt-4 text-[10px] text-[#94A3B8] font-semibold uppercase tracking-wider justify-between items-center bg-[#020817]/40 px-4 py-2.5 rounded-xl border border-white/5 mt-4">
            <span className="flex items-center gap-1">📊 Distribution: Exponential Scale</span>
            <span className="text-[#3B82F6]">Last updated: June 2026</span>
          </div>
        </div>

        {/* Right Span: Skill Demands Panel (4 Columns) */}
        <div className="lg:col-span-4 bg-[#0F172A] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/5">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Skill Demands</h3>
              <span className="text-[9px] text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-0.5 rounded-full font-bold">Real-time</span>
            </div>
            
            <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
              Frameworks frequently cited in job vacancy descriptions across the target sector:
            </p>

            <div className="space-y-4">
              {activeData.skills.map((sk, idx) => (
                <div key={sk.name} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-white font-medium">{sk.name}</span>
                    <span className="text-[#94A3B8] font-bold">{sk.percentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#020817] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#3B82F6] rounded-full transition-all duration-1000"
                      style={{ width: `${sk.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onAnalyzeAiRequest(selectedCategory)}
            className="w-full bg-[#3B82F6]/10 hover:bg-[#3B82F6] hover:text-white text-[#3B82F6] font-bold text-xs py-3 rounded-xl transition-all border border-[#3B82F6]/20 shadow-lg shadow-[#3B82F6]/5 flex items-center justify-center gap-2 mt-6"
          >
            <Sparkles size={13} />
            Spot Skill Gaps via Gemini AI
          </button>
        </div>

      </div>

      {/* Region Highlights & Industry Growth Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Geographic Hotspots */}
        <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-4">
          <div className="pb-2 border-b border-white/5">
            <h3 className="text-base font-bold text-white uppercase tracking-tight">Geographic Concentration</h3>
            <p className="text-[#94A3B8] text-xs">Primary hiring clusters with comparative demand scores and salaries.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeData.regions.map(r => (
              <div key={r.name} className="bg-[#020817] border border-white/5 p-4 rounded-2xl flex flex-col justify-between gap-1 group hover:border-[#3B82F6]/20 transition-all">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-white">{r.name}</span>
                  <span className="text-[10px] text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-0.5 rounded font-mono font-bold">
                    Score: {r.demandScore}
                  </span>
                </div>
                
                <div className="mt-2 text-sm font-bold text-[#E2E8F0]">
                  {formatCurrency(r.avgSalary)} <span className="text-[9px] text-[#94A3B8] font-normal">avg. base</span>
                </div>

                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                  <div className="bg-[#3B82F6] h-full" style={{ width: `${r.demandScore}%` }}></div>
                </div>

                <div className="text-[9px] text-emerald-400 font-bold block mt-1.5 flex items-center gap-1">
                  <span>📈 Growth index: {r.growthIndex}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Growth Longitudinal Area Chart */}
        <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
          <div className="pb-2 border-b border-white/5 mb-6">
            <h3 className="text-base font-bold text-white uppercase tracking-tight">Longitudinal Expansion Index</h3>
            <p className="text-[#94A3B8] text-xs">Long-range growth scoring demonstrating general market expansion metrics.</p>
          </div>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthChartData}>
                <defs>
                  <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="year" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#ffffff10', borderRadius: '12px' }}
                  labelStyle={{ fontWeight: 'bold', color: 'white', fontSize: '11px' }}
                  itemStyle={{ fontSize: '11px', color: '#3B82F6' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#3B82F6" 
                  fillOpacity={1} 
                  fill="url(#growthGrad)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[10px] text-yellow-400 font-bold bg-yellow-500/5 border border-yellow-500/10 p-2.5 rounded-xl flex items-center gap-2 mt-4">
            <AlertCircle size={14} className="shrink-0" />
            <span>AI Predictive model calculates steady compound expansion going into late 2026.</span>
          </div>
        </div>

      </div>

      {/* Target Companies Grid & Actions */}
      <div className="bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-white/5">
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-tight">Corporate Hirers & Volumes</h3>
            <p className="text-[#94A3B8] text-xs">Dominates hiring volumes for target profile within regional technical zones.</p>
          </div>

          <button
            onClick={handleTriggerSaveReport}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs rounded-xl border border-white/5 transition-colors flex items-center gap-2"
          >
            <FileSpreadsheet size={13} />
            Save Evaluation Report
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeData.companies.map((co) => (
            <div key={co.name} className="bg-[#020817] p-4 rounded-2xl border border-white/5 flex items-center gap-4 transition-all hover:border-white/10">
              <div className="w-12 h-12 bg-[#0F172A] rounded-xl flex items-center justify-center text-xl shadow border border-white/5">
                {co.logo}
              </div>
              <div className="text-left space-y-0.5">
                <h4 className="text-sm font-bold text-white flex items-center gap-1">
                  {co.name}
                  <a href="#" className="text-white/30 hover:text-[#3B82F6]" title="Visit Carrier Profile">
                    <ArrowUpRight size={12} />
                  </a>
                </h4>
                <p className="text-[#94A3B8] text-[11px] font-medium">{co.sector}</p>
                
                <div className="flex items-center gap-2 pt-1">
                  <span className={`text-[9px] font-black px-1.5 py-0.5 rounded capitalize ${
                    co.hiringVolume === 'High' ? 'bg-emerald-500/10 text-emerald-400' :
                    co.hiringVolume === 'Medium' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {co.hiringVolume} Volume
                  </span>
                  <span className="text-[10px] text-[#94A3B8] font-mono">
                    {co.openings} open
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
