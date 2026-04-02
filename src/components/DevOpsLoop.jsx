import React from 'react';

const DevOpsLoop = () => {
  return (
    <section className="py-24 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto glass-card rounded-[3rem] p-16 relative border border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-headline font-bold text-white">The Continuity Loop</h2>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          <div className="flex flex-col items-center group">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary-container flex items-center justify-center animate-[spin_15s_linear_infinite] group-hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-primary text-4xl" data-icon="edit_note">edit_note</span>
            </div>
            <span className="mt-6 text-[10px] font-bold text-outline tracking-[0.3em] uppercase">Plan</span>
          </div>
          <span className="material-symbols-outlined text-outline/20 text-5xl hidden md:block" data-icon="trending_flat">trending_flat</span>
          <div className="flex flex-col items-center group">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-secondary-container flex items-center justify-center animate-[spin_12s_linear_infinite_reverse] group-hover:border-secondary transition-colors">
              <span className="material-symbols-outlined text-secondary text-4xl" data-icon="code">code</span>
            </div>
            <span className="mt-6 text-[10px] font-bold text-outline tracking-[0.3em] uppercase">Build</span>
          </div>
          <span className="material-symbols-outlined text-outline/20 text-5xl hidden md:block" data-icon="trending_flat">trending_flat</span>
          <div className="flex flex-col items-center group">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-green-500/40 flex items-center justify-center animate-[spin_15s_linear_infinite] group-hover:border-green-400 transition-colors">
              <span className="material-symbols-outlined text-green-400 text-4xl" data-icon="check_circle">check_circle</span>
            </div>
            <span className="mt-6 text-[10px] font-bold text-outline tracking-[0.3em] uppercase">Test</span>
          </div>
          <span className="material-symbols-outlined text-outline/20 text-5xl hidden md:block" data-icon="trending_flat">trending_flat</span>
          <div className="flex flex-col items-center group">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-blue-500/40 flex items-center justify-center animate-[spin_12s_linear_infinite_reverse] group-hover:border-blue-400 transition-colors">
              <span className="material-symbols-outlined text-blue-400 text-4xl" data-icon="rocket_launch">rocket_launch</span>
            </div>
            <span className="mt-6 text-[10px] font-bold text-outline tracking-[0.3em] uppercase">Deploy</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevOpsLoop;