import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import CapabilitiesSection from "@/components/sections/capabilities-section";
import WorkSection from "@/components/sections/work-section";
import IdeasSection from "@/components/sections/ideas-section";
import CareersSection from "@/components/sections/careers-section";
import PartnersSection from "@/components/sections/partners-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="bg-background">
        <AboutSection />
        <CapabilitiesSection />
      </div>
      <WorkSection />
      <div className="bg-background">
        <PartnersSection />
        <IdeasSection />
        <CareersSection />
      </div>
    </>
  );
}
