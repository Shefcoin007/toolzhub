import React from "react";
import { ArrowRight, ShieldCheck, Zap, Globe, Package, ShoppingCart, CheckCircle2, BarChart3, Lock } from "lucide-react";

interface LandingPageProps {
  onEnterDashboard: () => void;
}

export default function LandingPage({ onEnterDashboard }: LandingPageProps) {
  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500/30 selection:text-indigo-700 dark:selection:text-indigo-200 
      bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300" id="landing-page">
      
      {/* Navbar Minimal */}
      <nav className="absolute top-0 left-0 right-0 z-50 border-b border-slate-200 dark:border-white/5 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 p-2 flex items-center justify-center shadow-lg shadow-indigo-600/35 border border-indigo-400/20">
              <svg className="w-full h-full text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.886H3.883l4.814 3.498L6.785 18.27 12 14.77l5.215 3.5 1.912-5.886-1.912-5.886z" />
              </svg>
            </div>
            <span className="text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors">
              Toolzhub <span className="text-[9px] uppercase tracking-widest bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20 px-1.5 py-0.5 rounded font-bold">PRO</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#catalog" className="hover:text-slate-900 dark:hover:text-white transition-colors">Catalog</a>
            <a href="#reviews" className="hover:text-slate-900 dark:hover:text-white transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onEnterDashboard}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors hidden sm:block"
            >
              Sign In
            </button>
            <button 
              onClick={onEnterDashboard}
              className="cursor-pointer group flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-indigo-600/20"
            >
              <span className="hidden sm:inline">Enter Dashboard</span>
              <span className="sm:hidden">Enter</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-4 sm:px-6 border-b border-slate-200 dark:border-white/5 transition-colors">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 dark:bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none transition-colors"></div>
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-emerald-600/5 dark:bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none transition-colors"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-950/50 backdrop-blur-sm border border-indigo-200 dark:border-indigo-500/30 text-xs font-semibold text-indigo-600 dark:text-indigo-300 shadow-sm sm:shadow-xl mx-auto transition-colors">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Live & Stock Refreshed
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.05] max-w-5xl mx-auto font-display transition-colors">
            The Elite Marketplace for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 dark:from-indigo-400 dark:via-sky-400 dark:to-emerald-400 drop-shadow-sm">Digital Assets</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium transition-colors">
            Instantly acquire pre-warmed ad accounts, premium residential proxies, and secure VPN routing nodes. Fully automated delivery.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button 
              onClick={onEnterDashboard}
              className="cursor-pointer flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-sm font-bold transition-all shadow-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              Browse Catalog
            </button>
            <button 
              onClick={onEnterDashboard}
              className="cursor-pointer flex w-full sm:w-auto items-center justify-center gap-2 px-8 py-3.5 sm:py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 dark:bg-slate-900/50 dark:backdrop-blur-md dark:hover:bg-slate-800 dark:border-slate-700 dark:text-white rounded-2xl text-sm font-medium transition-all"
            >
              View Documentation
            </button>
          </div>

          {/* Social Proof metrics */}
          <div className="pt-16 sm:pt-20 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 max-w-4xl mx-auto text-center relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent pointer-events-none -bottom-20 h-40 z-20 transition-colors"></div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-5xl font-black font-display text-slate-900 dark:text-white transition-colors">2.5M+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">Logs Delivered</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-5xl font-black font-display text-slate-900 dark:text-white transition-colors">12k+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">Active Users</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-5xl font-black font-display text-slate-900 dark:text-white transition-colors">99.9%</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">Uptime</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-5xl font-black font-display text-emerald-500 dark:text-emerald-400 transition-colors">&lt;1s</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 font-bold mt-2">Delivery Speed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-white/5 relative transition-colors">
        <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white font-display transition-colors">Engineered for Scale</h2>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 transition-colors">Everything you need to automate workflows and scale your operations without friction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 border rounded-3xl p-6 sm:p-8 space-y-6 md:col-span-2 relative overflow-hidden group transition-colors shadow-sm">
              <div className="absolute right-0 bottom-0 text-slate-200 dark:text-slate-800/50 transform translate-x-4 translate-y-8 group-hover:scale-110 transition-transform duration-500">
                <Zap size={140} strokeWidth={1} />
              </div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 rounded-2xl flex items-center justify-center border relative z-10 transition-colors">
                <Zap className="w-6 h-6" />
              </div>
              <div className="relative z-10 max-w-sm">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Instant Automated Delivery</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                  No waiting around. The moment your deposit clears, your wallet is credited and digital assets are dispatched instantly to your dashboard.
                </p>
              </div>
            </div>

            <div className="bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 border rounded-3xl p-6 sm:p-8 space-y-6 transition-colors shadow-sm">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-500/10 dark:border-indigo-500/20 dark:text-indigo-400 rounded-2xl flex items-center justify-center border transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Secure & Private</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                  Clean logs format delivery. Encrypted databases ensure your parameters remain completely confidential.
                </p>
              </div>
            </div>

            <div className="bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 border rounded-3xl p-6 sm:p-8 space-y-6 transition-colors shadow-sm">
              <div className="w-12 h-12 bg-sky-50 text-sky-600 border-sky-100 dark:bg-sky-500/10 dark:border-sky-500/20 dark:text-sky-400 rounded-2xl flex items-center justify-center border transition-colors">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Global Nodes</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                  Access premium proxies spanning over 150+ countries.
                </p>
              </div>
            </div>

            <div className="bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 border rounded-3xl p-6 sm:p-8 space-y-6 md:col-span-2 overflow-hidden relative group transition-colors shadow-sm">
              <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-indigo-50 dark:from-indigo-500/10 to-transparent pointer-events-none transition-colors"></div>
              <div className="w-12 h-12 bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-500/10 dark:border-purple-500/20 dark:text-purple-400 rounded-2xl flex items-center justify-center border relative z-10 transition-colors">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="relative z-10 max-w-sm">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Seamless API Integrity</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
                  A high-availability endpoints architecture that connects reliably directly to your platform tools.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Catalog Preview */}
      <section id="catalog" className="py-16 sm:py-24 px-4 sm:px-6 bg-white dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800/50 relative transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end mb-10 gap-4 md:gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display mb-3 sm:mb-4 transition-colors">Premium Category Modules</h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 transition-colors">Discover our expansive collection of operational units and profiles.</p>
            </div>
            <button 
              onClick={onEnterDashboard}
              className="cursor-pointer text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 flex items-center gap-1 group whitespace-nowrap"
            >
              View Full Catalog <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Social Profiles", tag: "Social", icon: "facebook", count: "1,204 in stock" },
              { title: "Proxy IPs", tag: "Network", icon: "globe", count: "89 nodes ready" },
              { title: "Verifications", tag: "Strategy", icon: "shield", count: "3 modules" },
              { title: "Aged Assets", tag: "Authority", icon: "twitter", count: "14 in stock" }
            ].map((cat, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 transition-colors shadow-sm cursor-default">
                <div className="w-10 h-10 rounded-xl bg-white text-indigo-600 border-slate-200 dark:bg-slate-900 border dark:border-slate-800 flex items-center justify-center dark:text-indigo-400 font-bold mb-4 sm:mb-6 font-sans shadow-sm transition-colors">
                  {cat.icon === 'facebook' ? 'F' : cat.icon === 'twitter' ? 'X' : cat.icon === 'globe' ? 'IP' : '★'}
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-200 mb-1 transition-colors">{cat.title}</h4>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{cat.tag}</span>
                  <span className="text-[10px] font-mono text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-500/10 px-2 py-0.5 rounded transition-colors">{cat.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Testimonial Section */}
      <section id="reviews" className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 relative transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white font-display mb-10 sm:mb-16 text-center max-w-2xl transition-colors">
            Trusted by Elite Agencies & Developers Worldwide
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[
              { name: "Alex R.", role: "Lead Dev", text: "The cleanest proxies I've sourced. The fetching API is incredibly agile. Delivery is truly instant." },
              { name: "Michael T.", role: "Ad Strategist", text: "Having aged profiles out of the box saves us weeks of warmup. Super high trust scores so far." },
              { name: "Sarah K.", role: "Agency Owner", text: "Brilliant platform. Operations are streamlined and I'm able to coordinate asset fetching with absolute ease." }
            ].map((review, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl relative shadow-sm transition-colors">
                <div className="flex text-amber-400 mb-4 gap-1">
                  {[...Array(5)].map((_, j) => <svg key={j} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>)}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic transition-colors">"{review.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 flex items-center justify-center font-bold font-display transition-colors">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white transition-colors">{review.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-slate-200 dark:border-slate-800 relative z-10 overflow-hidden transition-colors bg-white dark:bg-slate-950">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white font-display transition-colors">Start Automating Today</h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 transition-colors">Join the platform that defines modern digital asset procurement. Secure, rapid, and fully scalable.</p>
          <div className="flex justify-center pt-4">
            <button 
              onClick={onEnterDashboard}
              className="cursor-pointer group flex items-center w-full sm:w-auto justify-center gap-2 px-8 py-3.5 sm:py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-base font-bold transition-all shadow-xl shadow-indigo-600/20"
            >
              Access Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-xs text-slate-600 dark:text-slate-400 font-medium transition-colors">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> Transparent Pricing</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> Instant Delivery</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> Secure Storage</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800/80 pt-12 sm:pt-16 pb-8 px-4 sm:px-6 transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10 sm:mb-12">
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center border border-indigo-400/20">
                <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m12 3-1.912 5.886H3.883l4.814 3.498L6.785 18.27 12 14.77l5.215 3.5 1.912-5.886-1.912-5.886z" />
                </svg>
              </div>
              <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white transition-colors">Toolzhub PRO</span>
            </div>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              Enterprise digital asset marketplace. Dedicated to providing highly viable proxy nodes and operations architectures.
            </p>
          </div>
          <div>
            <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800 pb-2 transition-colors">Platform</h4>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 transition-colors">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Catalog Registry</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Funding Options</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider mb-4 border-b border-slate-200 dark:border-slate-800 pb-2 transition-colors">Legal & Support</h4>
            <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400 transition-colors">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Contact Team</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500 font-medium transition-colors">
          <p className="text-center md:text-left">© {new Date().getFullYear()} Toolzhub. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5"><Lock className="w-3 h-3" /> Encrypted Data</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
