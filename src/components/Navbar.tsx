import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-slate-950/75 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-center items-center">
        {/* Desktop Navigation - Centered Capsule */}
        <ul className="hidden md:flex items-center gap-8 bg-slate-900/60 px-8 py-2.5 rounded-full border border-white/5 shadow-lg backdrop-blur-md w-max whitespace-nowrap">
          <li><a href="#about" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">About</a></li>
          <li><a href="#skills" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Skills</a></li>
          <li><a href="#experience" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Experience</a></li>
          <li><a href="#projects" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Projects</a></li>
          <li><a href="#education" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Education</a></li>
          <li><a href="#learning" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Certifications</a></li>
          <li><a href="#contact" className="text-slate-300 hover:text-indigo-400 transition-colors font-medium text-sm tracking-wide">Contact</a></li>
        </ul>

        {/* Mobile navigation header */}
        <div className="md:hidden flex justify-between items-center w-full">
          <span className="text-sm font-semibold tracking-wider text-indigo-400 uppercase">Menu</span>
          <button 
            onClick={toggleMenu}
            className="text-slate-300 hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded p-2 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in absolute top-full left-0 right-0 px-4">
            <ul className="flex flex-col space-y-2 bg-slate-900/90 border border-white/5 p-4 rounded-xl">
              <li>
                <a 
                  href="#about" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#skills" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Skills
                </a>
              </li>
              <li>
                <a 
                  href="#experience" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Experience
                </a>
              </li>
              <li>
                <a 
                  href="#projects" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#education" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Education
                </a>
              </li>
              <li>
                <a 
                  href="#learning" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Certifications
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className="block text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
