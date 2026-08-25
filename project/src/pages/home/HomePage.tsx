
import CoreServicesSection from "./CoreServicesSection";
import HeroSection from "./HeroSection";
import MissionSection from "./MissionSection";
import StatsSection from "./StatsSection";
import TrustSection from "./TrustSection";

// CNT-PG-100 · 메인
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <MissionSection />
      <CoreServicesSection />
      <TrustSection />

    </>
  );
}
