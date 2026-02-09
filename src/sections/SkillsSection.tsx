import { skills } from '../data/skills';
import SectionWrapper from '../components/SectionWrapper';

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" title="Skills" className="bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        {skills.map((skillCategory) => (
          <div
            key={skillCategory.category}
            className="card card--lift text-center"
          >
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              {skillCategory.category}
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {skillCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="chip chip--primary cursor-default"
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
