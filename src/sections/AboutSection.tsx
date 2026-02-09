import SectionWrapper from '../components/SectionWrapper';

export default function AboutSection() {
  return (
    <SectionWrapper id="about" title="About Me" className="bg-white">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-gray-700 leading-relaxed">
          <p className="animate-fade-in">
            I'm a B.Tech Information Technology student passionate about building 
            web applications that solve real problems. I focus on creating solutions 
            that are simple, functional, and user-friendly.
          </p>
          <p className="animate-fade-in">
            Currently, I'm deepening my knowledge in full-stack development, exploring 
            modern frameworks like React and Node.js. I enjoy working on projects that 
            challenge me to think critically and learn new technologies. My goal is to 
            build products that make a meaningful impact.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
