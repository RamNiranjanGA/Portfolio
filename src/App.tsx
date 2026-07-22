import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import EducationSection from './sections/EducationSection';
import LearningSection from './sections/LearningSection';
import ContactSection from './sections/ContactSection';

function App() {
  return (
    <div className="min-h-screen page-shell">
      <Navbar />
      <main className="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <LearningSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App


