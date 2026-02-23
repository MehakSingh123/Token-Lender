"use client";
import React, { useState } from 'react';

export default function ContactPage() {
  // 1. State for form fields
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // 2. State for handling button/UI feedback
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // Clear form on success
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#000810] text-zinc-400 selection:bg-zinc-800">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#1e1b4b_0%,transparent_70%)] opacity-20 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-[120px] font-black tracking-tighter leading-[0.85] mb-12 text-zinc-100">
            GET IN <br/> 
            <span className="text-purple-400">TOUCH.</span>
          </h1>
          <p className="text-zinc-500 text-lg md:text-xl font-medium max-w-xl mx-auto leading-relaxed">
            Have a question about the platform or need assistance with your creator profile? Our team is here to help.
          </p>
        </div>
      </section>

      {/* --- CONTACT GRID --- */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* LEFT: Contact Form */}
          <div className="bg-white/5 border border-white/5 rounded-[3rem] p-8 md:p-12 min-h-125 flex flex-col justify-center">
            {status === 'success' ? (
              // Success View: Matte and soft on the eyes
              <div className="text-center animate-in fade-in zoom-in duration-500">
                <div className="w-16 h-16 bg-zinc-800 text-zinc-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-zinc-100 text-2xl font-bold mb-2">Inquiry Sent</h3>
                <p className="text-zinc-500 text-sm mb-8">We've received your message and will get back to you soon.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 hover:text-zinc-200 transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2 ml-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your Name"
                    className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl py-4 px-6 text-zinc-200 focus:outline-none focus:border-zinc-700 transition-all placeholder:text-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2 ml-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="email@example.com"
                    className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl py-4 px-6 text-zinc-200 focus:outline-none focus:border-zinc-700 transition-all placeholder:text-zinc-800"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-2 ml-2">Message</label>
                  <textarea 
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Describe your inquiry..."
                    className="w-full bg-zinc-900/40 border border-white/5 rounded-2xl py-4 px-6 text-zinc-200 focus:outline-none focus:border-zinc-700 transition-all placeholder:text-zinc-800 resize-none"
                  ></textarea>
                </div>
                
                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-zinc-100 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-900 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-zinc-300 transition-all active:scale-[0.98]"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
                </button>

                {status === 'error' && (
                  <p className="text-center text-xs font-bold text-red-900/50 uppercase tracking-widest mt-4">
                    Error sending message. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* RIGHT: Status & Global Availability */}
          <div className="flex flex-col justify-between py-6">
            <div className="space-y-16">
              <div>
                <h2 className="text-zinc-200 text-2xl font-bold mb-4 tracking-tight">Direct Channels</h2>
                <div className="space-y-4">
                  <div className="group cursor-pointer">
                    <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">General Support</p>
                    <p className="text-zinc-300 font-medium group-hover:text-purple-400 transition-colors">support@tokenlender.com</p>
                  </div>
                  <div className="group cursor-pointer">
                    <p className="text-[10px] font-bold text-zinc-600 uppercase mb-1">Creator Partnerships</p>
                    <p className="text-zinc-300 font-medium group-hover:text-purple-400 transition-colors">partners@tokenlender.com</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-zinc-200 text-2xl font-bold mb-4 tracking-tight">Availability</h2>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-zinc-400 text-sm">System Status: Fully Operational</p>
                </div>
                <p className="text-zinc-600 text-sm leading-relaxed">
                  Our core team operates globally. We monitor high-priority creator inquiries 24/7 across multiple timezones to ensure zero downtime for your business.
                </p>
              </div>
            </div>

            <div className="mt-16 md:mt-0 p-8 rounded-3xl bg-white/5 border border-white/5">
               <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Current Response Hub</p>
               <div className="flex justify-between items-end">
                  <div>
                    <p className="text-zinc-200 font-bold text-lg">Remote-First</p>
                    <p className="text-zinc-500 text-xs">Global Distribution</p>
                  </div>
                  <div className="text-right">
                    <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Typical Wait</p>
                    <p className="text-zinc-200 font-black">&lt; 12 Hours</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="text-zinc-800 text-[9px] font-black uppercase tracking-[0.6em]">
          TokenLender Infrastructure — Secured Access — &copy; 2026
        </p>
      </footer>
    </div>
  );
}