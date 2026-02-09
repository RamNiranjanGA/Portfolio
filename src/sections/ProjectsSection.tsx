import { projects } from '../data/projects';
import SectionWrapper from '../components/SectionWrapper';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects" title="Projects" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
}
