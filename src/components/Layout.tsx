import React, { useState, useEffect } from "react";
import { 
  Home, 
  List, 
  PhoneCall, 
  TrendingUp, 
  Wallet, 
  ShoppingCart, 
  UserPlus, 
  Settings, 
  LogOut,
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  MessageCircle
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userProfile: any;
  handleLogout: () => void;
}

export default function Layout({ children, activeTab, setActiveTab, userProfile, handleLogout }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "logs", label: "Logs", icon: List },
    { id: "numbers", label: "Numbers", icon: PhoneCall },
    { id: "followers", label: "Followers Boost", icon: TrendingUp, badge: "Hot" },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "orders", label: "Orders", icon: ShoppingCart },
    { id: "referral", label: "Referral", icon: UserPlus, badge: "New" },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0A15] text-slate-900 dark:text-slate-200 flex font-sans selection:bg-indigo-500/30 transition-colors duration-300">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0A0713] border-r border-white/5 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-20 flex items-center px-6 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3 w-full">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1.5 shrink-0">
              {/* placeholder logo */}
              <div className="w-full h-full bg-[#0A0713] rounded flex items-center justify-center text-white font-black text-xl leading-none">
                P
              </div>
            </div>
            <div className="font-bold text-lg text-white">TOOLZHUB</div>
            <button className="lg:hidden ml-auto text-slate-400" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5"/>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-1 px-4 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
                  isActive 
                    ? "bg-indigo-600/10 text-indigo-400" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full"></div>
                )}
                <Icon className={`w-5 h-5 ${isActive ? "text-indigo-400" : ""}`} />
                <span className="font-medium text-sm">{item.label}</span>
                {item.badge && (
                  <span className={`ml-auto text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-md ${
                    item.badge === 'Hot' ? 'bg-red-500 text-white' : 'bg-red-500/20 text-red-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="mt-auto pt-6 border-t border-white/5">
             <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium text-sm">Logout</span>
             </button>
          </div>
        </div>

        {/* Social Support Sidebar Footer */}
        <div className="p-4 flex gap-3 justify-center items-center border-t border-white/5">
          <a href="https://t.me/+2349078061599" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-500/20 hover:text-indigo-400 text-slate-400 transition-colors">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.32-.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.896-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B0A15]">
        {/* Top Navbar */}
        <header className="h-20 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-[#0B0A15] shrink-0 sticky top-0 z-40 transition-colors">
          <div className="flex items-center justify-between h-full px-4 lg:px-8">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
              >
                {theme === "dark" ? <Sun className="w-5 h-5"/> : <Moon className="w-5 h-5" />}
              </button>
              
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors relative"
                >
                  <Bell className="w-5 h-5"/>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-[#0B0A15]"></span>
                </button>
                
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl shadow-xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
                      <h3 className="font-bold dark:text-white">Notifications</h3>
                      <button className="text-xs text-indigo-500 hover:text-indigo-600 font-bold">Mark all as read</button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      <div className="p-4 border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                            <Bell className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-sm font-bold dark:text-white">Welcome to TOOLZHUB</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Start exploring our premium services today.</p>
                            <span className="text-[10px] font-bold text-slate-400 mt-2 block">Just now</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-white/10">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold shrink-0">
                  {userProfile?.username ? userProfile.username.substring(0, 2).toUpperCase() : 'SS'}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-bold truncate max-w-[120px]">{userProfile?.fullName || "Sulaimon Sheriff"}</div>
                </div>
              </div>

              <div className="hidden lg:flex items-center gap-3 ml-2">
                <div className="bg-slate-100 border border-slate-200 dark:bg-[#0f0d1a] dark:border-white/5 px-4 py-2 rounded-xl text-right shrink-0">
                  <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Available Balance</div>
                  <div className="text-sm font-black dark:text-white">NGN {userProfile?.balanceNgn?.toLocaleString() || "0"}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto w-full p-4 lg:p-8 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-white/10 relative">
          {children}
        </div>
      </main>

      {/* Persistent Customer Support Widget */}
      <a 
        href="https://t.me/+2349078061599" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 shadow-2xl p-2 rounded-full cursor-pointer hover:scale-105 transition-transform"
      >
        <div className="hidden sm:block pl-4 py-1 pr-1 border-r border-slate-200 dark:border-white/5">
           <div className="text-xs font-bold dark:text-white">TOOLZHUB Support</div>
           <div className="text-xs text-slate-500 whitespace-nowrap">Hi, how can we help?</div>
        </div>
        <div className="w-12 h-12 bg-[#0088cc] rounded-full flex items-center justify-center text-white shrink-0 relative">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.32-.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.896-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
          <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
        </div>
      </a>
    </div>
  );
}
