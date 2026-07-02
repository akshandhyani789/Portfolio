import React from 'react'
import ProjectCard from './ProjectCard'

function Project() {
   const projects = [
  {
    domain: "Web",
    link: "https://medilog-henna.vercel.app/",
    githubLink: "https://github.com/akshandhyani789/MediLog-Frontend",
    title: "MediLog",
    description:
      "A medicine expiry tracking system that helps users manage their medicine inventory. Users can add medicine details, monitor expiry dates through an interactive dashboard, and receive email alerts when medicines are close to expiring or have already expired.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Nodemailer"],
    color: "#8B5CF6",
    background:
      "linear-gradient(90deg, rgba(124, 58, 237, 0.9) 0%, rgba(124, 58, 237, 0.2) 70%, transparent 100%)",
  },
  {
    domain: "Web",
    link: "http://github-user-search-reactjs-3571.vercel.app/ ",
    githubLink: "https://github.com/akshandhyani789/GithubUserSearch-Reactjs ",
    title: "GitHub User Search",
    description:
      "A GitHub profile search application that allows users to search for GitHub accounts by username. It fetches profile information using the GitHub API and provides quick access to the user's GitHub profile.",
    techStack: ["React", "GitHub API", "CSS"],
    color: "#00D2C4",
    background:
      "linear-gradient(90deg, rgba(6, 182, 212, 0.9) 0%, rgba(6, 182, 212, 0.2) 70%, transparent 100%)",
  },
  {
    domain: "Web",
    link: "https://akshandhyani789.github.io/ExpenseTracker/",
    githubLink: "https://github.com/akshandhyani789/ExpenseTracker",
    title: "Expense Tracker",
    description:
      "A simple expense management application that enables users to record, categorize, and monitor their daily expenses. It automatically calculates total spending, helping users keep track of their financial habits.",
    techStack: ["React", "JavaScript", "Local Storage", "CSS"],
    color: "#FF7A00",
    background:
      "linear-gradient(90deg, rgba(249, 115, 22, 0.9) 0%, rgba(249, 115, 22, 0.2) 70%, transparent 100%)",
  },
  {
    domain: "Web",
    link: "https://akshandhyani789.github.io/PasswordGenrator/",
    githubLink: "https://github.com/akshandhyani789/PasswordGenrator",
    title: "Password Generator",
    description:
      "A secure password generator that creates strong and customizable passwords based on user preferences, including password length, uppercase letters, lowercase letters, numbers, and special characters.",
    techStack: ["React", "JavaScript", "CSS"],
    color: "#F43F5E",
    background:
      "linear-gradient(90deg, rgba(244, 63, 94, 0.9) 0%, rgba(244, 63, 94, 0.2) 70%, transparent 100%)",
  },
];
  return (
    <div id='projects' className="py-32 w-full bg-[#03030b] text-white px-6">
      
      {/* --- CENTERING & ALIGNMENT WRAPPER --- */}
      {/* max-w-7xl and mx-auto ensure it lines up perfectly with your Navbar and About sections */}
      <div className="max-w-7xl mx-auto w-full">
        
        {/* --- SMALL TOP BADGE --- */}
        <p className="text-[#00D9C0] uppercase font-mono tracking-[0.2em] text-xs font-semibold mb-6">
          SELECTED WORK
        </p>

        {/* --- MAIN HEADING --- */}
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.15]">
          Things I've <br />
          <span className="text-[#7C3AED]">Built.</span>
        </h2>

        {/* --- PROJECT CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
                <ProjectCard
                    key={index}
                    domain={project.domain}
                    link={project.link}
                    title={project.title}
                    description={project.description}
                    techStack={project.techStack}
                    color={project.color}
                    background={project.background}
                />
            ))}
        </div>
      </div>
    </div>
  )
}

export default Project