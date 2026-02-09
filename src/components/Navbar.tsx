import { useState } from 'react';
import { profile } from '../data/profile';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center relative">
          <a 
            href="#home" 
            className="text-xl sm:text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
            onClick={closeMenu}
          >
            {profile.name}
          </a>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8 absolute left-1/2 transform -translate-x-1/2 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm border border-gray-100 shadow-sm">
            <li><a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">About</a></li>
            <li><a href="#skills" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Skills</a></li>
            <li><a href="#projects" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Projects</a></li>
            <li><a href="#education" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Education</a></li>
            <li><a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Contact</a></li>
          </ul>

          {/* Mobile menu button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-gray-600 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 rounded p-2 transition-colors"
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
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            <ul className="flex flex-col space-y-3">
              <li>
                <a 
                  href="#about" 
                  className="block text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  About
                </a>
              </li>
              <li>
                <a 
                  href="#skills" 
                  className="block text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Skills
                </a>
              </li>
              <li>
                <a 
                  href="#projects" 
                  className="block text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Projects
                </a>
              </li>
              <li>
                <a 
                  href="#education" 
                  className="block text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium py-2 px-4 rounded"
                  onClick={closeMenu}
                >
                  Education
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className="block text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors font-medium py-2 px-4 rounded"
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
