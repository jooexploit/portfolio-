import React from 'react';

const Experience = () => {
  return (
    <section className="py-24 px-8 max-w-4xl mx-auto relative" id="experience">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-outline-variant/30 to-transparent hidden md:block"></div>
      <div className="text-center mb-20">
        <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Chronology</span>
        <h2 className="text-5xl font-headline font-extrabold text-white">The Journey</h2>
      </div>
      <div className="space-y-24 relative">
        {/* 2023-Present */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-right hidden md:block">
            <span className="text-primary font-black text-3xl">2023 - NOW</span>
          </div>
          <div className="z-10 w-5 h-5 rounded-full bg-primary ring-8 ring-primary/10 shrink-0"></div>
          <div className="flex-1 glass-card p-8 rounded-3xl border border-white/5">
            <div className="md:hidden text-primary font-bold mb-3">2023 - NOW</div>
            <h4 className="text-white font-bold text-xl mb-2">Senior Site Reliability Engineer</h4>
            <p className="text-on-surface-variant text-sm mb-6 opacity-80 leading-relaxed">Leading infrastructure overhaul for global fintech platform. Reducing latency by 40%.</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Kubernetes</span>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Istio</span>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Terraform</span>
            </div>
          </div>
        </div>
        {/* 2021-2023 */}
        <div className="flex flex-col md:flex-row-reverse gap-12 items-center">
          <div className="flex-1 text-left hidden md:block">
            <span className="text-outline font-black text-3xl">2021 - 2023</span>
          </div>
          <div className="z-10 w-5 h-5 rounded-full bg-outline ring-8 ring-outline/10 shrink-0"></div>
          <div className="flex-1 glass-card p-8 rounded-3xl border border-white/5">
            <div className="md:hidden text-outline font-bold mb-3">2021 - 2023</div>
            <h4 className="text-white font-bold text-xl mb-2">DevOps Specialist</h4>
            <p className="text-on-surface-variant text-sm mb-6 opacity-80 leading-relaxed">Architected containerized delivery pipelines for complex SaaS products at scale.</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Docker</span>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">GitLab CI</span>
            </div>
          </div>
        </div>
        {/* 2019-2021 */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 text-right hidden md:block">
            <span className="text-outline font-black text-3xl">2019 - 2021</span>
          </div>
          <div className="z-10 w-5 h-5 rounded-full bg-outline ring-8 ring-outline/10 shrink-0"></div>
          <div className="flex-1 glass-card p-8 rounded-3xl border border-white/5">
            <div className="md:hidden text-outline font-bold mb-3">2019 - 2021</div>
            <h4 className="text-white font-bold text-xl mb-2">Junior SysAdmin</h4>
            <p className="text-on-surface-variant text-sm mb-6 opacity-80 leading-relaxed">Managed bare-metal and virtual server environments across multiple data centers.</p>
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Linux</span>
              <span className="text-[10px] bg-surface-container-highest px-3 py-1 rounded-lg border border-white/5">Bash</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;