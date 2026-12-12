import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutChronologySection } from "@/components/sections/AboutChronologySection";
import { KineticMarquee } from "@/components/sections/KineticMarquee";
import { GrowthEngineSection } from "@/components/sections/GrowthEngineSection";
import { SkillsShowcaseSection } from "@/components/sections/SkillsShowcaseSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { PracticeSection } from "@/components/sections/PracticeSection";
import { ContactFooterSection } from "@/components/sections/ContactFooterSection";
import { JellyScrollEffect } from "@/components/ui/JellyScrollEffect";

export default function HomePage() {
  return (
    <div className="min-h-[100svh] bg-[#0B0F19] text-[#F8FAFC]">
      <Navbar />
      <main id="main-content">
        <JellyScrollEffect />
        <HeroSection />
        <AboutChronologySection />
        <KineticMarquee />
        <GrowthEngineSection />
        <SkillsShowcaseSection />
        <ExperienceSection />
        <PracticeSection />
      </main>
      <ContactFooterSection />
    </div>
  );
}
