import React, { useState, useEffect, FormEvent } from 'react';
import { authService, databaseService, SavedReport, UserProfile } from '../services/firebaseService';
import { Download, Trash2, FileText, FileSpreadsheet, Plus, Calendar, AlertCircle, RefreshCw } from 'lucide-react';
import { JOB_CATEGORIES } from '../data/marketData';

interface ReportSectionProps {
  user: UserProfile | null;
  onLoginRequest: () => void;
}

export default function ReportSection({ user, onLoginRequest }: ReportSectionProps) {
  const [reports, setReports] = useState<SavedReport[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Custom creator states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(JOB_CATEGORIES[0]);
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'Excel'>('PDF');
  const [summary, setSummary] = useState('');

  const fetchReports = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const list = await databaseService.getReportsForUser(user.uid);
      setReports(list);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [user]);

  const handleDelete = async (reportId: string) => {
    if (confirm("Are you sure you want to permanently delete this report from your safe memory index?")) {
      await databaseService.deleteReport(reportId);
      fetchReports();
    }
  };

  const handleDownload = (rep: SavedReport) => {
    // Generate downloads
    let content = '';
    let mimeType = 'text/plain';
    let fileExtension = 'txt';

    if (rep.format === 'CSV' || rep.format === 'Excel') {
      content = `JobPulse Saved Report Data\nId,${rep.id}\nCategory,${rep.category}\nTimestamp,${rep.timestamp}\nTitle,${rep.title}\nSummary,${rep.summary || ''}\n\n`;
      if (rep.data) {
        content += "Metric,Value\n";
        Object.entries(rep.data).forEach(([k, v]) => {
          if (typeof v === 'object') {
            content += `${k},"${JSON.stringify(v).replace(/"/g, '""')}"\n`;
          } else {
            content += `${k},${v}\n`;
          }
        });
      }
      mimeType = 'text/csv';
      fileExtension = rep.format === 'CSV' ? 'csv' : 'csv'; // Simple csv download as standard for Excel/CSV compatibility
    } else {
      // PDF representation in formatted Text format
      content = `
========================================
            JOBPULSE METRICS
========================================
TITLE:     ${rep.title}
CATEGORY:  ${rep.category}
TIMESTAMP: ${rep.timestamp}
ID:        ${rep.id}
----------------------------------------
EXECUTIVE BRIEF:
${rep.summary || 'No custom details summary has been provided.'}
----------------------------------------
METRIC HIGHLIGHTS:
`;
      if (rep.data) {
        Object.entries(rep.data).forEach(([k, v]) => {
          if (typeof v === 'object') {
            content += `${k.toUpperCase()}: ${JSON.stringify(v)}\n`;
          } else {
            content += `${k.toUpperCase()}: ${v}\n`;
          }
        });
      }
      mimeType = 'text/plain';
      fileExtension = 'pdf.txt';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `jobpulse_report_${rep.id}.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCreateReport = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!title.trim()) return;

    try {
      const reportBrief = summary || `Calculated market evaluations for targeting ${category} compensation parameters.`;
      
      await databaseService.saveReport({
        userId: user.uid,
        title,
        category,
        timestamp: new Date().toISOString(),
        format,
        summary: reportBrief,
        data: { openings: 12847, avgSalary: 1054030 }
      });

      // Clear fields and refresh
      setTitle('');
      setSummary('');
      fetchReports();
    } catch (e) {
      console.error(e);
    }
  };

  if (!user) {
    return (
      <div className="bg-[#0F172A] border border-white/5 py-16 px-8 rounded-3xl text-center max-w-lg mx-auto space-y-4 my-8">
        <FileText size={48} className="text-[#3B82F6]/60 mx-auto" />
        <h3 className="text-xl font-bold text-white uppercase tracking-tight">Access Locked</h3>
        <p className="text-[#94A3B8] text-xs leading-relaxed">
          Report generation and history saving require an active, configured profile session. Create an account or sign in immediately to unlock downloads.
        </p>
        <button
          onClick={onLoginRequest}
          className="px-6 py-2.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl text-xs font-bold shadow-lg shadow-[#3B82F6]/20 transition-transform hover:-translate-y-0.5"
        >
          Login Secure Session
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-300">
      
      {/* Title Header */}
      <div className="bg-[#0F172A] border border-white/5 rounded-3xl p-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-1">Reports Workspace</h2>
        <p className="text-xs text-[#94A3B8]">Establish and compile strategic assessments exported into high-compatibility portable data formats.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Creator panel (Left Columns) */}
        <div className="lg:col-span-1 bg-[#0F172A] border border-white/5 p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-white/5">
            <Plus size={16} className="text-[#3B82F6]" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">Report Generator</h3>
          </div>

          <form onSubmit={handleCreateReport} className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Assessment Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Q3 Principal AI Roadmap"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Sector Class</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                {JOB_CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="w-full bg-[#020817] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="PDF">PDF Portable Document (txt format)</option>
                <option value="CSV">Comma Separated CSV Dataset</option>
                <option value="Excel">Microsoft Excel Spreadsheet (csv)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold tracking-wider text-[#94A3B8] block mb-1">Brief Summary</label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Include custom briefs, negotiation numbers, target positions or specific recruitment comments..."
                className="w-full bg-[#020817] border border-white/5 rounded-xl p-3 text-xs text-white h-24 focus:outline-none focus:border-[#3B82F6] resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white font-bold text-xs py-2.5 rounded-xl transition-colors shadow-lg shadow-[#3B82F6]/10"
            >
              Compile & Save Report
            </button>
          </form>
        </div>

        {/* Saved List Panel (Right Column) */}
        <div className="lg:col-span-2 bg-[#0F172A] border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-2 border-b border-white/5 mb-4">
              <h3 className="text-sm font-black text-white uppercase tracking-wider">Assessment History</h3>
              <button onClick={fetchReports} className="text-[#94A3B8] hover:text-white" title="Refresh list">
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              </button>
            </div>

            {loading && reports.length === 0 && (
              <div className="py-12 text-center text-xs text-[#94A3B8]">Retrieving reports...</div>
            )}

            {!loading && reports.length === 0 && (
              <div className="py-12 text-center space-y-2">
                <AlertCircle size={28} className="text-white/10 mx-auto" />
                <p className="text-xs text-[#94A3B8]">No compiled saves found on database. Generate a report on the left or click 'Save Evaluation' inside of dashboard tabs.</p>
              </div>
            )}

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {reports.map((rep) => (
                <div key={rep.id} className="bg-[#020817] border border-white/5 p-4 rounded-2xl flex justify-between items-center gap-4 transition-all hover:border-white/10">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 relative">
                      {rep.format === 'PDF' ? (
                        <FileText size={18} className="text-red-400" />
                      ) : (
                        <FileSpreadsheet size={18} className="text-emerald-400" />
                      )}
                    </div>

                    <div className="text-left space-y-0.5">
                      <h4 className="text-xs font-bold text-white max-w-xs truncate">{rep.title}</h4>
                      <p className="text-[10px] text-[#94A3B8] font-medium block">
                        Sector: {rep.category} • Format: <span className="text-white font-mono">{rep.format}</span>
                      </p>
                      
                      <div className="flex items-center gap-1.5 text-[9px] text-[#94A3B8] pt-1">
                        <Calendar size={10} />
                        <span>{new Date(rep.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDownload(rep)}
                      className="p-2 bg-white/5 hover:bg-[#3B82F6]/10 text-[#94A3B8] hover:text-[#3B82F6] border border-white/5 rounded-xl transition-all"
                      title="Download file"
                    >
                      <Download size={14} />
                    </button>
                    
                    <button
                      onClick={() => handleDelete(rep.id)}
                      className="p-2 bg-white/5 hover:bg-red-500/10 text-[#94A3B8] hover:text-red-400 border border-white/5 rounded-xl transition-all"
                      title="Permanently Delete file"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[10px] text-[#94A3B8] font-mono bg-[#020817]/40 border border-white/5 p-2 px-3 rounded-lg flex justify-between items-center mt-4">
            <span>DATABASE MODE: {authService.isRealMode() ? 'FIREBASE CLOUD' : 'PERSISTENT SIM'}</span>
            <span>MEM: {reports.length} INDEXED</span>
          </div>
        </div>

      </div>

    </div>
  );
}
