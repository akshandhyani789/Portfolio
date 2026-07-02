import React, { useState } from 'react';

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#03030b] border-b border-zinc-900/80 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <div className="text-2xl font-black tracking-wider text-white">
          <span className="text-purple-500">AD</span>
          <span className="text-zinc-400">.</span>
        </div>

        {/* --- DESKTOP NAV LINKS --- */}
        <div className="hidden md:flex items-center gap-8 font-mono text-sm tracking-wide text-zinc-400">
          <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-purple-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-purple-400 transition-colors">Experience</a>
          <a href="#skills" className="hover:text-purple-400 transition-colors">Skills</a>
          <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
        </div>

        {/* --- RESUME BUTTON (DESKTOP) --- */}
        <div className="hidden md:flex">
          <a 
            href="src\assets\Resume-Akshan_Dhyani.pdf" 
            download
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-800 bg-zinc-900/20 text-sm font-medium text-zinc-300 hover:bg-zinc-800/50 hover:text-white hover:border-purple-500/50 transition-all"
          >
            {/* Download Icon SVG */}
            <svg 
              className="w-4 h-4 text-zinc-400" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Resume
          </a>
        </div>

        {/* --- MOBILE MENU BUTTON --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-zinc-400 hover:text-white focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* --- MOBILE DROPDOWN --- */}
      {isOpen && (
        <div className="md:hidden bg-[#03030b] border-b border-zinc-900 px-6 py-4 space-y-4 font-mono text-sm text-zinc-400 flex flex-col">
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-purple-400 transition-colors py-1">About</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="hover:text-purple-400 transition-colors py-1">Projects</a>
          <a href="#experience" onClick={() => setIsOpen(false)} className="hover:text-purple-400 transition-colors py-1">Experience</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="hover:text-purple-400 transition-colors py-1">Skills</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-purple-400 transition-colors py-1">Contact</a>
          <hr className="border-zinc-900 my-2" />
          <a 
            href="/resume.pdf" 
            download
            className="flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full border border-zinc-800 text-center text-sm font-medium text-zinc-300 bg-zinc-900/20"
          >
            <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}