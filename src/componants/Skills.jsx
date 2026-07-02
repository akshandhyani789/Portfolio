import React from 'react';
import { LuLayoutGrid, LuServer, LuDatabase, LuCpu } from 'react-icons/lu';

export default function Skills() {
  // Organized based exactly on the skills you provided
  const skillsData = [
    {
      title: "Frontend",
      icon: <LuLayoutGrid className="text-[#8B5CF6] text-xl" />,
      bgIconColor: "bg-[#8B5CF6]/10",
      skills: ["HTML5", "CSS3", "JavaScript ES6", "React", "TailwindCSS", "Bootstrap"]
    },
    {
      title: "Backend",
      icon: <LuServer className="text-[#8B5CF6] text-xl" />,
      bgIconColor: "bg-[#8B5CF6]/10",
      skills: ["Node.js", "Express.js", "Python", "Java", "C"]
    },
    {
      title: "Databases",
      icon: <LuDatabase className="text-[#8B5CF6] text-xl" />,
      bgIconColor: "bg-[#8B5CF6]/10",
      skills: ["SQL", "MongoDB"]
    },
    {
      title: "Tools & Deploy",
      icon: <LuCpu className="text-[#8B5CF6] text-xl" />,
      bgIconColor: "bg-[#8B5CF6]/10",
      skills: ["Figma", "Vercel", "Render"]
    }
  ];

  return (
    <div id='skills' className="w-full bg-[#03030b] text-white py-24 px-6 font-sans">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* --- HEADER BLOCK --- */}
        <div className="mb-16">
          <p className="text-[#06B6D4] uppercase font-mono tracking-[0.2em] text-xs font-semibold mb-4">
            EXPERTISE
          </p>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
            The full <br />
            <span className="text-[#7C3AED]">stack.</span>
          </h2>
        </div>

        {/* --- GRID CARDS BLOCK --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category, index) => (
            <div 
              key={index} 
              className="bg-[#0D0B1E]/40 border border-[#1e1b4b] rounded-2xl p-6 flex flex-col h-full transition-all duration-300 hover:border-[#2e2a78]"
            >
              {/* Category Header Row */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-2.5 rounded-xl ${category.bgIconColor} flex items-center justify-center`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {category.title}
                </h3>
              </div>

              {/* Badges Flex Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="text-lg font-mono font-medium tracking-wide bg-[#15122e] px-3 py-1.5 rounded-lg text-gray-400 border border-[#231f54]/60 hover:text-white hover:border-[#4c1d95] transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}