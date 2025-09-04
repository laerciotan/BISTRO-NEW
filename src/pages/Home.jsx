import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { GallerySection } from "../components/GallerySection";
import { ContactSection } from "../components/ContactSection";
import { TeamSection } from "../components/TeamSection";
import { PartnersSection } from "../components/PartnersSection";
import { Footer } from "../components/Footer";

export const Home = ({ onShowLogin }) => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navbar */}
      <Navbar onShowLogin={onShowLogin} />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <ContactSection />
        <TeamSection />
        <PartnersSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
