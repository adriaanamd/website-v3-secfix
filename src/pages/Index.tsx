import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GameplaySection from "@/components/GameplaySection";
import AboutSection from "@/components/AboutSection";
import YoutubeSection from "@/components/YoutubeSection";
import DiscordSection from "@/components/DiscordSection";
import CreatorSection from "@/components/CreatorSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen min-h-[100dvh] bg-surface-page text-ink flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <GameplaySection />
        <AboutSection />
        <YoutubeSection />
        <DiscordSection />
        <CreatorSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
