import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#1B1B20]/40 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <span className="text-xl font-bold tracking-tighter text-white font-headline">Jooexploit</span>
        <nav className="hidden md:flex gap-8">
          <a className="text-gray-400 font-medium hover:text-white transition-colors duration-300 font-headline tracking-tight text-sm uppercase" href="#stack">Stack</a>
          <a className="text-gray-400 font-medium hover:text-white transition-colors duration-300 font-headline tracking-tight text-sm uppercase" href="#projects">Projects</a>
          <a className="text-gray-400 font-medium hover:text-white transition-colors duration-300 font-headline tracking-tight text-sm uppercase" href="#experience">Experience</a>
          <a className="text-gray-400 font-medium hover:text-white transition-colors duration-300 font-headline tracking-tight text-sm uppercase" href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-gray-400 hover:text-white cursor-pointer transition-colors" data-icon="terminal">terminal</span>
          <span className="material-symbols-outlined text-gray-400 hover:text-white cursor-pointer transition-colors" data-icon="code">code</span>
        </div>
      </div>
    </header>
  );
};

export default Header;