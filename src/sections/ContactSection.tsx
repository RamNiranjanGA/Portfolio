import { useState } from 'react';
import { profile } from '../data/profile';
import SectionWrapper from '../components/SectionWrapper';

export default function ContactSection() {
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <SectionWrapper id="contact" title="Get In Touch" className="bg-transparent">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center px-4">
        
        {/* Responsive Centered 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-2">
          {/* Email Card */}
          <div className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-between min-h-[250px] transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email</h3>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-indigo-400 hover:text-indigo-300 font-medium font-sans break-all px-2 line-clamp-2 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <button
              onClick={() => copyToClipboard(profile.email, 'email')}
              className="mt-6 w-full text-xs py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all font-semibold tracking-wide uppercase cursor-pointer"
            >
              {copiedType === 'email' ? 'Copied! ✓' : 'Copy Email'}
            </button>
          </div>

          {/* Phone Card */}
          <div className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-between min-h-[250px] transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.58c0-1.259.734-2.5 2.012-3.038a3.362 3.362 0 0 1 3.488.765l1.66 1.66a1.125 1.125 0 0 1 0 1.585l-1.06 1.06a1.945 1.945 0 0 0-.547 1.832 12.401 12.401 0 0 0 4.701 4.701 1.945 1.945 0 0 0 1.832-.547l1.06-1.06a1.125 1.125 0 0 1 1.585 0l1.66 1.66a3.362 3.362 0 0 1 .765 3.488c-.538 1.278-1.779 2.012-3.038 2.012a9.125 9.125 0 0 1-9.125-9.125Z" />
                </svg>
              </div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Phone</h3>
              <a
                href={`tel:${profile.phone}`}
                className="text-sm text-indigo-400 hover:text-indigo-300 font-medium font-sans hover:underline"
              >
                {profile.phone}
              </a>
            </div>
            <button
              onClick={() => copyToClipboard(profile.phone || '', 'phone')}
              className="mt-6 w-full text-xs py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all font-semibold tracking-wide uppercase cursor-pointer"
            >
              {copiedType === 'phone' ? 'Copied! ✓' : 'Copy Phone'}
            </button>
          </div>

          {/* GitHub Card */}
          <div className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-between min-h-[250px] transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                <svg className="w-6 h-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">GitHub</h3>
              <span className="text-sm text-slate-300 font-medium font-sans">
                RamNiranjan-git-01
              </span>
            </div>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full text-xs py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all font-semibold tracking-wide uppercase text-center block cursor-pointer"
            >
              View GitHub
            </a>
          </div>

          {/* LinkedIn Card */}
          <div className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col items-center justify-between min-h-[250px] transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 border border-indigo-500/20">
                <svg className="w-6 h-6 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">LinkedIn</h3>
              <span className="text-sm text-slate-300 font-medium font-sans">
                Ram Niranjan G A
              </span>
            </div>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full text-xs py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition-all font-semibold tracking-wide uppercase text-center block cursor-pointer"
            >
              Connect
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
