"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditProfileForm({ user }) {
    const [form, setForm] = useState({ 
        ...user,
        tiers: user.tiers || [] 
    });
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const router = useRouter();

    // --- LOGIC HELPERS ---
    const addTier = () => {
        setForm({
            ...form,
            tiers: [...form.tiers, { title: "", price: "", description: "" }]
        });
    };

    const removeTier = (index) => {
        const newTiers = form.tiers.filter((_, i) => i !== index);
        setForm({ ...form, tiers: newTiers });
    };

    const updateTier = (index, field, value) => {
        const newTiers = [...form.tiers];
        newTiers[index][field] = value;
        setForm({ ...form, tiers: newTiers });
    };

    const handleUpload = async (e, type) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET);
        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`, { method: "POST", body: formData });
            const data = await res.json();
            setForm(prev => ({ ...prev, [type]: data.secure_url }));
        } catch (err) {
            console.error("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await fetch("/api/user/update-profile", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        if (res.ok) {
            router.push(`/${form.username}`);
            router.refresh();
        } else {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSave} className="max-w-6xl mx-auto pb-32 space-y-6 px-4 font-sans antialiased text-slate-200">
            
            {/* --- 1. BRANDING HEADER (PREVIEW MODE) --- */}
            <div className="bg-[#0a1220] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative group">
                <div className="relative h-48 bg-slate-900">
                    {form.coverPic ? (
                        <img src={form.coverPic} className="w-full h-full object-cover opacity-60" alt="Cover" />
                    ) : (
                        <div className="w-full h-full bg-linear-to-r from-indigo-950 to-slate-900" />
                    )}
                    <label className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="bg-white text-black px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest">Update Banner</div>
                        <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'coverPic')} />
                    </label>

                    <div className="absolute -bottom-8 left-8">
                        <label className="relative block h-24 w-24 rounded-2xl overflow-hidden border-4 border-[#020617] bg-slate-800 cursor-pointer shadow-2xl group/avatar">
                            <img src={form.profilePic || "/default-avatar.png"} className="object-cover w-full h-full group-hover/avatar:opacity-50 transition-all" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-all">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeWidth="2"/></svg>
                            </div>
                            <input type="file" className="hidden" onChange={(e) => handleUpload(e, 'profilePic')} />
                        </label>
                    </div>
                </div>
                <div className="pt-12 pb-6 px-10">
                    <h3 className="text-xl font-black text-white tracking-tight">Visual Identity</h3>
                    <p className="text-xs text-slate-500 font-medium">Manage your profile's public appearance.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* --- 2. LEFT COLUMN: DETAILS & SOCIALS --- */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-[#0a1220]/60 border border-white/10 p-6 rounded-2xl backdrop-blur-xl shadow-xl">
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                            Profile Details
                        </h3>
                        
                        <div className="space-y-5">
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Display Name</label>
                                <input 
                                    className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl mt-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 outline-none text-base text-white transition-all shadow-inner"
                                    value={form.displayName || ""}
                                    onChange={e => setForm({...form, displayName: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Public Bio</label>
                                <textarea 
                                    className="w-full bg-black/40 border border-white/10 p-3.5 rounded-xl mt-2 h-44 focus:border-indigo-500 outline-none text-base text-slate-200 resize-none leading-relaxed transition-all shadow-inner"
                                    value={form.bio || ""}
                                    onChange={e => setForm({...form, bio: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>


                </div>

                {/* --- 3. RIGHT COLUMN: TIERS --- */}
                <div className="lg:col-span-7 space-y-4">
                    <div className="flex justify-between items-center px-2">
                        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400">Membership Tiers</h3>
                        <button 
                            type="button" 
                            onClick={addTier}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/20"
                        >
                            + Add Tier
                        </button>
                    </div>

                    <div className="space-y-4">
                        {form.tiers.map((tier, index) => (
                            <div key={index} className="p-6 bg-[#0a1220]/80 border border-white/10 rounded-2xl relative group hover:border-indigo-500/40 transition-all">
                                <button type="button" onClick={() => removeTier(index)} className="absolute top-6 right-6 text-slate-600 hover:text-red-500">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2"/></svg>
                                </button>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tier Title</label>
                                        <input className="w-full bg-black/40 border border-white/10 p-3 rounded-xl mt-1.5 text-sm font-bold text-white focus:border-indigo-500 outline-none" value={tier.title} onChange={e => updateTier(index, 'title', e.target.value)} />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Price ($/Mo)</label>
                                        <input type="number" className="w-full bg-black/40 border border-white/10 p-3 rounded-xl mt-1.5 text-sm font-black text-white focus:border-indigo-500 outline-none" value={tier.price} onChange={e => updateTier(index, 'price', e.target.value)} />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Benefits</label>
                                    <textarea className="w-full bg-black/40 border border-white/10 p-3 rounded-xl mt-1.5 h-24 text-sm text-slate-300 resize-none outline-none leading-relaxed" value={tier.description} onChange={e => updateTier(index, 'description', e.target.value)} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- 4. STICKY ACTIONS --- */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl bg-[#0a1220]/95 border border-white/20 p-4 rounded-2xl backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex items-center justify-between z-50">
                <div className="flex items-center gap-4 ml-4">
                    <div className={`h-2 w-2 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : 'bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]'}`} />
                    <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">{loading ? 'Saving changes...' : 'Draft Ready'}</span>
                </div>
                <div className="flex gap-4">
                    <button type="button" onClick={() => router.back()} className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase text-slate-500 hover:text-white transition-all">Discard</button>
                    <button type="submit" disabled={loading || uploading} className="bg-white text-black px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-xl">Save All Changes</button>
                </div>
            </div>
        </form>
    );
}