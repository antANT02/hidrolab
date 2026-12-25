import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BentoSolutions } from "@/components/BentoSolutions";
import { EngineeringSection } from "@/components/EngineeringSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-base text-text-primary">
      <Navbar />
      <main>
        <HeroSection />
        <BentoSolutions />
        <EngineeringSection />
      </main>
      <Footer />
    </div>
  );
}
