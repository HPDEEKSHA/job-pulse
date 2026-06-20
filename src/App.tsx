import { useState, useEffect } from 'react';
import { authService, UserProfile, databaseService } from './services/firebaseService';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import CompanyInsights from './components/CompanyInsights';
import AiAssistant from './components/AiAssistant';
import ReportSection from './components/ReportSection';
import AdminPanel from './components/AdminPanel';
import LoginModal from './components/LoginModal';
import { ArrowRight, AlertTriangle, Sparkles, Database, Check } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('Software Engineer');

  // Monitor Auth Changes
  useEffect(() => {
    // Listens transparently to Firebase Auth or persistent client local simulation
    const unsubscribe = authService.onAuthStateChanged((profile) => {
      setUser(profile);
    });
    return () => unsubscribe();
  }, []);

  // Toast notifier helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    showToast(`Access Granted. Authenticated as ${profile.displayName}!`);
    
    // Automatically swap to Dashboard once logged in
    if (activeTab === 'landing') {
      setActiveTab('dashboard');
    }
  };

  const handleLogout = async () => {
    await authService.signOut();
    setUser(null);
    setActiveTab('landing');
    showToast("Session disconnected. Safe cache cleared.");
  };

  const handleAnalyzeAiRequest = (category: string) => {
    setSelectedCategory(category);
    setActiveTab('ai');
    showToast(`Prompting Gemini parameters for ${category}!`);
  };

  const handleSaveReport = async (reportBriefData: { title: string; category: string; data: any }) => {
    if (!user) {
      setIsLoginOpen(true);
      showToast("Access Restricted. Please establish a login session first.");
      return;
    }

    try {
      await databaseService.saveReport({
        userId: user.uid,
        title: reportBriefData.title,
        category: reportBriefData.category,
        timestamp: new Date().toISOString(),
        format: 'PDF',
        summary: `Hiring openings count calculated at ${reportBriefData.data.openings.toLocaleString()} with median salaries indexed at ₹${(reportBriefData.data.avgSalary/100000).toFixed(2)}L.`,
        data: reportBriefData.data
      });

      showToast("Evaluation assessment safely stored to cloud database.");
    } catch (e) {
      console.error(e);
      showToast("Failed to write to report database.");
    }
  };

  return (
    <div id="jobpulse-root" className="min-h-screen bg-[#020817] text-white flex flex-col font-sans relative overflow-x-hidden antialiased select-none">
      
      {/* Background radial overlays */}
      <div className="absolute top-0 left-0 right-0 h-[450px] bg-gradient-to-b from-[#3B82F6]/5 to-transparent pointer-events-none z-0"></div>
      <div className="absolute -top-[150px] left-[20%] w-[500px] h-[500px] bg-[#3B82F6]/5 rounded-full blur-3xl pointer-events-none z-0"></div>
      
      {/* Core Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col justify-between">
        
        {/* Top Navbar Header */}
        <Header
          user={user}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLoginClick={() => setIsLoginOpen(true)}
          onLogoutClick={handleLogout}
        />

        {/* Global Floating Toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#1E293B] border-2 border-[#3B82F6] text-white text-xs font-bold py-3.5 px-5 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-2 duration-200">
            <Check size={16} className="text-[#3B82F6]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Dynamic Views Switcher Routing */}
        <main className="flex-grow my-4">
          
          {/* VIEW: LANDING PAGE */}
          {activeTab === 'landing' && (
            <LandingPage
              onStartExploring={() => setActiveTab('dashboard')}
              onLoginClick={() => setIsLoginOpen(true)}
            />
          )}

          {/* VIEW: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <Dashboard
              onAnalyzeAiRequest={handleAnalyzeAiRequest}
              onSaveReportClick={handleSaveReport}
            />
          )}

          {/* VIEW: COMPANIES INSIGHTS */}
          {activeTab === 'companies' && (
            <CompanyInsights
              initialCompanies={[]}
            />
          )}

          {/* VIEW: AI WORKSPACE */}
          {activeTab === 'ai' && (
            <AiAssistant
              user={user}
              selectedCategory={selectedCategory}
            />
          )}

          {/* VIEW: REPORTS AREA */}
          {activeTab === 'reports' && (
            <ReportSection
              user={user}
              onLoginRequest={() => setIsLoginOpen(true)}
            />
          )}

          {/* VIEW: ADMIN CONTROL */}
          {activeTab === 'admin' && (
            <AdminPanel
              user={user}
            />
          )}

        </main>

        {/* Global Footer Details */}
        <footer id="footer-details" className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#94A3B8] font-medium">
          <div className="flex flex-wrap items-center gap-6 justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              JobPulse Analytics Engine Live
            </span>
            <span>Data Feeds: Consolidated Industry Indexes</span>
            <span>Release v2.56-Enterprise</span>
          </div>
          
          <div className="flex items-center gap-2 text-[10px] text-[#94A3B8]/60 font-mono tracking-wide leading-none uppercase">
            <span>Access Mode: {user ? (user.isAdmin ? 'ADMINISTRATOR' : 'SECURE_CLIENT') : 'GUEST_MODE'}</span>
            <span>//</span>
            <span>ID: JP-6619-MARKET-X</span>
          </div>
        </footer>

      </div>

      {/* Primary Overlay Account Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

    </div>
  );
}
