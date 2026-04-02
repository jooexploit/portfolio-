import React from 'react';

const Projects = () => {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto" id="projects">
      <div className="text-center mb-16">
        <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Portfolio</span>
        <h2 className="text-5xl font-headline font-extrabold text-white">Architectural Records</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {/* Project 1 */}
        <div className="md:col-span-4 relative group rounded-[2.5rem] overflow-hidden aspect-[16/9] md:aspect-auto h-[500px]">
          <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Cinematic wide shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxr0hHDUgis916J19NEesQYnzZ_SxCysUbUva6EJ84o3b_INpa-qApi7kma-51xpea84vVzYQq1SoK0oVaY4ne2_VSVSjkgu9gQhH6lrBdZmhu0y7Q8m3AG7wXj7WT4rcpdMYHM1tqpQovyRZEidJykL_bcrSsd41mKmTj8cow8beQmC-GSCVP15U2PNNxtEfSH2vNcpB33AG1WNY30eyj4JDEsqWf8BfdHVoQ9t76tJoRFQZ2aIyzKYiuiZsoRyg2mG638Fg68ps"/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/20 to-transparent flex flex-col justify-end p-10">
            <div className="flex gap-3 mb-6">
              <span className="text-[10px] font-bold bg-white/10 backdrop-blur-xl px-4 py-1.5 rounded-full text-white uppercase tracking-wider border border-white/10">AWS</span>
              <span className="text-[10px] font-bold bg-white/10 backdrop-blur-xl px-4 py-1.5 rounded-full text-white uppercase tracking-wider border border-white/10">Terraform</span>
            </div>
            <h3 className="text-4xl font-headline font-bold text-white mb-4">Project: Neon Nexus</h3>
            <p className="text-white/60 max-w-lg mb-8 transition-all duration-500 group-hover:text-white/80">A global high-availability infrastructure deployment featuring multi-region failover and real-time data replication for enterprise scale.</p>
            <a className="text-primary font-bold flex items-center gap-2 group/link w-fit" href="#">
              Explore Case Study
              <span className="material-symbols-outlined group-hover/link:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
            </a>
          </div>
        </div>
        {/* Project 2 */}
        <div className="md:col-span-2 relative group rounded-[2.5rem] overflow-hidden h-[500px]">
          <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Technical blueprint graphic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp-SsxA_9JbXslgKqbHvpSjz-GeMlU6mDopwlHzri3p_r7RRaME59qqvB9oHIQqrpkKh3dL-FDxRfbLSPG9mkFXK7aVLhk-k3tspXPl2k7JujtgAW3nszyaQW5OjL8BsuSVh12B3-U4kw2r-TyXqPzim9sIylqQSumJ75KrPnOS2E4wUrJLgibGrYf3I1N1pMiaxjxHk7ldc19uIsttF5Yekxkavrm8K3T3E6zoGcSG7SAR5zRuHSMMxb-NwDn7CHxJBqmIaDsEs4"/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/20 to-transparent flex flex-col justify-end p-10">
            <div className="flex gap-3 mb-6">
              <span className="text-[10px] font-bold bg-white/10 backdrop-blur-xl px-4 py-1.5 rounded-full text-white uppercase tracking-wider border border-white/10">Kubernetes</span>
            </div>
            <h3 className="text-2xl font-headline font-bold text-white mb-3">Cluster Zero</h3>
            <p className="text-white/60 text-sm mb-6 transition-all duration-500 group-hover:text-white/80">Automated zero-downtime orchestration platform for edge nodes.</p>
            <a className="text-primary font-bold text-sm flex items-center gap-2" href="#">View Repository <span className="material-symbols-outlined text-sm" data-icon="open_in_new">open_in_new</span></a>
          </div>
        </div>
        {/* Project 3 */}
        <div className="md:col-span-3 relative group rounded-[2.5rem] overflow-hidden h-[400px] border border-white/5">
          <div className="absolute inset-0 bg-surface-container-lowest">
            <div className="p-10 font-mono text-[11px] text-green-500/30 group-hover:text-green-500/50 transition-colors">
              git commit -m "initial bootstrap"<br/>
              deployment triggered...<br/>
              health check passed...<br/>
              scaling to 100 nodes...<br/>
              optimization: 12.4ms<br/>
              status: optimal
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-transparent to-transparent flex flex-col justify-end p-10">
            <div className="flex gap-3 mb-6">
              <span className="text-[10px] font-bold bg-white/10 backdrop-blur-xl px-4 py-1.5 rounded-full text-white uppercase tracking-wider border border-white/10">Jenkins</span>
            </div>
            <h3 className="text-3xl font-headline font-bold text-white mb-3">HyperPipe CI</h3>
            <p className="text-white/60 text-sm max-w-xs transition-all duration-500 group-hover:text-white/80">Ultra-fast pipeline optimization reducing build times by 70% using intelligent caching.</p>
          </div>
        </div>
        {/* Project 4 */}
        <div className="md:col-span-3 relative group rounded-[2.5rem] overflow-hidden h-[400px]">
          <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Abstract 3D digital sphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmxBzu_0WZEmATmE-_HnXD5zOk76JVRcxAtxHyPjYAiOlJrxJvcWK5qG0OkwIHv357VAASx1G6j94-T4erqJZDJQP18kLSVuwifmSVmGoF6GdumLWz2ADTLmbhf75tbicSj5lfb-XBueWgYvD87cXzbIHNb8whon8rIHo1A-hA3S8YqpUIRm_-JIaC9yHNKTP_cTM8ChSbzLQ1DltRZSZgcqaxlKH9XvdN9vFl1K_cW5yv2cdbE7QECZAkxzhL1M6F49GuspZu3b8"/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-[#0e0e13]/20 to-transparent flex flex-col justify-end p-10">
            <div className="flex gap-3 mb-6">
              <span className="text-[10px] font-bold bg-white/10 backdrop-blur-xl px-4 py-1.5 rounded-full text-white uppercase tracking-wider border border-white/10">Prometheus</span>
            </div>
            <h3 className="text-3xl font-headline font-bold text-white mb-3">Specter Vision</h3>
            <p className="text-white/60 text-sm max-w-xs transition-all duration-500 group-hover:text-white/80">Unified monitoring dashboard providing deep visibility into distributed enterprise systems.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;