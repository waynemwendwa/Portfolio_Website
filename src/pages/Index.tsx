import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import MobileSection from "@/components/MobileSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">

      {/* Hero Section - The Grand Reveal */}
      <HeroSection />
      
      {/* Skills Section - The Engine Room */}
      <SkillsSection />
      
      {/* Projects Section - Digital Masterpieces */}
      <ProjectsSection />
      
      {/* Mobile Section - Powered by Kotlin */}
      <MobileSection />
      
      {/* Contact Section - The Final Call */}
      <ContactSection />
      
      {/* Footer - Crafted with Code. Fueled by Precision */}
      <Footer />
    </div>
  );
};

export default Index;
