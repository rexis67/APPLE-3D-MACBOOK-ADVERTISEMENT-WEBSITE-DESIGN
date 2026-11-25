import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import EngineeringReveal from "@/components/EngineeringReveal";
import FinishesSection from "@/components/FinishesSection";
import M4ChipSection from "@/components/M4ChipSection";
import ComparatorSection from "@/components/ComparatorSection";
import AppleIntelligenceSection from "@/components/AppleIntelligenceSection";
import DisplaySection from "@/components/DisplaySection";
import BatterySection from "@/components/BatterySection";
import ConfiguratorSection from "@/components/ConfiguratorSection";
import SpecsSection from "@/components/SpecsSection";
import FinalCTASection from "@/components/FinalCTASection";
import FeedbackSection from "@/components/FeedbackSection";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import AIChatbot from "@/components/AIChatbot";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-[#f5f5f7] selection:bg-[#0071e3] selection:text-white">
      {/* 60 FPS Lenis Inertial Momentum Scroll */}
      <SmoothScroll />

      {/* Precision Apple-Style Navigation */}
      <Navigation />

      {/* Section 01: Keynote Hero Stage */}
      <HeroSection />

      {/* Section 02: Pinned Scrollytelling Engineering Disassembly */}
      <EngineeringReveal />

      {/* Section 03: Four Stellar Finishes with 360° Perspective Switcher */}
      <FinishesSection />

      {/* Section 04: Apple Silicon M4 Architecture Bento Grid */}
      <M4ChipSection />

      {/* Section 05: Generational Chip Comparator (M1 vs M2 vs M4) */}
      <ComparatorSection />

      {/* Section 06: Apple Intelligence Interactive Playground */}
      <AppleIntelligenceSection />

      {/* Section 07: Immersive Liquid Retina Display Showcase */}
      <DisplaySection />

      {/* Section 08: Battery and Portability */}
      <BatterySection />

      {/* Section 09: Interactive Hardware Configurator with Apple Pay & Share */}
      <ConfiguratorSection />

      {/* Section 10: Technical Specifications Accordion */}
      <SpecsSection />

      {/* Section 11: Final Cinematic CTA */}
      <FinalCTASection />

      {/* Section 12: Customer Reviews, Feedback & Queries */}
      <FeedbackSection />

      {/* Footer */}
      <Footer />

      {/* Floating Apple Specialist AI Chatbot */}
      <AIChatbot />
    </main>
  );
}
