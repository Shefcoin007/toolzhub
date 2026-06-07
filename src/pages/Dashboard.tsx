import React from "react";
import { ArrowRight, List, PhoneCall, Wallet } from "lucide-react";

interface DashboardProps {
  userFullName: string;
  setActiveTab: (tab: string) => void;
}

export default function Dashboard({ userFullName, setActiveTab }: DashboardProps) {
  return (
    <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      
      <div className="flex items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-200 dark:bg-white/5 rounded-xl flex items-center justify-center shrink-0">
             <svg className="w-5 h-5 dark:text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
          </div>
          Welcome back, {userFullName.split(' ')[0]}! <span className="animate-wave inline-block origin-bottom-right">👋</span>
        </h1>
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">Here's what's happening with your account today</p>

      <div className="bg-indigo-50 border border-indigo-100 dark:bg-[#1a172c]/40 dark:border-indigo-500/20 p-4 rounded-xl flex items-start gap-3">
        <div className="w-5 h-5 mt-0.5 text-indigo-600 dark:text-indigo-400">
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </div>
        <div className="text-sm text-indigo-900 dark:text-slate-300 leading-relaxed font-medium">
          <strong className="dark:text-indigo-300 font-bold">Quick Tip:</strong> Use the cards below to navigate to different sections of your account. Each section provides specialized tools and insights for managing your services.
        </div>
      </div>

      <div className="pt-4">
        <h2 className="text-2xl font-bold dark:text-white mb-6">Main Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <button onClick={() => setActiveTab('logs')} className="text-left group bg-white border border-slate-200 dark:bg-[#141221] dark:border-white/5 rounded-2xl p-6 hover:border-indigo-500/50 dark:hover:bg-[#1a172c] transition-all relative overflow-hidden h-full flex flex-col">
            <div className="flex items-start justify-between mb-6">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300">
                   <List className="w-6 h-6"/>
                 </div>
                 <div>
                   <h3 className="text-lg font-bold dark:text-white leading-tight">Logs Dashboard</h3>
                   <span className="text-[10px] bg-slate-100 dark:bg-white/5 font-bold px-2 py-0.5 rounded text-slate-500 mt-1 inline-block">Total Logs</span>
                 </div>
               </div>
               <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Manage and view your logs, track sales, and monitor performance</p>
            <ul className="space-y-2.5 mt-auto">
              {['View all logs', 'Buy logs', 'Analytics', 'Export data'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>{item}
                </li>
              ))}
            </ul>
          </button>

          <button onClick={() => setActiveTab('numbers')} className="text-left group bg-white border border-slate-200 dark:bg-[#141221] dark:border-white/5 rounded-2xl p-6 hover:border-indigo-500/50 dark:hover:bg-[#1a172c] transition-all relative overflow-hidden h-full flex flex-col">
            <div className="flex items-start justify-between mb-6">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300">
                   <PhoneCall className="w-6 h-6"/>
                 </div>
                 <div>
                   <h3 className="text-lg font-bold dark:text-white leading-tight">Numbers Platform</h3>
                   <span className="text-[10px] bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 font-bold px-2 py-0.5 rounded mt-1 inline-block">Available</span>
                 </div>
               </div>
               <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Access phone numbers for verification, SMS services, and more</p>
            <ul className="space-y-2.5 mt-auto">
              {['Multiple servers', 'Real-time availability', 'Instant activation', '24/7 support'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>{item}
                </li>
              ))}
            </ul>
          </button>

          <button onClick={() => setActiveTab('wallet')} className="text-left group bg-white border border-slate-200 dark:bg-[#141221] dark:border-white/5 rounded-2xl p-6 hover:border-indigo-500/50 dark:hover:bg-[#1a172c] transition-all relative overflow-hidden h-full flex flex-col">
            <div className="flex items-start justify-between mb-6">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-xl flex items-center justify-center text-slate-700 dark:text-slate-300">
                   <Wallet className="w-6 h-6"/>
                 </div>
                 <div>
                   <h3 className="text-lg font-bold dark:text-white leading-tight">Wallet & Transactions</h3>
                   <span className="text-[10px] bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 font-bold px-2 py-0.5 rounded mt-1 inline-block">Balance</span>
                 </div>
               </div>
               <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Manage your balance, view transactions, and handle payments</p>
            <ul className="space-y-2.5 mt-auto">
              {['Fund wallet', 'View transactions', 'Withdraw funds', 'Payment history'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>{item}
                </li>
              ))}
            </ul>
          </button>

        </div>
      </div>

    </div>
  );
}
