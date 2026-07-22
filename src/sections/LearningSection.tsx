import { learningItems } from '../data/learning';
import SectionWrapper from '../components/SectionWrapper';

export default function LearningSection() {
  const getTypeLabel = (type: string) => {
    if (type === 'certification') return '🏆 Certification';
    if (type === 'achievement') return '🚀 Coding Achievement';
    return type;
  };

  return (
    <SectionWrapper id="learning" title="Certifications & Achievements" className="bg-transparent">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mx-auto px-4">
        {learningItems.map((item, index) => (
          <div
            key={index}
            className="card card--lift bg-slate-900/40 border border-white/5 p-6 rounded-xl flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex justify-between items-start mb-3 gap-2">
                <span className={`px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wide ${
                  item.type === 'achievement' 
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {getTypeLabel(item.type)}
                </span>
                {item.date && (
                  <span className="text-xs text-slate-500 font-semibold">{item.date}</span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-sans tracking-wide">
                {item.title}
              </h3>
              {item.organization && (
                <p className="text-sm text-slate-400 mb-3 font-sans font-medium">{item.organization}</p>
              )}
              {item.description && (
                <p className="text-sm text-slate-300 leading-relaxed font-sans">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
