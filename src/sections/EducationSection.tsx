import { education } from '../data/education';
import SectionWrapper from '../components/SectionWrapper';

export default function EducationSection() {
  return (
    <SectionWrapper id="education" title="Education" className="bg-gradient-to-br from-gray-50 to-purple-50">
      <div className="space-y-4 sm:space-y-6">
        {education.map((edu, index) => (
          <div
            key={index}
            className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-1 text-center"
          >
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">
              {edu.degree}
            </h3>
            <p className="text-base sm:text-lg text-gray-700 mt-1">
              {edu.institution}
              {edu.university && ` (${edu.university})`}
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mt-3 text-sm sm:text-base text-gray-600">
              <span>{edu.duration}</span>
              {edu.cgpa && <span>• CGPA: {edu.cgpa}</span>}
              {edu.percentage && <span>• {edu.percentage}</span>}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
