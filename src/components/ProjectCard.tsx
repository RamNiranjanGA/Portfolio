import { Project } from '../data/projects';
import ExternalLink from '../components/ExternalLink';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="card card--lift text-center">
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
        {project.title}
      </h3>
      
      <div className="mb-4">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-1">Problem</h4>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{project.problem}</p>
      </div>
      
      <div className="mb-4">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-1">Solution</h4>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{project.solution}</p>
      </div>
      
      <div className="mb-4">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-2">Tech Stack</h4>
        <div className="flex flex-wrap justify-center gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="chip chip--primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h4 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-2">Key Features</h4>
        <ul className="list-disc list-inside space-y-1 text-sm sm:text-base text-gray-700 inline-block text-left">
          {project.features.map((feature, index) => (
            <li key={index} className="leading-relaxed">{feature}</li>
          ))}
        </ul>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-4 border-t border-gray-200">
        <ExternalLink href={project.githubUrl} className="font-semibold text-sm sm:text-base">
          GitHub →
        </ExternalLink>
        {project.liveDemoUrl && (
          <ExternalLink href={project.liveDemoUrl} className="font-semibold text-sm sm:text-base">
            Live Demo →
          </ExternalLink>
        )}
      </div>
    </div>
  );
}
