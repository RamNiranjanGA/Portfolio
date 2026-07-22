import { Project } from '../data/projects';
import ExternalLink from '../components/ExternalLink';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="card card--lift bg-slate-900/40 border border-white/5 text-left p-6 sm:p-8 rounded-xl flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 font-sans tracking-wide">
          {project.title}
        </h3>
        
        <div className="mb-5 space-y-1">
          <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Problem</h4>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">{project.problem}</p>
        </div>
        
        <div className="mb-5 space-y-1">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Solution</h4>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">{project.solution}</p>
        </div>
        
        <div className="mb-5 space-y-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="chip chip--primary text-xs font-semibold px-2.5 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-6 space-y-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Key Features</h4>
          <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-300">
            {project.features.map((feature, index) => (
              <li key={index} className="leading-relaxed font-sans">{feature}</li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="flex gap-4 pt-4 border-t border-white/10 mt-auto">
        <ExternalLink href={project.githubUrl} className="font-semibold text-sm sm:text-base flex items-center gap-1">
          GitHub →
        </ExternalLink>
        {project.liveDemoUrl && (
          <ExternalLink href={project.liveDemoUrl} className="font-semibold text-sm sm:text-base flex items-center gap-1">
            Live Demo →
          </ExternalLink>
        )}
      </div>
    </div>
  );
}
