import React, { useState } from "react";
import { Search, Filter, Lightbulb, Zap, Globe, Shield, Mail, Server, Tv, ShoppingBag, PenTool, Hash, ChevronLeft, CreditCard, ShoppingCart } from "lucide-react";

const categories = [
  { id: "usa", name: "USA TEXTING APPS", desc: "Explore our premium usa texting apps collection with the latest features and updates", icon: Hash, bg: "bg-sky-500", badge: "HOT 🔥" },
  { id: "esim", name: "ESIM", desc: "Explore our premium esim collection with the latest features and updates", icon: Zap, bg: "bg-emerald-500", badge: "NEW" },
  { id: "social", name: "SOCIAL MEDIA ACCOUNTS", desc: "Explore our premium social media accounts collection with the latest features and updates", icon: Globe, bg: "bg-indigo-500" },
  { id: "vpn", name: "VPN", desc: "Explore our premium vpn collection with the latest features and updates", icon: Shield, bg: "bg-blue-600" },
  { id: "email", name: "EMAIL ACCOUNTS", desc: "Explore our premium email accounts collection with the latest features and updates", icon: Mail, bg: "bg-amber-500", badge: "PROMO 🔥" },
  { id: "proxy", name: "PROXY", desc: "Explore our premium proxy collection with the latest features and updates", icon: Server, bg: "bg-rose-500", badge: "NEW" },
  { id: "streaming", name: "STREAMING", desc: "Explore our premium streaming collection with the latest features and updates", icon: Tv, bg: "bg-purple-500" },
  { id: "marketplace", name: "MARKETPLACE ACCOUNTS", desc: "Explore our premium marketplace accounts collection with the latest features and updates", icon: ShoppingBag, bg: "bg-orange-500" },
  { id: "tools", name: "TOOLS", desc: "Explore our premium tools collection with the latest features and updates", icon: PenTool, bg: "bg-teal-500" },
  { id: "others", name: "OTHER PRODUCTS", desc: "Explore our premium other products collection with the latest features and updates", icon: Search, bg: "bg-slate-500" },
];

export default function Logs() {
  const [search, setSearch] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);

  if (selectedCategory) {
    return <CategoryDetails category={selectedCategory} onBack={() => setSelectedCategory(null)} />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-4 max-w-4xl mx-auto py-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
          <input 
            type="text" 
            placeholder="Search logs category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl pl-12 pr-4 py-3.5 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white"
          />
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className="w-full md:w-64 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl px-4 py-3.5 text-sm flex items-center gap-3 font-medium dark:text-white hover:border-slate-300 dark:hover:border-white/10 transition-colors"
          >
            <Filter className="w-4 h-4 text-indigo-500" />
            Filter by Category
          </button>

          {showFilter && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-xl shadow-xl z-20 py-2">
               {categories.map(c => (
                 <button key={c.id} className="w-full text-left px-4 py-2.5 text-sm font-bold dark:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                   {c.name}
                 </button>
               ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase())).map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.id} onClick={() => setSelectedCategory(cat)} className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center relative hover:border-indigo-500/50 transition-colors cursor-pointer group">
              {cat.badge && (
                <div className={`absolute top-4 right-4 text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded ${
                  cat.badge.includes('HOT') ? 'bg-indigo-500 text-white' : 
                  cat.badge.includes('PROMO') ? 'bg-indigo-500 text-white' : 
                  'bg-white/10 text-white'
                }`}>
                  {cat.badge}
                </div>
              )}
              
              <div className="relative w-24 h-24 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <div className={`w-16 h-16 rounded-full ${cat.bg} flex items-center justify-center text-white border-4 border-[#141221]`}>
                  <Icon className="w-8 h-8" />
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mb-3">{cat.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">{cat.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="border-t border-slate-200 dark:border-white/5 pt-12 pb-8 flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
           <Lightbulb className="w-5 h-5"/>
        </div>
        <h3 className="text-lg font-bold dark:text-white">Can't find what you're looking for?</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">Suggest a new log category and we'll see if we can add it for you.</p>
      </div>

    </div>
  );
}

function CategoryDetails({ category, onBack }: { category: any, onBack: () => void }) {
  const [search, setSearch] = useState("");
  
  // Mock services API data
  const services = [
    { title: "Premium Service Item 1", price: "NGN 15,000", stock: 124, type: "Full Access" },
    { title: "Standard Service Item 2", price: "NGN 5,000", stock: 45, type: "Partial" },
    { title: "Combo Package Deal", price: "NGN 35,000", stock: 12, type: "Reseller" },
    { title: "Basic Single Use", price: "NGN 2,500", stock: 0, type: "Read-only" },
    { title: "Enterprise High Limits", price: "NGN 150,000", stock: 3, type: "Admin" },
    { title: "Daily Checked Accounts", price: "NGN 8,000", stock: 89, type: "Verified" },
  ];

  const Icon = category.icon;

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-right-4 duration-300 space-y-8">
      <div className="flex items-center gap-4 border-b border-slate-200 dark:border-white/5 pb-6">
        <button onClick={onBack} className="w-10 h-10 bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
          <ChevronLeft className="w-5 h-5 dark:text-white" />
        </button>
        <div className={`w-12 h-12 rounded-xl ${category.bg} flex items-center justify-center text-white shrink-0`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold dark:text-white">{category.name}</h1>
          <p className="text-sm text-slate-500">{category.desc}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-4">
         <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search specific services in this category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#0B0A15] border border-slate-200 dark:border-white/5 rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-indigo-500 transition-colors dark:text-white"
            />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.filter(s => s.title.toLowerCase().includes(search.toLowerCase())).map((svc, i) => (
          <div key={i} className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-6 flex flex-col relative group hover:border-indigo-500/50 transition-colors">
             <div className="flex justify-between items-start mb-4">
               <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 px-2 py-1 rounded">
                 {svc.type}
               </span>
               {svc.stock > 0 ? (
                 <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">In Stock: {svc.stock}</span>
               ) : (
                 <span className="text-xs font-bold text-rose-500 bg-rose-500/10 px-2 py-1 rounded">Out of Stock</span>
               )}
             </div>
             
             <h3 className="text-lg font-bold dark:text-white mb-2">{svc.title}</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">High quality, verified service integration pulled from Toolzhub API.</p>
             
             <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/5">
                <div className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                  {svc.price}
                </div>
                <button 
                  disabled={svc.stock === 0}
                  className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${svc.stock > 0 ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md' : 'bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed'}`}
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
}
