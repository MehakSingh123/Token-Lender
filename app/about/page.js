import React from 'react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#000810] text-zinc-400 selection:bg-zinc-800">
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-40 px-6">
        {/* Muted background glow - reduced opacity and brightness */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#1e1b4b_0%,transparent_70%)] opacity-20 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-[120px] font-black tracking-tighter leading-[0.85] mb-12 text-zinc-100">
            OWN YOUR <br/> 
            <span className="text-purple-400">CRAFT.</span>
          </h1>
          <p className="text-zinc-500 text-lg md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed">
            TokenLender is a premium sanctuary for creators. We provide the architecture for independence, away from the noise of algorithms.
          </p>
        </div>
      </section>

      {/* --- PHILOSOPHY --- */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-8 text-zinc-600">The Philosophy</h2>
            <p className="text-zinc-400 leading-relaxed text-lg">
              We don't believe in "platforms." We believe in workspaces. TokenLender was built to be invisible—a silent partner that handles the complexity of memberships so you can focus on the art.
            </p>
          </div>
          <div className="space-y-12">
            <div>
                <h3 className="text-xl font-bold mb-4 text-zinc-200">No Middlemen</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">Direct support from your audience. No hidden fees, no opaque rules, no algorithmic gatekeepers.</p>
            </div>
            <div>
                <h3 className="text-xl font-bold mb-4 text-zinc-200">True Scarcity</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">Control your value. Create tiers that reflect the true worth of your creative output.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- IMPACT BOX: Darkened Inversion --- */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        {/* Changed from Pure White to Zinc-200 and Purple-600 to Zinc-800 */}
        <div className="bg-zinc-200 text-zinc-900 rounded-[4rem] p-16 md:p-32 text-center group transition-all duration-700 hover:bg-zinc-800 hover:text-zinc-100">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none mb-8 transition-colors">
            BUILT FOR THE <br/> INDEPENDENT ERA.
          </h2>
          <p className="text-zinc-600 text-lg font-bold group-hover:text-zinc-400 transition-colors uppercase tracking-widest">
            Join the movement
          </p>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="max-w-4xl mx-auto px-6 py-26 text-center">
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a href="/login" className="w-full md:w-auto bg-zinc-800 text-zinc-100 px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-zinc-100 hover:text-zinc-900 transition-all">
            Start Creating
          </a>

        </div>
        <p className="mt-12 text-zinc-700 text-[10px] font-black uppercase tracking-[0.4em]">
          TokenLender &copy; 2026
        </p>
      </section>

    </div>
  );
}