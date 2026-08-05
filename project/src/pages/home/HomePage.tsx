import CoreServicesSection from "./CoreServicesSection";
import HeroSection from "./HeroSection";
import TrustSection from "./TrustSection";

// CNT-PG-100 · 메인
export default function HomePage() {
  return (
    <main className="page page--home">
      <HeroSection />
      <CoreServicesSection />
      <TrustSection />
    </main>
  );
}
