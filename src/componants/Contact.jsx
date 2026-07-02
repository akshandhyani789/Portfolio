import React, { useState } from 'react';
import { LuArrowRight, LuMail } from 'react-icons/lu';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Changed result state to hold an object with message text and type (success/error)
  const [result, setResult] = useState({ message: '', type: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const submissionData = new FormData(form);
    submissionData.append("access_key", "922ce68a-a2b0-433f-8e1a-6169767aea0c");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submissionData
      });

      const data = await response.json();

      if (data.success) {
        // Set success message
        setResult({ message: "Message sent successfully!", type: "success" });
        // Clear the form fields state
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Set api error message
        setResult({ message: data.message || "Something went wrong. Please try again.", type: "error" });
      }
    } catch (error) {
      // Set network error message
      setResult({ message: "Network error. Failed to send message.", type: "error" });
    }

    // Automatically clear the message banner after 3 seconds (3000ms)
    setTimeout(() => {
      setResult({ message: '', type: '' });
    }, 3000);
  };

  return (
    <div id='contact' className="w-full bg-[#03030b] text-white py-24 px-6 font-sans">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        
        {/* --- HEADER BLOCK --- */}
        <div className="mb-12 max-w-2xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] mb-6">
            Let's build <br />
            <span className="text-[#7C3AED]">something great.</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed px-4">
            Whether you have a role to fill, a product to ship, or just want to talk craft — <br className="hidden md:inline" /> 
            my inbox is always open.
          </p>
        </div>

        {/* --- FORM CONTAINER --- */}
        <form 
          onSubmit={onSubmit}
          className="w-full bg-[#0D0B1E]/40 border border-[#1e1b4b] rounded-3xl p-6 md:p-10 text-left backdrop-blur-sm mb-16"
        >
          {/* Inputs Row (Name & Email) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-mono tracking-wider text-gray-400 uppercase font-medium">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Sarah Chen"
                required
                className="w-full bg-[#131129]/60 border border-[#231f54]/60 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all duration-200 text-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-mono tracking-wider text-gray-400 uppercase font-medium">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="sarah@company.com"
                required
                className="w-full bg-[#131129]/60 border border-[#231f54]/60 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all duration-200 text-sm"
              />
            </div>
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-2 mb-6">
            <label htmlFor="message" className="text-xs font-mono tracking-wider text-gray-400 uppercase font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="I'd love to chat about an exciting Senior Engineer role at our Series B startup..."
              required
              className="w-full bg-[#131129]/60 border border-[#231f54]/60 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7C3AED] focus:ring-1 focus:ring-[#7C3AED] transition-all duration-200 text-sm resize-none leading-relaxed"
            />
          </div>

          {/* --- STATUS MESSAGE BOX --- */}
          {result.message && (
            <div 
              className={`mb-6 p-4 rounded-xl text-sm font-medium border transition-all duration-300 ${
                result.type === 'success' 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
              }`}
            >
              {result.message}
            </div>
          )}

          {/* --- ACTION ROW --- */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold px-6 py-3 rounded-full text-sm shadow-lg shadow-[#7C3AED]/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Send Message <LuArrowRight className="text-base" />
            </button>
            
            <span className="text-sm text-gray-400">
              or email me at{' '}
              <a 
                href="mailto:akshandhyani02@gmail.com" 
                className="text-[#8B5CF6] hover:text-[#a78bfa] font-medium transition-colors hover:underline"
              >
                akshandhyani02@gmail.com
              </a>
            </span>
          </div>
        </form>

        {/* --- SOCIAL LINKS FOOTER --- */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 font-mono text-sm text-gray-400">
          <a href="https://github.com/akshandhyani789/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors duration-200">
            <FiGithub className="text-base" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/akshan-dhyani/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors duration-200">
            <FiLinkedin className="text-base" /> LinkedIn
          </a>
          <a href="mailto:akshandhyani02@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors duration-200">
            <LuMail className="text-base" /> Email
          </a>
        </div>

      </div>
    </div>
  );
}