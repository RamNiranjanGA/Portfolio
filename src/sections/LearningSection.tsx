import { learningItems } from '../data/learning';
import SectionWrapper from '../components/SectionWrapper';

export default function LearningSection() {
  const getTypeLabel = (type: string) => {
    if (type === 'workshop') return '🎓 Workshop';
    if (type === 'certification') return '📜 Certification';
    if (type === 'paper') return '📝 Paper Presentation';
    return type;
  };

  return (
    <SectionWrapper id="learning" title="Learning & Certifications" className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {learningItems.map((item, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 sm:p-6 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center"
          >
            <div className="text-xs sm:text-sm font-semibold text-blue-600 mb-2">
              {getTypeLabel(item.type)}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
              {item.title}
            </h3>
            {item.organization && (
              <p className="text-sm sm:text-base text-gray-700 mb-1">{item.organization}</p>
            )}
            {item.date && (
              <p className="text-xs sm:text-sm text-gray-600 mb-2">{item.date}</p>
            )}
            {item.description && (
              <p className="text-sm sm:text-base text-gray-700">{item.description}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
