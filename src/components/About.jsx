import React from 'react';

const About = () => {
  return (
    <section className="py-32 px-8 max-w-7xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="glass-card p-12 md:p-16 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
            <span className="material-symbols-outlined text-[15rem]" data-icon="auto_awesome">auto_awesome</span>
          </div>
          <span className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-6 block">The Visionary</span>
          <h2 className="text-5xl font-headline font-bold text-white mb-8 leading-tight">Engineering Human-Centric Systems</h2>
          <p className="text-on-surface-variant leading-relaxed text-lg mb-10 opacity-80">
            I am a DevOps Architect who views technical infrastructure as a high-end art form. Beyond the lines of YAML and Kubernetes clusters, I build environments that feel like premium command centers—minimal, pressurized, and hyper-focused on efficiency and scale.
          </p>
          <div className="flex gap-8">
            <div className="text-center px-6 py-4 bg-surface-container-lowest rounded-2xl border border-white/5">
              <div className="text-3xl font-bold text-white">5+</div>
              <div className="text-[10px] uppercase tracking-widest text-outline mt-1">Years Exp</div>
            </div>
            <div className="text-center px-6 py-4 bg-surface-container-lowest rounded-2xl border border-white/5">
              <div className="text-3xl font-bold text-white">120+</div>
              <div className="text-[10px] uppercase tracking-widest text-outline mt-1">Deployments</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden glass-card p-2">
            <img className="w-full h-full object-cover rounded-[1.5rem] grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100" alt="Abstract 3D crystalline structure" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZHlbkfML0e2scsAq8LLVhTW_5Fm0wNZVeIE6TuBORA_upR-z1ZfJUW4os04ZZ8gYQ8lFUBPWYAenlrdfch-ZgLwQT8gh6RGA96VyFU3EPAZta-gY9hHvUPYS5QhhYlnhUwcQ6H_HrEHi6jX3SvbEMPK8gRy3bFjbdcR4fnVStobxJLPb7ai1IPQTxwlLVgv05pVOhK3gitJSBcbwy_5SyhYFUTT4rv08QAXXDeF1gvN14y3ni2FVHp0nxi8ZqcZqHOLU_WZZQuvw"/>
          </div>
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden glass-card p-2 mt-12">
            <img className="w-full h-full object-cover rounded-[1.5rem] grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100" alt="Server rack" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCro345zo7Y1zNqNFTFEGNCRiurtZdnjpuavh59aTxt0TQmFAMwauHHph0_9_9g8L29M_aWjw2UxekjS7hyNdffUKKW0iK77h_9z3mqFYbvdF0g3COY9ZknBzX1NE-cbcdKbqNUAsVpnhpP9K1UORLuocp7FebRqqHnUk8vsCLwPqlMNRrc7KZ8Y1g3jhK1kMRV0tUPvJlwhJKBPtUP7lkvIXGv3-RqDGhGDq0GudiX32icdsDI-B_qNkaYXPOFJEjpcyuih4wv7ns"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;