import SectionWrapper from '../components/SectionWrapper';
import { profile } from '../data/profile';

export default function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me" className="bg-transparent">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch px-4 w-full max-w-5xl mx-auto">
        {/* Left bio column */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed text-left">
          <p className="animate-fade-in">
            {profile.objective}
          </p>
          <p className="animate-fade-in">
            Currently, I'm pursuing a B.Tech in Information Technology. I am deepening my knowledge in full-stack development, exploring modern frameworks like React and Node.js. 
          </p>
          <p className="animate-fade-in">
            I enjoy working on projects that challenge me to think critically and learn new technologies. My goal is to build products that make a meaningful impact.
          </p>
        </div>

        {/* Right facts column */}
        <div className="md:col-span-5 flex items-center justify-center animate-fade-in delay-200">
          <div className="card card--lift w-full max-w-sm bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col gap-5 text-left">
            <h3 className="text-xl font-bold font-sans text-white border-b border-white/10 pb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              Personal Profile
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Location</span>
                <span className="text-slate-200 font-medium">{profile.location}</span>
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Date of Birth</span>
                <span className="text-slate-200 font-medium">{profile.dob}</span>
              </div>
              
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Institution</span>
                <span className="text-slate-200 font-medium">Nehru Institute of Technology</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Degree Stream</span>
                <span className="text-slate-200 font-medium">B.Tech Information Technology</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
