import React from "react";

export function Followers() {
  return (
    <div className="max-w-4xl mx-auto py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 bg-indigo-100 text-indigo-500 dark:bg-white/5 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
      </div>
      <h2 className="text-3xl font-bold dark:text-white mb-4">Followers Boost (Coming Soon)</h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-lg">Boost your social media presence with high-quality followers and engagement. This feature is currently in development and will be available shortly.</p>
    </div>
  )
}

export function Referrals() {
  return (
    <div className="max-w-4xl mx-auto py-12 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 dark:bg-white/5 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      </div>
      <h2 className="text-3xl font-bold dark:text-white mb-4">Refer and Earn</h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-lg mb-8">Active referrals give credits which can be exchanged for order points instead of cash! 1 Referral = 10 Points. 50 Points = ₦2,000 for ordering services.</p>
      
      <div className="w-full max-w-md bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-2xl p-6">
         <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">YOUR REFERRAL LINK</span>
         <div className="flex bg-slate-50 dark:bg-[#0B0A15] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden">
           <input type="text" readOnly value="https://toolzhub.com/ref/sheriff123" className="w-full bg-transparent px-4 text-sm font-medium outline-none dark:text-white" />
           <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-4 transition-colors">Copy</button>
         </div>
         <div className="mt-6 flex justify-between text-center border-b border-slate-200 dark:border-white/5 pb-6">
            <div>
              <div className="text-2xl font-black dark:text-white">0</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500">REFERRALS</div>
            </div>
            <div>
              <div className="text-2xl font-black text-indigo-500">0</div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500">POINTS</div>
            </div>
         </div>
         
         <button className="w-full mt-6 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white font-bold text-sm py-3 rounded-xl transition-colors">
            Exchange Points for NGN
         </button>
      </div>
    </div>
  )
}

export function SettingsProfile({ userProfile }: { userProfile: any }) {
  const [isEditing, setIsEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    fullName: userProfile?.fullName || 'User',
    username: userProfile?.username || 'user123',
    email: userProfile?.email || 'user@example.com',
    phone: userProfile?.phone || 'Not set'
  });

  const handleSave = () => {
    setIsEditing(false);
    // Ideally this would save to backend/parent state
  };

  return (
    <div className="max-w-4xl mx-auto py-12 animate-in fade-in duration-500">
       <div className="flex items-center justify-between mb-8">
         <h2 className="text-3xl font-bold dark:text-white">Account Settings</h2>
         {isEditing ? (
           <div className="flex gap-2">
             <button onClick={() => setIsEditing(false)} className="bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white px-4 py-2 text-sm font-bold rounded-xl transition-colors">Cancel</button>
             <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-sm font-bold rounded-xl shadow-md transition-colors">Save Changes</button>
           </div>
         ) : (
           <button onClick={() => setIsEditing(true)} className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 dark:bg-indigo-500/20 dark:hover:bg-indigo-500/30 dark:text-indigo-400 px-4 py-2 text-sm font-bold rounded-xl transition-colors">Edit Profile</button>
         )}
       </div>
       <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-3xl p-8 mb-6">
          <h3 className="text-xl font-bold dark:text-white mb-6">Profile Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
               <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Full Name</label>
               <input type="text" readOnly={!isEditing} value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} className={`w-full ${isEditing ? 'bg-white dark:bg-[#141221] border-indigo-500 shadow-sm' : 'bg-slate-50 dark:bg-[#0B0A15] border-slate-200 dark:border-white/5'} border rounded-xl px-4 py-3.5 text-sm outline-none dark:text-slate-300 transition-colors`} />
             </div>
             <div>
               <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Username</label>
               <input type="text" readOnly={!isEditing} value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className={`w-full ${isEditing ? 'bg-white dark:bg-[#141221] border-indigo-500 shadow-sm' : 'bg-slate-50 dark:bg-[#0B0A15] border-slate-200 dark:border-white/5'} border rounded-xl px-4 py-3.5 text-sm outline-none dark:text-slate-300 transition-colors`} />
             </div>
             <div>
               <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Email Address</label>
               <input type="text" readOnly={!isEditing} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className={`w-full ${isEditing ? 'bg-white dark:bg-[#141221] border-indigo-500 shadow-sm' : 'bg-slate-50 dark:bg-[#0B0A15] border-slate-200 dark:border-white/5'} border rounded-xl px-4 py-3.5 text-sm outline-none dark:text-slate-300 transition-colors`} />
             </div>
             <div>
               <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Phone Number</label>
               <input type="text" readOnly={!isEditing} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className={`w-full ${isEditing ? 'bg-white dark:bg-[#141221] border-indigo-500 shadow-sm' : 'bg-slate-50 dark:bg-[#0B0A15] border-slate-200 dark:border-white/5'} border rounded-xl px-4 py-3.5 text-sm outline-none dark:text-slate-300 transition-colors`} />
             </div>
          </div>
       </div>

       <div className="bg-white dark:bg-[#141221] border border-slate-200 dark:border-white/5 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold dark:text-white">API Keys</h3>
            <span className="text-[10px] bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 font-bold px-2 py-0.5 rounded">Developers Only</span>
          </div>
          <p className="text-sm text-slate-500 mb-6">Use these keys to integrate our services into your own applications. Do not share them.</p>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">Your API Key</label>
            <div className="flex bg-slate-50 dark:bg-[#0B0A15] border border-slate-200 dark:border-white/5 rounded-xl overflow-hidden">
               <input type="password" readOnly value="rsl_****************************************" className="w-full bg-transparent px-4 text-sm font-medium outline-none dark:text-white font-mono" />
               <button className="bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/20 dark:text-white font-bold text-sm px-6 py-4 transition-colors">Reveal</button>
            </div>
          </div>
       </div>
    </div>
  )
}
