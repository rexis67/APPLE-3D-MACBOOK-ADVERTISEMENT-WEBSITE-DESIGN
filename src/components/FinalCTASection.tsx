"use client";

import { playHapticClick } from "@/lib/sound";

export default function FinalCTASection() {
  return (
    <section className="relative py-20 md:py-32 px-6 bg-apple-void overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-apple-void via-apple-void to-apple-panel pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Pristine high-resolution product image */}
        <div className="mb-10 md:mb-14 relative flex justify-center items-center">
          <div className="absolute inset-0 bg-sky-500/5 blur-[80px] rounded-full pointer-events-none" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="MacBook Air with M4"
            className="w-full max-w-2xl mx-auto object-contain select-none pointer-events-none relative z-10"
            src="/images/macbook/hero_assembled.jpg"
            style={{
              filter: "drop-shadow(0 20px 45px rgba(0,0,0,0.95)) contrast(1.04)",
            }}
          />
        </div>

        <h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-silver mb-5"
          style={{ letterSpacing: "-0.035em" }}
        >
          Power. In its
          <br />
          purest form.
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-apple-muted max-w-xl mx-auto leading-relaxed mb-10">
          Experience the balance of performance, portability and precision.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#configurator"
            onClick={() => playHapticClick()}
            className="bg-apple-blue hover:bg-apple-blue-hover text-white text-sm font-medium px-8 py-3 rounded-full transition duration-150 w-full sm:w-auto text-center shadow-lg shadow-apple-blue/20"
          >
            Explore MacBook Air
          </a>
          <a
            href="#specs"
            onClick={() => playHapticClick()}
            className="text-apple-blue-dark hover:text-white text-sm font-medium px-8 py-3 rounded-full border border-white/10 hover:border-white/20 transition duration-150 w-full sm:w-auto text-center"
          >
            Review full specifications
          </a>
        </div>
      </div>
    </section>
  );
}
