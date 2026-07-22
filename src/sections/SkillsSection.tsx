import { skills } from '../data/skills';
import SectionWrapper from '../components/SectionWrapper';

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" title="Skills" className="bg-transparent">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mx-auto px-4">
        {skills.map((skillCategory) => (
          <div
            key={skillCategory.category}
            className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col items-center text-center"
          >
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4 tracking-wide font-sans">
              {skillCategory.category}
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {skillCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="chip chip--primary cursor-default px-3 py-1.5 rounded-full text-xs font-semibold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
