"use client";

import { useState } from "react";
import { playHapticClick } from "@/lib/sound";

type Tone = "concise" | "professional" | "friendly";

const TONE_TEXTS: Record<Tone, { label: string; text: string }> = {
  concise: {
    label: "Concise",
    text: "“Meeting moved to 3 PM. Updated deck attached for final review.”",
  },
  professional: {
    label: "Professional",
    text: "“The quarterly synchronization has been rescheduled to 3:00 PM EST. Please find the finalized presentation materials enclosed for your perusal.”",
  },
  friendly: {
    label: "Friendly",
    text: "“Hey team! We shifted the catch-up to 3 PM today. Took a pass at the slides and linked them here whenever you're ready!”",
  },
};

export default function AppleIntelligenceSection() {
  const [selectedTone, setSelectedTone] = useState<Tone>("concise");
  const [isCleaned, setIsCleaned] = useState(false);
  const [isCleaning, setIsCleaning] = useState(false);

  const handleToneChange = (tone: Tone) => {
    playHapticClick(1400, 0.03);
    setSelectedTone(tone);
  };

  const handleCleanToggle = () => {
    playHapticClick(1600, 0.05);
    setIsCleaning(true);
    setTimeout(() => {
      setIsCleaned((prev) => !prev);
      setIsCleaning(false);
    }, 450);
  };

  return (
    <section
      id="apple-intelligence"
      className="py-20 md:py-28 px-6 bg-apple-panel border-b border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-apple-blue/10 border border-apple-blue/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-apple-blue animate-pulse" />
            <span className="text-[11px] font-semibold tracking-[0.15em] text-apple-blue uppercase">
              Apple Intelligence
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gradient-silver mb-4"
            style={{ letterSpacing: "-0.025em" }}
          >
            AI at the speed of thought.
            <br className="hidden sm:block" />
            Built into your every day.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-apple-muted leading-relaxed max-w-2xl mx-auto">
            Built right into macOS, Apple Intelligence helps you write, express
            yourself, and get things done effortlessly. Grounded in your personal
            context, with groundbreaking on-device privacy protections.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Card 1: Interactive Writing Tools Simulator */}
          <div
            className="rounded-3xl bg-black/50 border border-white/[0.06] p-7 flex flex-col justify-between hover:border-apple-blue/30 transition-all duration-300 group"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white/[0.06] flex items-center justify-center mb-6 text-apple-blue">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Writing Tools</h3>
              <p className="text-xs sm:text-sm text-apple-muted leading-relaxed mb-6">
                Proofread, summarize, and rewrite text across apps with a single click. Click below to preview tone styles.
              </p>
            </div>

            <div className="rounded-2xl bg-apple-subtle border border-white/[0.06] p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] text-apple-muted border-b border-white/[0.06] pb-2">
                <span className="font-medium text-white">Tone Rewrite</span>
                <span className="text-apple-blue font-medium">Interactive Demo</span>
              </div>
              <div className="flex items-center gap-1.5">
                {(["concise", "professional", "friendly"] as Tone[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => handleToneChange(t)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all ${
                      selectedTone === t
                        ? "bg-apple-blue text-white shadow-sm"
                        : "bg-white/[0.06] text-apple-muted hover:text-white"
                    }`}
                  >
                    {TONE_TEXTS[t].label}
                  </button>
                ))}
              </div>
              <div className="min-h-[75px] bg-black/40 p-3 rounded-lg border border-white/[0.05] relative overflow-hidden flex items-center">
                <p className="text-[11px] text-white/90 italic leading-snug transition-all duration-300">
                  {TONE_TEXTS[selectedTone].text}
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Clean Up Tool */}
          <div
            className="rounded-3xl bg-black/50 border border-white/[0.06] p-7 flex flex-col justify-between hover:border-apple-blue/30 transition-all duration-300 group"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white/[0.06] flex items-center justify-center mb-6 text-apple-blue">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Clean Up Tool</h3>
              <p className="text-xs sm:text-sm text-apple-muted leading-relaxed mb-6">
                Remove photobombers and distracting objects with one click while preserving context and shadows.
              </p>
            </div>

            <div className="rounded-2xl bg-apple-subtle border border-white/[0.06] p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-apple-muted">On-Device Removal</span>
                <button
                  onClick={handleCleanToggle}
                  className="px-2 py-0.5 rounded bg-apple-blue/20 text-apple-blue text-[10px] font-semibold hover:bg-apple-blue hover:text-white transition-colors"
                >
                  {isCleaned ? "Reset Subject" : "Click to Clean"}
                </button>
              </div>

              <div
                onClick={handleCleanToggle}
                className="h-24 rounded-xl bg-black/60 border border-white/[0.05] relative overflow-hidden flex items-center justify-center cursor-pointer select-none group/canvas"
              >
                {/* Simulated photo scene */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-950/40 via-indigo-950/20 to-black/60" />

                {/* Simulated distraction element */}
                <div
                  className={`relative z-10 px-3 py-1.5 rounded-lg border transition-all duration-500 flex items-center gap-2 ${
                    isCleaned
                      ? "opacity-0 scale-75 blur-md"
                      : "opacity-100 bg-white/10 border-white/20"
                  }`}
                >
                  <span className="text-xs">🚶</span>
                  <span className="text-[10px] text-white/80">Unwanted Passerby</span>
                </div>

                {isCleaned && (
                  <div className="absolute inset-0 flex items-center justify-center bg-apple-blue/10 backdrop-blur-[1px] animate-in fade-in">
                    <span className="text-[11px] text-apple-blue font-medium tracking-wide">
                      ✦ Cleaned &amp; Blended
                    </span>
                  </div>
                )}

                {/* Shimmer sweep on cleaning */}
                {isCleaning && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-apple-blue/40 to-transparent animate-[pulse_0.4s_ease-in-out]" />
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Siri & Personal Context */}
          <div
            className="rounded-3xl bg-black/50 border border-white/[0.06] p-7 flex flex-col justify-between hover:border-apple-blue/30 transition-all duration-300 group"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-white/[0.06] flex items-center justify-center mb-6 text-apple-blue">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Personal Context Awareness</h3>
              <p className="text-xs sm:text-sm text-apple-muted leading-relaxed mb-5">
                Rich semantic indexing across Mail, Calendar, Messages, and Files powered by the 16-core Neural Engine.
              </p>
            </div>

            <div className="rounded-2xl bg-apple-subtle border border-white/[0.06] p-4 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-apple-muted border-b border-white/[0.06] pb-2">
                <span className="font-medium text-white">Semantic Queries</span>
                <span className="text-apple-blue">On-Device</span>
              </div>
              <div className="space-y-1.5">
                <div className="p-2 rounded-lg bg-black/40 border border-white/[0.05] text-[11px] text-apple-muted flex items-center justify-between">
                  <span>“Find flight PDF from Sarah&apos;s email”</span>
                  <span className="text-[10px] text-apple-blue font-medium">Mail</span>
                </div>
                <div className="p-2 rounded-lg bg-black/40 border border-white/[0.05] text-[11px] text-apple-muted flex items-center justify-between">
                  <span>“Pull keynote deck on Q4 roadmap”</span>
                  <span className="text-[10px] text-apple-blue font-medium">Keynote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
