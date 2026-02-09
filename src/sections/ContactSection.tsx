import { profile } from '../data/profile';
import SectionWrapper from '../components/SectionWrapper';

export default function ContactSection() {
  return (
    <SectionWrapper id="contact" title="Get In Touch" className="bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-2xl mx-auto text-center px-4">
        <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto">
          I'm currently looking for new opportunities. Whether you have a question 
          or just want to say hi, feel free to reach out!
        </p>
        
        <div className="space-y-3 sm:space-y-4">
          <div className="card card--lift text-center max-w-xl mx-auto">
            <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-2">Email</h3>
            <a
              href={`mailto:${profile.email}`}
              className="text-lg sm:text-xl text-blue-600 hover:text-blue-800 font-medium break-all"
            >
              {profile.email}
            </a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="card card--lift text-center h-full flex flex-col justify-center gap-1">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-2">GitHub</h3>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg text-blue-600 hover:text-blue-800 font-medium"
              >
                View Profile →
              </a>
            </div>
            
            <div className="card card--lift text-center h-full flex flex-col justify-center gap-1">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-500 uppercase mb-2">LinkedIn</h3>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg text-blue-600 hover:text-blue-800 font-medium"
              >
                Connect →
              </a>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
