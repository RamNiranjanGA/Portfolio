import { education } from '../data/education';
import SectionWrapper from '../components/SectionWrapper';

export default function EducationSection() {
  return (
    <SectionWrapper id="education" title="Education" className="bg-transparent">
      <div className="timeline-container w-full px-4">
        {education.map((edu, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`timeline-item ${isEven ? 'timeline-item--left' : 'timeline-item--right'} animate-fade-in`}
            >
              <div className="timeline-dot-node"></div>
              <div className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl">
                <span className="text-xs font-bold text-indigo-400 block mb-1 tracking-wider uppercase">
                  {edu.duration}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white font-sans">
                  {edu.degree}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 mt-1 font-medium">
                  {edu.institution}
                  {edu.university && <span className="text-slate-500 font-normal"> ({edu.university})</span>}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 justify-start timeline-item--left:justify-end">
                  {edu.cgpa && (
                    <span className="chip chip--primary text-xs font-semibold px-2.5 py-1 rounded-full">
                      {edu.cgpa}
                    </span>
                  )}
                  {edu.percentage && (
                    <span className="chip chip--primary text-xs font-semibold px-2.5 py-1 rounded-full">
                      Score: {edu.percentage}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
