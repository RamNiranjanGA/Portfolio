import { profile } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 py-8 sm:py-12 border-t border-white/5 w-full flex flex-col items-center justify-center text-center">
      <div className="w-full max-w-6xl px-4 sm:px-6 flex flex-col items-center justify-center gap-6">
        <div className="text-center">
          <p className="text-lg sm:text-xl font-bold text-white font-sans">{profile.name}</p>
          <p className="text-slate-400 mt-1 text-sm sm:text-base font-medium">{profile.role} | AI Engineer</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-indigo-400 transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
            aria-label="GitHub"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-indigo-400 transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-slate-400 hover:text-indigo-400 transition-all duration-300 font-medium hover:scale-110 transform text-sm sm:text-base"
            aria-label="Email"
          >
            Email
          </a>
        </div>
      </div>
      
      <div className="w-full max-w-6xl mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/5 text-center text-slate-500 text-xs sm:text-sm">
        <p>&copy; {currentYear} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
