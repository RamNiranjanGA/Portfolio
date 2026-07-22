import { experiences } from '../data/experience';
import SectionWrapper from '../components/SectionWrapper';

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" title="Work Experience" className="bg-transparent">
      <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="card card--lift w-full bg-slate-900/40 border border-white/5 p-6 sm:p-8 rounded-xl text-left"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 gap-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-sans tracking-wide">
                  {exp.role}
                </h3>
                <p className="text-base text-indigo-400 font-semibold font-sans mt-0.5">
                  {exp.company} <span className="text-slate-500 font-normal">| {exp.location}</span>
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 w-fit self-start sm:self-auto uppercase tracking-wider">
                {exp.duration}
              </span>
            </div>
            
            <p className="text-sm sm:text-base text-slate-300 mb-6 leading-relaxed font-sans">
              {exp.description}
            </p>
            
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Contributions</h4>
              <ul className="list-disc list-inside space-y-2 text-sm text-slate-300">
                {exp.bulletPoints.map((point, idx) => (
                  <li key={idx} className="leading-relaxed font-sans pl-1">{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
