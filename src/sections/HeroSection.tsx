import { profile } from '../data/profile';
import Button from '../components/Button';
import SectionWrapper from '../components/SectionWrapper';
import { useState, useEffect, useRef, FormEvent } from 'react';

export default function HeroSection() {
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "Welcome to Ram Niranjan's Portfolio OS v1.0.0",
    "Initializing assets... Success.",
    "Type 'help' to see list of active commands.",
    "guest@ram-portfolio:~$ "
  ]);
  const [terminalInput, setTerminalInput] = useState("");
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  const handleTerminalSubmit = (e: FormEvent) => {
    e.preventDefault();
    const command = terminalInput.trim().toLowerCase();
    if (!command) return;

    let response = "";
    switch (command) {
      case 'help':
        response = "Available commands:\n  - about      Get career objective and introduction\n  - skills     View technical stack\n  - education  Show degree and academic milestones\n  - email      Display direct email coordinates\n  - clear      Clear console console screen";
        break;
      case 'about':
        response = profile.objective || "IT undergraduate focused on full-stack web applications.";
        break;
      case 'skills':
        response = "Frontend: HTML/CSS, React, TypeScript, TailWind, BootStrap\nBackend:  Node.js, Express.js, MongoDB\nLanguages: C, Java, Python\nTools:     Figma, VS Code, Antigravity IDE, Cursor";
        break;
      case 'education':
        response = "B.Tech IT: Nehru Institute of Technology, Anna University (2022-2026) - 8.5 CGPA\nHigh School: Amrita Vidyalayam (HSC: 84%, SSLC: 83%)";
        break;
      case 'email':
        response = `Send a mail to: ${profile.email}`;
        break;
      case 'clear':
        setTerminalHistory(["guest@ram-portfolio:~$ "]);
        setTerminalInput("");
        return;
      default:
        response = `bash: command not found: ${command}. Type 'help' for suggestions.`;
    }

    setTerminalHistory(prev => [
      ...prev.slice(0, -1),
      `guest@ram-portfolio:~$ ${terminalInput}`,
      response,
      "guest@ram-portfolio:~$ "
    ]);
    setTerminalInput("");
  };

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center justify-center pt-24 pb-16 lg:py-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full px-4 sm:px-6">
        
        {/* Left Column: Heading and Details */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wider uppercase mb-2 mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            IT Undergraduate
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight font-sans tracking-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-indigo-500 bg-clip-text text-transparent drop-shadow-sm">
              {profile.name}
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-slate-300 font-semibold font-sans">
            {profile.role} | AI Engineer
          </p>
          
          <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {profile.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <Button href="#projects" variant="primary" className="w-full sm:w-auto glowing-btn py-3 px-8 text-white rounded-lg font-semibold transition-all">
              View Projects
            </Button>
            <Button href="/Resume.pdf" variant="secondary" className="w-full sm:w-auto bg-slate-900 border border-white/10 hover:bg-slate-800 py-3 px-8 text-slate-300 hover:text-white rounded-lg font-semibold transition-all">
              Download Resume
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center lg:justify-start gap-6 pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-400 transition-all duration-300 text-base font-semibold hover:scale-110 transform"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-400 transition-all duration-300 text-base font-semibold hover:scale-110 transform"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Right Column: Profile Headshot and Interactive Terminal */}
        <div className="lg:col-span-5 flex flex-col items-center gap-8 justify-center animate-fade-in delay-200">
          
          {/* Glowing Animated Headshot Frame */}
          <div className="photo-frame-container hover:scale-105 transition-transform duration-500">
            <div className="photo-frame"></div>
            <div className="photo-frame-inner">
              <img 
                src="/profile_headshot.png" 
                alt={profile.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Interactive Shell Terminal Widget */}
          <div className="w-full max-w-md mx-auto">
            <div className="terminal-window border border-white/10 font-mono text-left w-full shadow-2xl rounded-lg overflow-hidden bg-slate-950/80">
              <div className="terminal-header bg-slate-900/90 px-4 py-2.5 flex items-center border-b border-white/5">
                <span className="terminal-dot terminal-dot--red"></span>
                <span className="terminal-dot terminal-dot--yellow"></span>
                <span className="terminal-dot terminal-dot--green"></span>
                <span className="terminal-title text-slate-400 text-xs font-sans tracking-wide ml-auto mr-auto">bash - ram@portfolio</span>
              </div>
              <div ref={terminalBodyRef} className="terminal-body p-4 h-48 overflow-y-auto text-xs text-emerald-400 leading-relaxed font-mono">
                {terminalHistory.map((line, idx) => (
                  <div key={idx} className="whitespace-pre-wrap">
                    {line}
                  </div>
                ))}
                <form onSubmit={handleTerminalSubmit} className="terminal-input-line flex items-center mt-1">
                  <span className="text-emerald-400 font-bold shrink-0">guest@ram-portfolio:~$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    className="terminal-input bg-transparent border-none outline-none text-white ml-2 flex-grow focus:ring-0"
                    placeholder="help..."
                  />
                </form>
              </div>
            </div>
          </div>

        </div>

      </div>
    </SectionWrapper>
  );
}
