import React, { useState } from 'react';
import { LuCalendarDays, LuMapPin, LuChevronUp, LuChevronDown } from 'react-icons/lu';

export default function Experience() {
  // Using state so the card can be toggled open/closed like an accordion
  const [isOpen, setIsOpen] = useState(true);

  const experienceData = {
  role: "Frontend Development Intern",
  company: "Codeveda Technologies",
  companyColor: "#7C3AED",
  duration: "Dec 2025 — Jan 2026",
  location: "Remote",

  summary:
    "Worked as a Frontend Development Intern, building responsive and reusable React components while collaborating with the development team to implement modern user interfaces from Figma designs.",

  bullets: [
    "Developed reusable UI components using React.js and Tailwind CSS for responsive web applications.",
    "Converted Figma design mockups into pixel-perfect, mobile-friendly web pages.",
    "Collaborated with team members using Git and GitHub for version control and code reviews.",
    "Improved component structure and code readability by following modern React development practices."
  ]
};

  return (
    <div id='experience' className="w-full min-h-screen bg-[#03030b] text-white py-24 px-6 font-sans select-none">
      <div className="max-w-5xl mx-auto w-full">
        
        {/* --- HEADER SECTION --- */}
        <div className="mb-16">
          <p className="text-[#06B6D4] uppercase font-mono tracking-[0.2em] text-xs font-semibold mb-4">
            CAREER
          </p>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            The journey <br />
            <span className="text-[#F97316]">so far.</span>
          </h2>
        </div>

        {/* --- TIMELINE CONTAINER --- */}
        <div className="relative flex gap-8 md:gap-12 pl-2 md:pl-4">
          
          {/* Left Vertical Timeline Line */}
          <div className="absolute top-0 bottom-0 left-[15px] md:left-[23px] w-[2px] bg-gradient-to-b from-[#7C3AED] via-[#06B6D4] to-transparent"></div>

          {/* Timeline Node & Card Layout */}
          <div className="relative flex items-start w-full gap-6 md:gap-10">
            
            {/* Pulsing Timeline Dot Indicator */}
            <div className="relative z-10 mt-7 flex items-center justify-center">
              <div className="absolute w-5 h-5 rounded-full bg-[#7C3AED] opacity-40 animate-ping"></div>
              <div className="w-4 h-4 rounded-full bg-[#7C3AED] border-4 border-[#03030b]"></div>
            </div>

            {/* Main Interactive Work Experience Card */}
            <div className="flex-1 bg-[#0D0B1E]/60 border border-[#1e1b4b] rounded-2xl p-6 md:p-8 backdrop-blur-sm transition-all duration-300">
              
              {/* Card Header Layer */}
              <div 
                className="flex items-start justify-between cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                      {experienceData.role}
                    </h3>
                    <span 
                      className="text-xs font-medium px-3 py-1 rounded-full bg-[#7C3AED]/10 text-[#a78bfa] border border-[#7C3AED]/20"
                    >
                      {experienceData.company}
                    </span>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-400 font-medium">
                    <span className="flex items-center gap-2">
                      <LuCalendarDays className="text-gray-500 text-base" />
                      {experienceData.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <LuMapPin className="text-gray-500 text-base" />
                      {experienceData.location}
                    </span>
                  </div>
                </div>

                {/* Collapse / Expand Toggle Arrow */}
                <button className="text-gray-400 hover:text-white transition-colors p-1 text-xl">
                  {isOpen ? <LuChevronUp /> : <LuChevronDown />}
                </button>
              </div>

              {/* --- COLLAPSIBLE CONTENT BLOCK --- */}
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100 mt-6 pt-6 border-t border-[#1e1b4b]' : 'max-h-0 opacity-0'}`}>
                
                <p className="text-gray-300 leading-relaxed text-[15px] md:text-base mb-6 font-normal">
                  {experienceData.summary}
                </p>

                {/* Bullet Points Matrix */}
                <ul className="space-y-4">
                  {experienceData.bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start gap-3 group">
                      {/* Custom Cyan/Teal Bullet Triangle Accent */}
                      <span className="text-[#06B6D4] text-xs mt-[6px] transition-transform duration-200 group-hover:translate-x-0.5">
                        ▶
                      </span>
                      <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed group-hover:text-gray-300 transition-colors">
                        {bullet}
                      </p>
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}