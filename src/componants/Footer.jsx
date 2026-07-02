import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear(); // Dynamically outputs 2026

  return (
    <footer className="w-full bg-[#03030b] border-t border-[#1e1b4b]/60 px-6 py-8 font-mono text-xs text-gray-500 tracking-wide select-none">
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-center md:text-left">
        
        {/* Left Side: Copyright Notice */}
        <div>
          &copy; {currentYear} Akshan Dhyani &mdash; Built with React + TailwindCSS
        </div>

        {/* Right Side: Credo Tagline */}
        <div className="text-gray-600 md:text-gray-500">
          Designed &amp; coded with obsessive attention to detail.
        </div>

      </div>
    </footer>
  );
}