import HeroSection from "@/components/sections/HeroSection";
import TrustStrip from "@/components/sections/TrustStrip";
import ValueProp from "@/components/sections/ValueProp";
import PlatformSection from "@/components/sections/PlatformSection";
import HowItWorks from "@/components/sections/HowItWorks";
import Specialties from "@/components/sections/Specialties";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import PresenceMap from "@/components/sections/PresenceMap";
import Testimonials from "@/components/sections/Testimonials";
import Partners from "@/components/sections/Partners";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <TrustStrip />
      <ValueProp />
      <PlatformSection />
      <HowItWorks />
      <Specialties />
      <ImpactMetrics />
      <PresenceMap />
      <Testimonials />
      <Partners />
      <FAQ />
      <CTA />
    </main>
  );
}
