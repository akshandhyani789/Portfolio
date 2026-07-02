import React, { useState } from "react";
import { motion } from "framer-motion";

function About() {
    const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // 2. Track mouse movement relative to this code window's boundaries
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };
  return (
    // Changed to a responsive container: flex-col on mobile, flex-row on desktop screens
    <div id="about" className="py-32 w-full bg-[#03030b]">
    <div className="w-full bg-[#03030b] text-white flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 lg:gap-16 px-6 max-w-7xl mx-auto">
      
      {/* --- COLUMN 1: INTERACTIVE CODE WINDOW --- */}
      {/* Added pr-4 (padding-right) so the absolute badge has safe space to float without touching the edge */}
<div className="w-full max-w-[500px] lg:max-w-[450px] xl:max-w-[500px] pr-4 lg:pr-0 mt-4">
      <div 
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full bg-[#0D0B1E] rounded-2xl border border-[#1e1b4b]  group transition-all duration-300 hover:border-[#312e81]"
      >
        {/* --- DYNAMIC MOUSE CURSOR GLOW LAYER --- */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(124, 58, 237, 0.15), rgba(0, 217, 192, 0.03), transparent 80%)`,
          }}
        />
        
        {/* --- HEADER BAR --- */}
        <div className="relative z-10 h-12 border-b border-[#1e1b4b] bg-[#0A0817]/60 backdrop-blur-sm flex items-center justify-start px-4 rounded-t-2xl gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/80"></span>
          <span className="h-3 w-3 rounded-full bg-yellow-500/80"></span>
          <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
          <p className="text-sm font-mono text-gray-500 ml-2">about.tsx</p>
        </div>

        {/* --- CODE CONTENT AREA --- */}
        <div className="relative z-10 px-6 pt-8 pb-14 text-gray-400">
          <div className="text-lg font-mono text-gray-400">
            <span className="text-[#7C3AED]">const </span>
            <span className="text-[#00D9C0]">Developer</span>
            {" = {"}
          </div>

          {[
            ["name", "Akshan Dhyani"],
            ["role", "BCA Student & Full-Stack Dev"],
            ["location", "Uttarakhand, India"],
            ["passion", "Crafting web apps from scratch"],
          ].map(([key, value]) => (
            <div
              key={key}
              className="text-white font-mono text-sm md:text-base ml-6 my-2 break-words"
            >
              <span className="text-indigo-300">{key}</span>
              <span className="text-gray-400">: </span>
              <span className="text-[#FF6B35]">"{value}"</span>
              <span className="text-gray-400">,</span>
            </div>
          ))}
          <div className="text-lg font-mono text-gray-400">{"}"}</div>

          <p className="text-[#00D9C0] mt-8 font-mono text-xs md:text-sm tracking-wide">
            // Just a student who loves writing code{" "}
            <span className="text-[#7C3AED] ml-1">✓</span>
          </p>
        </div>

        {/* --- OVERLAPPING BADGE (WITH FLOAT & GLOW) --- */}
        <motion.div
          animate={{
            y: [0, -6, 0],
            boxShadow: [
              "0 0 0px 0px rgba(124, 58, 237, 0)",
              "0 0 20px 3px rgba(124, 58, 237, 0.25)",
              "0 0 0px 0px rgba(124, 58, 237, 0)",
            ],
          }}
          transition={{
            repeat: Infinity,
            duration: 4, 
            ease: "easeInOut",
          }}
          className="absolute bottom-[-46px] right-[-36px] h-24 w-44 bg-[#0A0516] rounded-2xl border border-[#1e1b4b] p-4 flex flex-col justify-center shadow-2xl z-20"
        >
          <p className="font-mono text-xs text-gray-400 tracking-wide mb-1">
            Currently pursuing
          </p>
          <h3 className="text-xl font-bold text-white font-mono tracking-tight">
            BCA
          </h3>
        </motion.div>
      </div>
    </div>

      {/* --- COLUMN 2: ABOUT ME BIO TEXT --- */}
      {/* Aligned perfectly to the right side with zero horizontal overflow */}
      <div className="w-full max-w-2xl px-0 lg:px-4">
        {/* --- SMALL TOP BADGE --- */}
        <p className="text-[#00D9C0] uppercase font-mono tracking-[0.2em] text-xs font-semibold mb-5">
          ABOUT ME
        </p>

        {/* --- MAIN HEADING --- */}
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.15]">
          Turning complexity <br />
          <span className="text-[#7C3AED]">into clarity.</span>
        </h2>

        {/* --- DESCRIPTION PARAGRAPHS --- */}
        <div className="space-y-6 text-zinc-400 text-base md:text-lg font-light leading-relaxed">
          <p>
            Hi, I'm Akshan Dhyani, an aspiring Full Stack Web Developer with a
            passion for building modern, responsive, and user-friendly web
            applications. I have a strong foundation in HTML, CSS, JavaScript,
            React, Node.js, Express.js, and MongoDB, and I'm continuously
            expanding my skills by working on real-world projects.
          </p>

          <p>
            I enjoy solving problems, learning new technologies, and turning
            ideas into functional applications. My goal is to become a skilled
            software developer who creates impactful digital experiences while
            constantly growing both technically and professionally.
          </p>
        </div>
      </div>

    </div>
    </div>
  );
}

export default About;