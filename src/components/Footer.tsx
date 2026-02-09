import { profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <p className="text-lg sm:text-xl font-bold">{profile.name}</p>
            <p className="text-gray-400 mt-1 text-sm sm:text-base">{profile.role}</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-gray-400 hover:text-white transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
              aria-label="Email"
            >
              Email
            </a>
          </div>
        </div>
        
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-700 text-center text-gray-400 text-xs sm:text-sm">
          <p>&copy; {currentYear} {profile.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
