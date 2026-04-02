import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-16 mt-20 bg-[#0e0e13] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center opacity-40 hover:opacity-100 transition-opacity duration-500">
        <div className="flex items-center gap-8 mb-10 md:mb-0">
          <span className="text-white font-black font-headline text-lg tracking-tighter">JOOEXPLOIT</span>
          <span className="text-outline text-[10px] uppercase tracking-[0.3em] font-body">© 2024 Jooexploit. All Rights Reserved.</span>
        </div>
        <nav className="flex gap-10">
          <a className="text-gray-500 font-label text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all active:scale-90" href="#">GitHub</a>
          <a className="text-gray-500 font-label text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all active:scale-90" href="#">LinkedIn</a>
          <a className="text-gray-500 font-label text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all active:scale-90" href="#">StackOverflow</a>
          <a className="text-gray-500 font-label text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all active:scale-90" href="#">System Status</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;