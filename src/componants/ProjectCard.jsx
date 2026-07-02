import {useState} from 'react'
// Import the specific icons you need
import { FaGithub } from 'react-icons/fa' 
import { FiExternalLink } from 'react-icons/fi'

function ProjectCard({ domain, link, title, description, techStack, color, background }) {

  const [coords, sercoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) =>{
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div 
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-[#0D0B1E] border border-[#1e1b4b] rounded-2xl p-6 mb-8 hover:scale-[1.02] transition-transform duration-300 group"
      style={{ borderTop: `4px solid ${color}` }}
    >
      <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-0"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(124, 58, 237, 0.15), rgba(0, 217, 192, 0.03), transparent 80%)`,
          }}
        />
      <div className="flex items-center justify-between mb-4 text-sm text-gray-400 ">
        <h3 
          className="text-lg rounded-2xl px-4 py-1 font-semibold text-white"
          style={{ 
            background: background,
            borderLeft: `2px solid ${color}`,
          }}
        >
          {domain}
        </h3>
        
        {/* --- ICONS INSTALLED VIA REACT-ICONS --- */}
        <span className="flex items-center gap-4 text-xl">
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-400 hover:text-white transition-colors" 
            title="Code Repository"
          >
            <FaGithub />
          </a>
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-gray-400 hover:text-white transition-colors" 
            title="Live Preview"
          >
            <FiExternalLink />
          </a>
        </span>
      </div>

      <div className="mb-4">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-gray-400 mt-2 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Tech Stack Badges */}
      <div className="flex flex-wrap gap-2 mt-4">
        {techStack.map((tech, index) => (
          <span 
            key={index} 
            className="text-xs font-mono bg-[#161233] px-2.5 py-1 rounded-md text-gray-300 border border-[#26215c]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}

export default ProjectCard