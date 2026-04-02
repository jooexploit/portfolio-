import React from 'react';

const Sidebar = () => {
  return (
    <aside className="fixed left-0 top-0 h-full w-20 hover:w-64 transition-all duration-500 z-40 border-r border-white/5 bg-[#131318]/80 backdrop-blur-2xl group flex flex-col items-center py-8">
      <div className="mb-12 transition-all duration-500 flex flex-col items-center group-hover:items-start group-hover:px-6 w-full">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center mb-4">
          <span className="text-lg font-black text-white">J</span>
        </div>
        <div className="hidden group-hover:block transition-all duration-500">
          <h2 className="text-lg font-black text-white font-headline uppercase tracking-wide">JOOEXPLOIT</h2>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest opacity-70">DevOps Architect</p>
        </div>
      </div>
      <nav className="flex flex-col gap-6 w-full">
        <a className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border-r-2 border-blue-500 group-hover:translate-x-1 transition-all duration-300" href="#">
          <span className="material-symbols-outlined" data-icon="rocket_launch">rocket_launch</span>
          <span className="ml-4 hidden group-hover:block font-label text-sm tracking-wide uppercase">Home</span>
        </a>
        <a className="flex items-center px-6 py-3 text-gray-500 opacity-60 hover:bg-white/5 hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" href="#stack">
          <span className="material-symbols-outlined" data-icon="developer_board">developer_board</span>
          <span className="ml-4 hidden group-hover:block font-label text-sm tracking-wide uppercase">Infrastructure</span>
        </a>
        <a className="flex items-center px-6 py-3 text-gray-500 opacity-60 hover:bg-white/5 hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" href="#projects">
          <span className="material-symbols-outlined" data-icon="settings_input_component">settings_input_component</span>
          <span className="ml-4 hidden group-hover:block font-label text-sm tracking-wide uppercase">Deployment</span>
        </a>
        <a className="flex items-center px-6 py-3 text-gray-500 opacity-60 hover:bg-white/5 hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" href="#experience">
          <span className="material-symbols-outlined" data-icon="history_edu">history_edu</span>
          <span className="ml-4 hidden group-hover:block font-label text-sm tracking-wide uppercase">Timeline</span>
        </a>
        <a className="flex items-center px-6 py-3 text-gray-500 opacity-60 hover:bg-white/5 hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" href="#contact">
          <span className="material-symbols-outlined" data-icon="mail">mail</span>
          <span className="ml-4 hidden group-hover:block font-label text-sm tracking-wide uppercase">Connect</span>
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;