import React, { useState } from "react";
import { Search, Info, ArrowRight, ShieldCheck, Globe, Clock, ChevronLeft, CreditCard } from "lucide-react";

export default function Numbers() {
  const [activeServer, setActiveServer] = useState<number | null>(null);

  if (activeServer === 1) return <ServerOne onBack={() => setActiveServer(null)} />;
  if (activeServer === 2) return <ServerTwo onBack={() => setActiveServer(null)} />;

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6">
         <div className="w-10 h-10 bg-slate-200 dark:bg-white/5 rounded-xl flex items-center justify-center shrink-0 text-indigo-500">
           <PhoneIcon />
         </div>
         <h1 className="text-xl font-bold dark:text-white">Choose your preferred number server</h1>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          placeholder="Search platforms by name, features, or description..."
          className="w-full bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl pl-12 pr-4 py-4 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white shadow-sm"
        />
      </div>

      <div className="bg-indigo-50 border border-indigo-100 dark:bg-[#1a172c]/40 dark:border-indigo-500/20 p-4 rounded-xl flex items-start gap-3">
        <div className="mt-0.5 text-indigo-600 dark:text-indigo-400">
           <Info className="w-5 h-5" />
        </div>
        <div className="text-sm text-indigo-900 dark:text-slate-300">
          <strong className="font-bold dark:text-indigo-300">Pro Tip:</strong> Each platform offers different features and coverage. Choose based on your specific needs and target region.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-[#2d2252] rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden group">
          <div className="absolute right-6 top-6 w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-colors">
            <ArrowRight className="w-5 h-5" />
          </div>
          <div className="w-14 h-14 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
            <GlobeGlobeIcon />
          </div>
          <h2 className="text-2xl font-bold dark:text-white mb-2">Server 1</h2>
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 mb-6 block">FAST & RELIABLE</span>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mb-8">
            Rent virtual numbers from dozens of countries with instant SMS delivery and automatic refunds on cancellation.
          </p>

          <ul className="space-y-4 mt-auto mb-8">
            {['Multi-country coverage', 'Real-time SMS delivery', 'Auto-refund on cancel'].map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                {feat}
              </li>
            ))}
          </ul>

          <button onClick={() => setActiveServer(1)} className="w-full bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-bold text-sm py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
            Access Server 1 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-emerald-50/50 dark:bg-[#0d1f1c] border border-emerald-100 dark:border-[#163832] rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden group">
          <div className="absolute right-6 top-6 w-10 h-10 rounded-full bg-emerald-100 dark:bg-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors text-emerald-600 dark:text-emerald-500">
            <ArrowRight className="w-5 h-5" />
          </div>
          <div className="w-14 h-14 bg-emerald-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
            <GlobeGlobeIcon dark />
          </div>
          <h2 className="text-2xl font-bold dark:text-white mb-2">Server 2</h2>
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-500 mb-6 block">GLOBAL COVERAGE</span>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm mb-8">
            Access SIM-based virtual numbers worldwide with the highest success rate in the industry and round-the-clock support.
          </p>

          <ul className="space-y-4 mt-auto mb-8">
            {['SIM-based numbers', 'High success rate', '24/7 support'].map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                {feat}
              </li>
            ))}
          </ul>

          <button onClick={() => setActiveServer(2)} className="w-full bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-sm py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
            Access Server 2 <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ServerOne({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState("available");

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
      <div className="flex items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <button onClick={onBack} className="w-10 h-10 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-5 h-5 dark:text-white" />
        </button>
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Server 1</h1>
          <p className="text-sm text-slate-500">Rent temporary phone numbers for SMS verification</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="bg-white border border-slate-200 dark:bg-[#0f0d1a] dark:border-white/5 px-4 py-2 rounded-xl text-right">
             <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Available Balance</div>
             <div className="text-sm font-black dark:text-white">NGN 0</div>
          </div>
        </div>
      </div>

      <div className="flex border-b border-slate-200 dark:border-white/5">
        {[
          { id: 'available', label: 'Available Services', icon: ShoppingBagIcon },
          { id: 'active', label: 'Active Rentals', icon: Clock },
          { id: 'history', label: 'Rental History', icon: HistoryIcon }
        ].map(t => {
          const isActive = tab === t.id;
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-6 py-4 font-bold text-sm border-b-2 transition-colors ${isActive ? "border-indigo-500 text-indigo-500" : "border-transparent text-slate-500 hover:text-slate-300"}`}>
              <Icon className="w-4 h-4"/> {t.label}
            </button>
          )
        })}
      </div>

      {tab === 'available' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
             <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" placeholder="Search by service or country..." className="w-full bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white" />
             </div>
             <div className="relative md:w-64">
                <select className="w-full bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3.5 text-sm font-medium dark:text-white appearance-none outline-none">
                  <option>All Countries</option>
                  <option>us United States</option>
                  <option>gb United Kingdom</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </div>
             </div>
          </div>

          <div>
             <div className="flex items-center gap-3 mb-4">
               <h3 className="font-bold text-lg dark:text-white">us United States</h3>
               <span className="text-[10px] bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded font-bold text-slate-500">45 Services</span>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {[
                 { name: "Whatsapp", price: "NGN 1,500", stock: 208, color: "bg-indigo-500" },
                 { name: "Telegram", price: "NGN 2,000", stock: 70, color: "bg-amber-500" },
                 { name: "Whatsapp (Anti-Ban)", price: "NGN 2,500", stock: 55, color: "bg-indigo-600" },
                 { name: "Signal", price: "NGN 900", stock: 34, color: "bg-blue-500" },
                 { name: "Facebook", price: "NGN 900", stock: 15, color: "bg-sky-500" },
                 { name: "Plenty of Fish (POF)", price: "NGN 1,500", stock: 11, color: "bg-pink-500" },
               ].map((svc, i) => (
                 <div key={i} className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl p-5 flex flex-col justify-between group">
                    <div className="flex items-start justify-between mb-6">
                       <div>
                         <h4 className="font-bold dark:text-[#8c82ff] mb-1">{svc.name}</h4>
                         <p className="text-xs text-slate-500">us United States</p>
                       </div>
                       <div className="flex items-center gap-1 text-slate-400 text-xs font-bold">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                          {svc.stock}
                       </div>
                    </div>
                    <div className="bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-bold text-xs py-1.5 px-3 rounded-lg self-start mb-6">
                      {svc.price}
                    </div>
                    <button className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-indigo-600/20 dark:hover:bg-indigo-600/40 text-slate-700 dark:text-indigo-400 font-bold text-sm py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
                       <CreditCard className="w-4 h-4"/> Rent Number
                    </button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      )}

      {(tab === 'active' || tab === 'history') && (
        <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-16 flex flex-col items-center justify-center text-center">
           <svg className="w-20 h-20 text-slate-300 dark:text-white/5 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M12 18h.01"/><path d="M8 2h8"/><path d="M12 12v-2"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg>
           <h3 className="text-xl font-bold dark:text-indigo-400 mb-2">No Data Found</h3>
           <p className="text-slate-500 text-sm">We couldn't find any data matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

function ServerTwo({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState("available");
  const [step, setStep] = useState(1);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
       <div className="flex items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <button onClick={onBack} className="w-10 h-10 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-5 h-5 dark:text-white" />
        </button>
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Server 2 — All Countries</h1>
          <p className="text-sm text-slate-500">SIM-based numbers from all countries</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="bg-white border border-slate-200 dark:bg-[#0f0d1a] dark:border-white/5 px-4 py-2 rounded-xl text-right">
             <div className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">Available Balance</div>
             <div className="text-sm font-black dark:text-white">NGN 0</div>
          </div>
        </div>
      </div>

      <div className="flex border-b shadow-sm border-slate-200 dark:border-white/5">
        {[
          { id: 'available', label: 'Available Services', icon: ShoppingBagIcon },
          { id: 'active', label: 'Active Rentals', icon: Clock },
          { id: 'history', label: 'Rental History', icon: HistoryIcon }
        ].map(t => {
          const isActive = tab === t.id;
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-2 px-6 py-4 font-bold text-sm border-b-2 transition-colors ${isActive ? "border-indigo-500 text-indigo-500" : "border-transparent text-slate-500 hover:text-slate-300"}`}>
              <Icon className="w-4 h-4"/> {t.label}
            </button>
          )
        })}
      </div>

      {tab === 'available' && (
        <div className="max-w-2xl mx-auto py-12">
           <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-3xl p-8">
              
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold dark:text-white mb-2">{step === 1 ? 'Country Selection' : step === 2 ? 'Service Selection' : 'Review Selection'}</h2>
                <p className="text-sm text-slate-500">{step === 1 ? 'Select a country from our list of available countries' : 'Select the service you\'d like to activate'}</p>
              </div>

              <div className="flex items-center justify-center gap-4 mb-8">
                {[1, 2, 3].map((s, i) => (
                  <React.Fragment key={s}>
                     <div className="flex flex-col items-center gap-2">
                       <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= s ? 'bg-indigo-500 text-white' : 'bg-slate-100 dark:bg-white/10 text-slate-400'}`}>
                         {s}
                       </div>
                       <span className={`text-xs font-bold ${step >= s ? 'text-indigo-500' : 'text-slate-500'}`}>
                         {s === 1 ? 'Country' : s === 2 ? 'Service' : 'Review'}
                       </span>
                     </div>
                     {i < 2 && (
                       <div className={`w-16 h-0.5 mb-6 ${step > s ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-white/10'}`}></div>
                     )}
                  </React.Fragment>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <div className="relative shadow-sm rounded-xl overflow-hidden">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" placeholder="Search countries..." className="w-full bg-slate-50 dark:bg-[#0f0d1a] border border-slate-200 dark:border-white/5 pl-12 pr-4 py-4 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white" />
                  </div>

                  <div className="space-y-2 mt-6">
                    <div className="text-xs font-bold bg-slate-100 dark:bg-[#0f0d1a] px-4 py-2 rounded-lg dark:text-slate-400">A</div>
                    {[
                      { name: "Afghanistan", flag: "🇦🇫" },
                      { name: "Albania", flag: "🇦🇱" },
                      { name: "Algeria", flag: "🇩🇿" }
                    ].map(c => (
                      <button key={c.name} onClick={() => { setSelectedCountry(c.name); setStep(2); }} className="w-full flex items-center gap-3 p-4 border border-slate-200 dark:border-white/5 rounded-xl bg-white dark:bg-[#141221] hover:border-indigo-500 transition-colors text-sm font-bold dark:text-white">
                         <span className="text-xl">{c.flag}</span> {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="relative shadow-sm rounded-xl overflow-hidden mb-6">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input type="text" placeholder="Search services..." className="w-full bg-slate-50 dark:bg-[#0f0d1a] border border-slate-200 dark:border-white/5 pl-12 pr-4 py-4 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white" />
                  </div>

                  <div className="space-y-3">
                     {[
                       { name: "Airbnb", stock: "6,032 psc", price: "NGN 234.00" },
                       { name: "Amazon", stock: "12,450 psc", price: "NGN 155.00" },
                       { name: "Apple", stock: "7880 psc", price: "NGN 195.00" }
                     ].map(c => (
                       <button key={c.name} onClick={() => setStep(3)} className="w-full flex flex-col items-start gap-2 p-5 border border-slate-200 dark:border-white/5 rounded-xl bg-white dark:bg-[#141221] hover:border-indigo-500 transition-colors group">
                          <div className="flex justify-between w-full">
                            <span className="font-bold dark:text-white">{c.name}</span>
                            <svg className="w-5 h-5 text-slate-400 group-hover:text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                          </div>
                          <span className="text-xs text-slate-500">{c.stock}</span>
                          <span className="text-sm font-bold dark:text-indigo-400 mt-2">{c.price}</span>
                       </button>
                     ))}
                  </div>
                  <button onClick={() => setStep(1)} className="mt-6 text-sm text-slate-500 font-bold hover:dark:text-white">Go Back</button>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                   <div className="border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden">
                     <div className="p-4 border-b border-slate-200 dark:border-white/5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">COUNTRY</span>
                        <div className="font-bold dark:text-white flex items-center gap-2">🇦🇫 Afghanistan</div>
                     </div>
                     <div className="p-4 border-b border-slate-200 dark:border-white/5">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">SERVICE</span>
                        <div className="font-bold dark:text-white flex items-center gap-2">Apple <span className="text-slate-500 text-xs font-normal">7880 psc</span></div>
                     </div>
                     <div className="p-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">PERIOD</span>
                        <div className="font-bold dark:text-white flex items-center gap-2">10 Minutes <span className="text-slate-500 font-normal">NGN 195.00</span></div>
                     </div>
                   </div>

                   <button className="bg-slate-50 dark:bg-[#0f0d1a] border border-slate-200 dark:border-white/5 text-xs font-bold px-4 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 flex items-center gap-2 mt-4 hover:bg-slate-100 hover:dark:bg-white/10 transition-colors">
                     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>
                     Add Coupon Code
                   </button>

                   <button className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-base py-4 rounded-xl transition-all shadow-lg hover:scale-[1.02]">
                     Rent Number
                   </button>
                   
                   <button onClick={() => setStep(2)} className="mt-4 w-full text-center text-sm text-slate-500 font-bold hover:dark:text-white">Go Back</button>
                </div>
              )}

           </div>
        </div>
      )}

      {(tab === 'active' || tab === 'history') && (
        <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-16 flex flex-col items-center justify-center text-center">
           <svg className="w-20 h-20 text-slate-300 dark:text-white/5 mb-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M12 18h.01"/><path d="M8 2h8"/><path d="M12 12v-2"/><circle cx="12" cy="14" r="1" fill="currentColor"/></svg>
           <h3 className="text-xl font-bold dark:text-indigo-400 mb-2">No Data Found</h3>
           <p className="text-slate-500 text-sm">We couldn't find any data matching your criteria.</p>
        </div>
      )}
    </div>
  )
}

function PhoneIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
}

function GlobeGlobeIcon({ dark=false }: { dark?: boolean }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={dark ? "text-emerald-500" : "text-indigo-500"}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
}

function ShoppingBagIcon(props: any) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
}

function HistoryIcon(props: any) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}
