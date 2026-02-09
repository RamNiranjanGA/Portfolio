import { profile } from '../data/profile';
import Button from '../components/Button';
import SectionWrapper from '../components/SectionWrapper';

export default function HeroSection() {
  return (
    <SectionWrapper id="home" className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen flex items-center">
      <div className="text-center w-full px-4 sm:px-6 md:px-8">
        <div className="animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-4 sm:mb-6 font-semibold">
            {profile.role}
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            {profile.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 px-4">
            <Button href="#projects" variant="primary" className="w-full sm:w-auto">
              View Projects
            </Button>
            <Button href="/Resume.pdf" variant="secondary" className="w-full sm:w-auto">
              Download Resume
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 px-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-all duration-300 text-base sm:text-lg font-medium hover:scale-110 transform"
            >
              GitHub →
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-all duration-300 text-base sm:text-lg font-medium hover:scale-110 transform"
            >
              LinkedIn →
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
