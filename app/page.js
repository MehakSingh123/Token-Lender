import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="overflow-x-hidden min-h-screen bg-[#020617] text-white">
      {/* 1. Hero Section - Improved Spacing & Background */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-40 px-4">
        {/* Abstract Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-purple-600/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-400 mb-4 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Now supporting creators
          </div>

          <h1 className="font-extrabold text-5xl md:text-7xl tracking-tight leading-tight">
            Lend me A <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-blue-400">Token</span>{" "}
            <img src="/money.gif" alt="Money" className="inline-block w-12 md:w-16 ml-2 align-middle" />
          </h1>

          <p className="max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed">
            The ultimate crowdfunding platform for the next generation of creators. 
            Turn your creative passion into a sustainable career with direct support from your community.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 ">
            <Link href="/login">
              <button className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold rounded-2xl 
           cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)]
           hover:bg-black hover:text-white hover:shadow-2xl
           active:scale-95 
           transition-all duration-700 ease-in-out">
                Start My Page
              </button>
            </Link>
            <Link href="/about">
              <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Subtle Divider */}
      <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

      {/* 2. Features Section - Glassmorphic Cards */}
      <section className="container mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Friends can fund you!!</h2>
          <div className="h-1 w-20 bg-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            img="/typer.gif"
            title="Fans want to help"
            desc="Your fans are available to support your creative journey 24/7."
          />
          <FeatureCard 
            img="/pig.gif"
            title="Fans want to contribute"
            desc="Enable easy micro-payments that help you reach your goals faster."
          />
          <FeatureCard 
            img="/donate.gif"
            title="Fans want to collaborate"
            desc="Unlock exclusive perks and direct interaction with your top supporters."
          />
        </div>
      </section>

      {/* 3. Learn More Section - Modern Bento Grid */}
      <section className="container mx-auto pb-32 pt-14 px-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Info Card */}
          <div className="flex-[1.5] bg-linear-to-br from-slate-900 to-slate-950 border border-white/10 rounded-4xl p-10 relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-600/20 blur-[100px] group-hover:bg-purple-600/30 transition-colors" />
            
            <h3 className="text-3xl font-bold mb-6">Empowering the <br/><span className="text-purple-400">Creator Economy</span></h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Lend me A Token is more than just a donation button. It's a platform designed to bridge the gap between creative passion and financial stability.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['0% Platform fees*', 'Instant Payouts', 'Exclusive Content', 'Analytics Dashboard'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                  <span className="text-purple-400 font-bold text-lg">✓</span> {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="flex-1 flex flex-col gap-8">
            <div className="bg-blue-600/10 border border-blue-500/20 rounded-4xl p-8">
              <h4 className="font-bold text-xl text-blue-400 mb-3">Community-First</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                Unlike traditional social media, we don't own your audience. You do. We provide the infrastructure; you provide the magic.
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-4xl p-8 grid grid-cols-2 gap-6 grow">
               <StatItem icon="🔒" label="Secure" />
               <StatItem icon="🚀" label="Fast" />
               <StatItem icon="📈" label="Growth" />
               <StatItem icon="🤝" label="Direct" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Sub-components for cleaner code
const FeatureCard = ({ img, title, desc }) => (
  <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/8 transition-all hover:-translate-y-2">
    <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 overflow-hidden border border-white/10">
      <img src={img} alt={title} className="w-12 h-12 object-contain" />
    </div>
    <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const StatItem = ({ icon, label }) => (
  <div className="flex flex-col items-center text-center p-2">
    <span className="text-2xl mb-2">{icon}</span>
    <p className="text-[11px] font-bold uppercase tracking-widest text-purple-400">{label}</p>
  </div>
);