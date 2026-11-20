import { useState } from "react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { CognitiveGraphCanvas } from "@/components/landing/CognitiveGraphCanvas";
import { HeroSection } from "@/components/landing/HeroSection";
import { StorySection } from "@/components/landing/StorySection";
import { PillarsSpotlightSection } from "@/components/landing/PillarsSpotlightSection";
import { InteractiveDemoSection } from "@/components/landing/InteractiveDemoSection";
import { ProductShowcaseBento } from "@/components/landing/ProductShowcaseBento";
import { WorkflowGraphSection } from "@/components/landing/WorkflowGraphSection";
import { AuthorityVideoSection } from "@/components/landing/AuthorityVideoSection";
import { PricingPreviewSection } from "@/components/landing/PricingPreviewSection";
import { ShowreelModal } from "@/components/landing/ShowreelModal";
import "@/components/landing/landing.css";

const Index = () => {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <div className="landing-page flex flex-col">
      <CognitiveGraphCanvas />

      <PublicHeader variant="landing" />

      <main className="relative z-10 flex-1">
        <HeroSection onOpenShowreel={() => setShowreelOpen(true)} />
        <StorySection />
        <PillarsSpotlightSection />
        <InteractiveDemoSection />
        <ProductShowcaseBento />
        <WorkflowGraphSection />
        <AuthorityVideoSection />
        <PricingPreviewSection />
      </main>

      <PublicFooter variant="landing" />

      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
    </div>
  );
};

export default Index;
