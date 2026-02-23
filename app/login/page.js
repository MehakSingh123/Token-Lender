"use client";
import React, { useState, useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';


const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: session, status } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  // We handle redirection manually in handleSubmit to ensure the sidebar shows first
  useEffect(() => {
    if (status === "authenticated" && !showSuccess) {
      router.push('/dashboard');
    }
  }, [status, router, showSuccess]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const providerId = isLogin ? "login" : "signup";
    
    const res = await signIn(providerId, {
      name: form.name,
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (res?.error) {
      setLoading(false);
      alert(res.error);
      return;
    }

    if (isLogin) {
      // --- LOGIN SUCCESS ---
      setShowSuccess(true);
      setLoading(false);
      
      // Give the user 2 seconds to see the "Login Success" sidebar before moving
      setTimeout(() => {
        router.push('/dashboard');
      }, 1000);

    } else {
      // --- SIGNUP SUCCESS ---
      setShowSuccess(true);
      // Immediately sign out so they aren't "authenticated" yet
      await signOut({ redirect: false }); 
      
      setIsLogin(true);
      setForm(prev => ({ ...prev, password: '' }));
      setLoading(false);

      // Hide sidebar after 4 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 4000);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-[#000d1a] px-4 overflow-hidden pb-12"suppressHydrationWarning={true}>
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Card */}
      <div className="z-10 w-full max-w-105 bg-white/3 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl">
        {/* Social Buttons */}
        <div className="space-y-3 mb-8">
          <button onClick={() => signIn("google")} className="cursor-pointer w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black font-bold py-3.5 rounded-2xl transition-all active:scale-95">
            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
            <span className="text-sm">Continue with Google</span>
          </button>
          <button onClick={() => signIn("github")} className="cursor-pointer w-full flex items-center justify-center gap-3 bg-[#161b22] hover:bg-[#1f242c] text-white font-bold py-3.5 rounded-2xl border border-white/5 transition-all active:scale-95">
            <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5 invert" alt="GitHub" />
            <span className="text-sm">Continue with GitHub</span>
          </button>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-px bg-white/10 grow"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Or use email</span>
          <div className="h-px bg-white/10 grow"></div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                required={!isLogin}
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
            <input 
              name="email" type="email" placeholder="name@email.com" value={form.email} onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Password</label>
            <input 
              name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              required
            />
          </div>

          <button 
            type="submit" disabled={loading}
            className="cursor-pointer w-full bg-linear-to-r from-purple-500 to-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] text-white font-bold py-4 rounded-2xl transition-all active:scale-95 mt-2"
          >
            {loading ? "Processing..." : (isLogin ? "Sign In" : "Create Account")}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-xs">
            {isLogin ? "Don't have an account?" : "Already have an account?"} 
            <span onClick={() => setIsLogin(!isLogin)} className="ml-1 text-purple-400 hover:text-purple-300 transition-colors cursor-pointer font-medium underline underline-offset-4">
              {isLogin ? "Sign Up" : "Log In"}
            </span>
          </p>
        </div>
      </div>

      {/* --- FANCY SUCCESS SIDEBAR --- */}
      {/* --- TOP NOTIFICATION SLIP --- */}
      {mounted && (
        <>
<div className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md transition-all duration-700 ease-out transform 
  ${showSuccess ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0 pointer-events-none'}`}>
  
  <div className="bg-[#001529]/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-5">
    
    {/* Success Icon Mini */}
    <div className="relative shrink-0">
      <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center">
        <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="absolute inset-0 rounded-2xl border border-green-500/40 animate-pulse"></div>
    </div>

    {/* Text Content */}
    <div className="grow">
      <h3 className="text-white text-sm font-bold tracking-tight">
        {isLogin ? "Authentication Successful" : "Account Synchronized"}
      </h3>
      <p className="text-gray-400 text-[11px] leading-tight mt-0.5">
        {isLogin ? "Welcome back! Redirecting to dashboard..." : "Profile created. You can now log in."}
      </p>
      
      {/* Progress Line */}
      <div className="mt-3 h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full bg-linear-to-r from-green-500 to-emerald-400 ${showSuccess ? 'bar-progress' : ''}`}></div>
      </div>
    </div>

    {/* Close Button */}
    <button onClick={() => setShowSuccess(false)} className="text-gray-500 hover:text-white transition-colors">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  </div>
</div>

      {/* Backdrop */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setShowSuccess(false)}></div>
      )}

<style jsx>{`
  @keyframes slideProgress {
    0% { width: 0%; }
    100% { width: 100%; }
  }
  .bar-progress {
    animation: slideProgress 3.5s linear forwards;
  }
`}</style>
</>
)}
    </div>
  );
};

export default AuthPage;