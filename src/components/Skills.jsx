import React from 'react';

const Skills = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="stack">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Capability Matrix</span>
          <h2 className="text-5xl font-headline font-extrabold text-white">Technical Arsenal</h2>
        </div>
        <p className="text-on-surface-variant max-w-xs text-sm opacity-70">A curated selection of industrial-grade tools optimized for high-velocity environments.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:min-h-[600px]">
        {/* Docker Card */}
        <div className="md:col-span-2 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 overflow-hidden relative border border-white/5">
          <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:opacity-10 transition-opacity">
            <span className="material-symbols-outlined text-[15rem]" data-icon="layers">layers</span>
          </div>
          <div className="flex items-center justify-between mb-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-400 text-3xl" data-icon="box">box</span>
            </div>
            <span className="text-[10px] text-blue-400 font-bold border border-blue-400/30 px-3 py-1 rounded-full uppercase tracking-tighter">Production Grade</span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-4">Docker & Containerization</h3>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-md opacity-80">Orchestrating microservices through isolated environments. Streamlining development to production parity with high-efficiency build pipelines.</p>
        </div>
        {/* Kubernetes */}
        <div className="md:col-span-1 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 border border-white/5">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-purple-400 text-2xl" data-icon="grid_view">grid_view</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Kubernetes</h3>
          <p className="text-on-surface-variant text-sm opacity-70">Managing complex clusters at scale with automated healing and scaling policies.</p>
        </div>
        {/* CI/CD */}
        <div className="md:col-span-1 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 border border-white/5">
          <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-green-400 text-2xl" data-icon="rebase_edit">rebase_edit</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">CI/CD Flow</h3>
          <p className="text-on-surface-variant text-sm opacity-70">Github Actions, GitLab CI, and Jenkins integration for seamless code-to-cloud.</p>
        </div>
        {/* Cloud */}
        <div className="md:col-span-1 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 border border-white/5">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-yellow-400 text-2xl" data-icon="cloud">cloud</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Cloud Provider</h3>
          <p className="text-on-surface-variant text-sm opacity-70">AWS/GCP infrastructure as code with Terraform and CloudFormation.</p>
        </div>
        {/* Security */}
        <div className="md:col-span-1 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 border border-white/5">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-red-400 text-2xl" data-icon="security">security</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3">DevSecOps</h3>
          <p className="text-on-surface-variant text-sm opacity-70">Proactive vulnerability scanning and policy enforcement within the pipeline.</p>
        </div>
        {/* Monitoring */}
        <div className="md:col-span-2 glass-card rounded-[2rem] p-10 group hover:bg-surface-container-high transition-all duration-500 flex flex-col justify-end border border-white/5">
          <div className="flex items-center gap-6 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-primary to-transparent opacity-20"></div>
            <span className="material-symbols-outlined text-primary text-3xl" data-icon="monitoring">monitoring</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">Full-Stack Observability</h3>
          <p className="text-on-surface-variant text-sm max-w-md opacity-70">Prometheus, Grafana, and ELK stack implementation for deep system insight and proactive incident response.</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;