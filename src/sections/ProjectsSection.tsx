import { projects } from '../data/projects';
import SectionWrapper from '../components/SectionWrapper';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects" title="Projects" className="bg-transparent">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl mx-auto px-4">
        {projects.map((project, index) => {
          const isLastAndOdd = index === projects.length - 1 && projects.length % 2 !== 0;
          return (
            <div key={project.id} className={isLastAndOdd ? "lg:col-span-2 lg:w-full lg:max-w-2xl lg:mx-auto" : "h-full"}>
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
