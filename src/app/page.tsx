import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import IntroLoader from "@/components/IntroLoader";
import TidalCanvas from "@/components/TidalCanvas";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WorksSection from "@/components/WorksSection";
import VideoShowcaseSection from "@/components/VideoShowcaseSection";
import ExperienceSection from "@/components/ExperienceSection";
import ManifestoSection from "@/components/ManifestoSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <IntroLoader />
      <TidalCanvas />
      <Navbar />
      <main className="relative">
        <HeroSection />
        <WorksSection />
        <VideoShowcaseSection />
        <ExperienceSection />
        <ManifestoSection />
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
