import React from 'react';

export default function Hero() {
  return (
    <div id='hero' className="relative py-32 w-full bg-[#03030b] text-white flex flex-col items-center justify-center overflow-hidden px-4">
      
      {/* --- BACKGROUND GLOW EFFECTS --- */}
      {/* Ambient Purple Glow (Left/Center) */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Ambient Teal/Cyan Glow (Right) */}
      <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-teal-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 text-center max-w-3xl space-y-6">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-sm text-zinc-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Open to new opportunities
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          I build things <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
            that matter.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
          BCA student and aspiring full-stack developer focused on crafting clean, responsive web architectures and bringing creative digital experiences to life.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <button className="px-6 py-3 border border-indigo-600 bg-indigo-600 hover:border-amber-50 transition-colors rounded-full font-medium shadow-lg shadow-indigo-600/20">
            View My Work →
          </button>
          <button className="px-6 py-3 border border-zinc-800 hover:border-indigo-600 transition-colors rounded-full font-medium">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}