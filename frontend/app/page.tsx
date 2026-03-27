import { AuroraBackground } from "@/components/ambient/AuroraBackground";
import { HeroSection } from "@/components/landing/HeroSection";
import { AppNavigation } from "@/components/shared/AppNavigation";
import { SafetyStatement } from "@/components/shared/SafetyStatement";

export default function LandingPage() {
  return (
    <main className="page-shell grain-overlay">
      <AuroraBackground />
      <AppNavigation />
      <HeroSection />
      <section className="mx-auto mb-10 max-w-6xl px-6 pb-12 md:px-10">
        <SafetyStatement />
      </section>
    </main>
  );
}
