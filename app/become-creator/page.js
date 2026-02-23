"use client";
import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function BecomeCreator() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Expanded form state to include branding and categorization
  const [form, setForm] = useState({ 
    username: '', 
    displayName: '',
    category: 'Art',
    tagline: '',
    bio: '' 
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/user/become-creator', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    if (res.ok) {
        router.push(`/${form.username}`);
    } else {
      const data = await res.json();
      alert(data.error || "Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#000d1a] text-white flex items-center justify-center p-6 py-12">
      <div className="max-w-xl w-full bg-white/5 border border-white/10 p-8 md:p-12 rounded-[2.5rem] backdrop-blur-xl shadow-2xl">
        <h1 className="text-3xl font-bold mb-2 bg-linear-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
          Launch your page
        </h1>
        <p className="text-gray-500 text-sm mb-8">Set up your unique creator identity and start earning.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* 1. Display Name - The Public Brand Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Display Name</label>
            <input 
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              placeholder="e.g. Mehak's Digital Studio"
              onChange={(e) => setForm({...form, displayName: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 2. Unique Username/URL */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Page URL</label>
              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 focus-within:ring-2 focus-within:ring-purple-500 transition-all">
                <input 
                  required
                  className="bg-transparent border-none outline-none text-white text-sm w-full"
                  placeholder="username"
                  value={form.username}
                  onChange={(e) => setForm({...form, username: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                />
              </div>
            </div>

            {/* 3. Category Selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Category</label>
              <select 
                className="w-full bg-[#0a1624] border border-white/10 rounded-2xl px-4 py-3.5 text-white text-sm focus:ring-2 focus:ring-purple-500 outline-none appearance-none cursor-pointer"
                onChange={(e) => setForm({...form, category: e.target.value})}
              >
                <option value="Art">🎨 Art</option>
                <option value="Video">🎥 Video</option>
                <option value="Music">🎵 Music</option>
                <option value="Gaming">🎮 Gaming</option>
                <option value="Education">📚 Education</option>
              </select>
            </div>
          </div>

          {/* 4. Tagline - The Hook */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">Short Tagline</label>
            <input 
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white text-sm focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              placeholder="e.g. Creating weekly 3D tutorials for beginners"
              onChange={(e) => setForm({...form, tagline: e.target.value})}
            />
          </div>

          {/* 5. Detailed Bio */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-1">About your Work</label>
            <textarea 
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm focus:ring-2 focus:ring-purple-500 outline-none min-h-25 resize-none"
              placeholder="Tell your fans exactly what they get by supporting you..."
              onChange={(e) => setForm({...form, bio: e.target.value})}
            />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-linear-to-r from-purple-500 to-blue-600 py-4 rounded-2xl font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all active:scale-95 disabled:opacity-50 mt-4"
          >
            {loading ? "Launching..." : "Start my Creator Page"}
          </button>
        </form>
      </div>
    </div>
  );
}