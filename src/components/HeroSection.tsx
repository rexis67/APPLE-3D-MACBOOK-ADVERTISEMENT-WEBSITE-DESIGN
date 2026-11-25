"use client";

import { playHapticClick } from "@/lib/sound";

// Centralized URL for Apple Store redirect
const APPLE_STORE_URL = "https://www.apple.com/in/mac";

export default function HeroSection() {
  // Track button click analytics
  const trackBuyClick = () => {
    // In a real app, this would send to an analytics service
    console.log("Buy button clicked, redirecting to:", APPLE_STORE_URL);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden text-center bg-apple-void"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Eyebrow */}
        <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-apple-blue uppercase mb-4">
          MacBook Air · M4
        </p>

        {/* Headline */}
        <h1
          className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold text-gradient-silver leading-[0.95] mb-6"
          style={{ letterSpacing: "-0.035em" }}
        >
          Lean. Mean.
          <br />
          M4 machine.
        </h1>

        {/* Supporting copy */}
        <p
          className="text-lg sm:text-xl md:text-2xl text-apple-secondary max-w-2xl mx-auto font-normal leading-snug mb-10"
          style={{ letterSpacing: "-0.01em" }}
        >
          Strikingly thin. Remarkably capable. Powered by M4.
        </p>

        {/* High-Resolution Hero Visual */}
        <div className="relative flex justify-center items-center max-w-4xl mx-auto">
          {/* Subtle Ambient Glow behind display */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-sky-500/10 blur-[90px] rounded-full pointer-events-none" />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="MacBook Air 13-inch with M4 in floating profile"
            className="w-full object-contain mx-auto select-none pointer-events-none relative z-10"
            src="/images/macbook/hero_assembled.jpg"
            style={{
              filter: "drop-shadow(0 20px 45px rgba(0,0,0,0.95)) contrast(1.04)",
              maxHeight: "560px",
            }}
          />
        </div>

        {/* Key Specification Highlights */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] grid grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          <div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">
              1.13 cm
            </div>
            <div className="text-[11px] sm:text-xs text-apple-muted mt-1">
              Impossibly thin
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">
              Up to 18 hrs
            </div>
            <div className="text-[11px] sm:text-xs text-apple-muted mt-1">
              Battery life
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white tabular-nums">
              Apple M4
            </div>
            <div className="text-[11px] sm:text-xs text-apple-muted mt-1">
              Next-gen chip
            </div>
          </div>
        </div>

        {/* Quick CTA */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href={APPLE_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              playHapticClick();
              trackBuyClick();
            }}
            className="bg-apple-blue hover:bg-apple-blue-hover text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition duration-150 shadow-lg shadow-apple-blue/20"
            aria-label="Open Apple Store in new tab"
          >
            Buy from $1,099
          </a>
          <a
            href="#engineering"
            onClick={() => playHapticClick()}
            className="text-apple-secondary hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full border border-white/10 hover:border-white/20 transition duration-150"
          >
            Explore the architecture ↓
          </a>
        </div>
      </div>
    </section>
  );
}
