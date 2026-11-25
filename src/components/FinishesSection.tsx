"use client";

import { useState } from "react";
import { playHapticClick } from "@/lib/sound";

const FINISHES = [
  {
    name: "Sky Blue",
    color: "#7BAFD4",
    accentGlow: "rgba(123, 175, 212, 0.15)",
    description: "A fresh, vibrant aluminium finish with cool sky-blue undertones.",
    tag: "New Finish",
  },
  {
    name: "Silver",
    color: "#e3e4e6",
    accentGlow: "rgba(227, 228, 230, 0.12)",
    description: "Timeless pure raw aluminium reflecting pristine natural ambient light.",
    tag: "Classic",
  },
  {
    name: "Starlight",
    color: "#e2dcd2",
    accentGlow: "rgba(226, 220, 210, 0.15)",
    description: "Luminous warm champagne metallic with subtle golden luster.",
    tag: "Warm Luster",
  },
  {
    name: "Midnight",
    color: "#2e3642",
    accentGlow: "rgba(46, 54, 66, 0.25)",
    description: "Deep cosmic blue-black with breakthrough fingerprint-resistant seal.",
    tag: "Deep Matte",
  },
];

export default function FinishesSection() {
  const [activeFinish, setActiveFinish] = useState(3); // Default to Midnight

  const currentFinish = FINISHES[activeFinish];

  const handleFinishChange = (idx: number) => {
    playHapticClick(1400, 0.02);
    setActiveFinish(idx);
  };

  return (
    <section
      id="finishes"
      className="py-24 px-6 bg-apple-panel border-t border-b border-white/[0.06] relative overflow-hidden text-center"
    >
      {/* Subtle Ambient Color Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: currentFinish.accentGlow }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <p className="text-xs font-semibold tracking-[0.18em] text-apple-muted uppercase mb-2">
          Four stellar finishes
        </p>
        <h2
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4"
          style={{ letterSpacing: "-0.025em" }}
        >
          Take your pick.
        </h2>
        <p className="text-apple-muted text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Engineered from 100% recycled aluminium with a breakthrough anodization seal for durability and fingerprint resistance.
        </p>

        {/* Precision Color Swatches */}
        <div className="inline-flex items-center gap-5 p-3 rounded-full bg-black/60 border border-white/[0.10] mb-8 shadow-xl">
          {FINISHES.map((finish, i) => (
            <button
              key={finish.name}
              aria-label={`${finish.name} Finish`}
              className="relative group p-1 rounded-full transition focus:outline-none"
              onClick={() => handleFinishChange(i)}
            >
              <span
                className={`w-9 h-9 rounded-full block border transition-all duration-200 cursor-pointer ${
                  activeFinish === i
                    ? "ring-2 ring-apple-blue ring-offset-3 ring-offset-black border-white/30 scale-110 shadow-lg"
                    : "ring-0 border-white/20 hover:border-white/40 hover:scale-105"
                }`}
                style={{ backgroundColor: finish.color }}
              />
            </button>
          ))}
        </div>

        {/* Selected Finish Metadata */}
        <div className="min-h-[70px] flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl font-bold text-white tracking-tight">
              {currentFinish.name}
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 font-mono tracking-wide">
              {currentFinish.tag}
            </span>
          </div>
          <div className="text-xs sm:text-sm text-apple-muted max-w-md leading-relaxed">
            {currentFinish.description}
          </div>
        </div>

        {/* Anodization & Material Highlights */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto text-center">
          <div>
            <div className="text-lg font-bold text-white tracking-tight">100% Recycled</div>
            <div className="text-[11px] text-apple-muted mt-0.5">Aluminum unibody</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white tracking-tight">Anodized Seal</div>
            <div className="text-[11px] text-apple-muted mt-0.5">Fingerprint resistance</div>
          </div>
          <div>
            <div className="text-lg font-bold text-white tracking-tight">Micro-Bead</div>
            <div className="text-[11px] text-apple-muted mt-0.5">Tactile textured finish</div>
          </div>
        </div>
      </div>
    </section>
  );
}
