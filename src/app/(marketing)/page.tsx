import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { IndicationsSection } from "@/components/sections/indications-section";
import { AuthorityGallerySection } from "@/components/sections/authority-gallery-section";
import { SocialProofLocationSection } from "@/components/sections/social-proof-location-section";
import { FinalFooterSection } from "@/components/sections/final-footer-section";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ComparisonSection />
      <IndicationsSection />
      <AuthorityGallerySection />
      <SocialProofLocationSection />
      <FinalFooterSection />
    </>
  );
}


