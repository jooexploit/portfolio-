import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-8 bg-[#0e0e13]">
      {/* Animated Aurora Background */}
      <div className="absolute inset-0 z-0">
        <div className="aurora-bg absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#3B82F6] animate-aurora"></div>
        <div className="aurora-bg absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#8B5CF6] animate-aurora" style={{ animationDelay: '-5s' }}></div>
        <div className="aurora-bg absolute top-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#4D8EFF] animate-aurora" style={{ animationDelay: '-10s' }}></div>
      </div>

      {/* Floating DevOps Icons */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] left-[12%] animate-float">
          <div className="hero-glass-icon w-16 h-16 rounded-2xl flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full opacity-50"></div>
            <span className="material-symbols-outlined text-blue-400 text-3xl" data-icon="box">box</span>
          </div>
        </div>
        <div className="absolute top-[65%] left-[18%] animate-float-delayed">
          <div className="hero-glass-icon w-20 h-20 rounded-3xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full opacity-50"></div>
            <span className="material-symbols-outlined text-indigo-400 text-4xl" data-icon="grid_view">grid_view</span>
          </div>
        </div>
        <div className="absolute top-[25%] right-[15%] animate-float-slow">
          <div className="hero-glass-icon w-24 h-24 rounded-3xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-purple-500/20 blur-2xl rounded-full opacity-50"></div>
            <span className="material-symbols-outlined text-purple-400 text-5xl" data-icon="architecture">architecture</span>
          </div>
        </div>
        <div className="absolute bottom-[20%] right-[20%] animate-float">
          <div className="hero-glass-icon w-14 h-14 rounded-2xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full opacity-50"></div>
            <span className="material-symbols-outlined text-orange-400 text-2xl" data-icon="rebase_edit">rebase_edit</span>
          </div>
        </div>
        <div className="absolute top-[50%] right-[8%] animate-float-delayed">
          <div className="hero-glass-icon w-16 h-16 rounded-2xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full opacity-50"></div>
            <span className="material-symbols-outlined text-red-400 text-3xl" data-icon="precision_manufacturing">precision_manufacturing</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center max-w-5xl">
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 mb-8 transition-all hover:bg-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
          <span className="text-[10px] text-primary-fixed uppercase tracking-[0.25em] font-bold">Systems Architect • 2024</span>
        </div>
        <h1 className="text-[clamp(4rem,12vw,9rem)] font-extrabold font-headline leading-[0.9] tracking-tighter text-white mb-8 text-glow select-none">
          Jooexploit<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">.</span>
        </h1>
        <p className="text-xl md:text-3xl text-on-surface-variant font-light max-w-3xl mx-auto mb-14 leading-relaxed">
          Engineering high-velocity infrastructure — <span className="text-white font-semibold">where every deployment is a masterpiece.</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group relative px-10 py-5 bg-white text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <span className="relative z-10">Initialize Connection</span>
          </button>
          <a href="#stack" className="px-10 py-5 glass-card text-white font-bold rounded-full border border-white/10 hover:bg-white/10 active:scale-95 transition-all">
            Infrastructure Stack
          </a>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-12 opacity-40 hover:opacity-100 transition-opacity duration-500">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-green-500 text-sm" data-icon="sensors">sensors</span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-white">Cloud Status: Optimal</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-blue-500 text-sm" data-icon="database">database</span>
          <span className="text-[10px] font-mono uppercase tracking-widest text-white">Uptime: 99.9%</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;