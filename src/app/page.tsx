import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import DesignPhilosophy from '@/components/DesignPhilosophy';
import FeaturedWork from '@/components/FeaturedWork';
import GitHubActivitySection from '@/components/GitHubActivitySection';
import QgraphyExperience from '@/components/QgraphyExperience';
import AISection from '@/components/AISection';
import ProcessSection from '@/components/ProcessSection';
import Capabilities from '@/components/Capabilities';
import Marquee from '@/components/Marquee';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />

      <main className="flex flex-col w-full relative">
        <Hero />
        <AboutSection />
        <DesignPhilosophy />
        <FeaturedWork />
        <GitHubActivitySection />
        <QgraphyExperience />
        <AISection />
        <ProcessSection />
        <Capabilities />
        <Marquee />
        <ContactSection />
      </main>

      <Footer />
    </SmoothScroll>
  );
}
