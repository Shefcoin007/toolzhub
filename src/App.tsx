import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs";
import Numbers from "./pages/Numbers";
import { Followers, Referrals, SettingsProfile } from "./pages/OtherPages";
import WalletFunds from "./components/WalletFunds";
import { UserCheck, X } from "lucide-react";
import { UserProfile } from "./types";

export default function App() {
  const [viewState, setViewState] = useState<"landing" | "dashboard">("landing");
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Auth State
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile({
      id: "usr-" + Math.floor(Math.random() * 900000),
      email: authEmail,
      phone: authPhone || "+234 000 000 0000",
      username: authName || authEmail.split("@")[0],
      fullName: authName || "User",
      balanceNgn: 0,
      onboardingStep: "completed",
      joinedAt: new Date().toLocaleDateString()
    });
    setShowAuthModal(false);
    if (viewState === "landing") setViewState("dashboard");
  };

  const handleLogout = () => {
    setUserProfile(null);
    setViewState("landing");
  }

  const renderDashboardContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard userFullName={userProfile?.fullName || 'User'} setActiveTab={setActiveTab} />;
      case "logs":
        return <Logs />;
      case "numbers":
        return <Numbers />;
      case "followers":
        return <Followers />;
      case "wallet":
        return <WalletFunds currentBalanceNgn={userProfile?.balanceNgn || 0} onBalanceUpdated={(b) => setUserProfile(prev => prev ? {...prev, balanceNgn: b} : null)} />;
      case "orders":
        return (
          <div className="max-w-4xl mx-auto py-12 text-center">
            <svg className="w-20 h-20 text-slate-300 dark:text-white/5 mx-auto mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <h3 className="text-xl font-bold dark:text-white mb-2">No Orders Found</h3>
            <p className="text-slate-500 text-sm">You haven't placed any orders yet. Visit Logs or Numbers.</p>
          </div>
        );
      case "referral":
        return <Referrals />;
      case "settings":
        return <SettingsProfile userProfile={userProfile} />;
      default:
        return <Dashboard userFullName={userProfile?.fullName || 'User'} setActiveTab={setActiveTab} />;
    }
  };

  if (viewState === "landing") {
    return (
      <div className="min-h-screen">
        <LandingPage onEnterDashboard={() => {
          if (userProfile) setViewState("dashboard");
          else setShowAuthModal(true);
        }} />
        {showAuthModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
             <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative transition-all">
               <button onClick={() => setShowAuthModal(false)} className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                 <X className="w-5 h-5" />
               </button>
               <div className="text-center mb-6">
                 <div className="w-12 h-12 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-3">
                   <UserCheck className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 dark:text-white">{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
                 <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">Sign in to TOOLZHUB system.</p>
               </div>
               <form onSubmit={handleAuthSubmit} className="space-y-4">
                 {authMode === "register" && (
                   <div className="space-y-1.5">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Username</label>
                     <input type="text" placeholder="Your name" value={authName} onChange={(e) => setAuthName(e.target.value)} required className="w-full text-sm px-4 py-3 rounded-xl border focus:border-indigo-500 outline-none bg-slate-50 border-slate-200 text-slate-900 dark:bg-[#0B0A15] dark:border-white/5 dark:text-white" />
                   </div>
                 )}
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Email Address</label>
                   <input type="email" placeholder="client@domain.com" value={authEmail} onChange={(e) => setAuthEmail(e.target.value)} required className="w-full text-sm px-4 py-3 rounded-xl border focus:border-indigo-500 outline-none bg-slate-50 border-slate-200 text-slate-900 dark:bg-[#0B0A15] dark:border-white/5 dark:text-white" />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Password</label>
                   <input type="password" placeholder="••••••••" value={authPassword} onChange={(e) => setAuthPassword(e.target.value)} required minLength={6} className="w-full text-sm px-4 py-3 rounded-xl border focus:border-indigo-500 outline-none bg-slate-50 border-slate-200 text-slate-900 dark:bg-[#0B0A15] dark:border-white/5 dark:text-white" />
                 </div>
                 {authMode === "register" && (
                   <div className="space-y-1.5">
                     <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Phone Number (Optional)</label>
                     <input type="tel" placeholder="+234..." value={authPhone} onChange={(e) => setAuthPhone(e.target.value)} className="w-full text-sm px-4 py-3 rounded-xl border focus:border-indigo-500 outline-none bg-slate-50 border-slate-200 text-slate-900 dark:bg-[#0B0A15] dark:border-white/5 dark:text-white" />
                   </div>
                 )}
                 <button type="submit" className="cursor-pointer w-full mt-2 text-sm font-bold py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all text-center block">
                   {authMode === 'login' ? 'Sign In' : 'Create Account'}
                 </button>
                 <div className="text-center pt-2">
                   <button type="button" onClick={() => setAuthMode(authMode === "login" ? "register" : "login")} className="cursor-pointer text-sm font-semibold text-indigo-500 hover:underline">
                     {authMode === 'login' ? 'No account? Register here' : 'Already have an account? Sign In'}
                   </button>
                 </div>
               </form>
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      userProfile={userProfile}
      handleLogout={handleLogout}
    >
      {renderDashboardContent()}
    </Layout>
  );
}
