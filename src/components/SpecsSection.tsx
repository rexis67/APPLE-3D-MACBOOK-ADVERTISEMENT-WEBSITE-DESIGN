"use client";

import { useState } from "react";

interface SpecGroup {
  title: string;
  specs: { label: string; value: string }[];
}

const SPEC_GROUPS: SpecGroup[] = [
  {
    title: "Chip",
    specs: [
      { label: "Chip", value: "Apple M4" },
      { label: "CPU", value: "10-core (4 performance + 6 efficiency)" },
      { label: "GPU", value: "Up to 10-core" },
      { label: "Neural Engine", value: "16-core" },
      { label: "Memory bandwidth", value: "120 GB/s" },
    ],
  },
  {
    title: "Display",
    specs: [
      { label: "Size", value: '13.6-inch (diagonal) Liquid Retina display' },
      { label: "Resolution", value: "2560 × 1664, 224 ppi" },
      { label: "Brightness", value: "500 nits" },
      { label: "Colour", value: "1 billion colours, P3 wide colour" },
      { label: "Technology", value: "True Tone, support for sRGB and P3" },
    ],
  },
  {
    title: "Memory & Storage",
    specs: [
      { label: "Unified Memory", value: "16 GB, 24 GB, or 32 GB" },
      { label: "Storage", value: "256 GB, 512 GB, 1 TB, or 2 TB SSD" },
    ],
  },
  {
    title: "Battery & Power",
    specs: [
      { label: "Battery", value: "Up to 18 hours Apple TV app movie playback" },
      { label: "Charging", value: "MagSafe 3, USB-C" },
      { label: "Power adapter", value: "30W USB-C (35W Dual USB-C optional)" },
    ],
  },
  {
    title: "Connectivity",
    specs: [
      { label: "Ports", value: "MagSafe 3, 3.5 mm headphone jack, 2× Thunderbolt / USB 4" },
      { label: "Wi-Fi", value: "Wi-Fi 6E (802.11ax)" },
      { label: "Bluetooth", value: "Bluetooth 5.3" },
    ],
  },
  {
    title: "Camera & Audio",
    specs: [
      { label: "Camera", value: "1080p FaceTime HD camera" },
      { label: "Audio", value: "Four-speaker sound system with Spatial Audio and Dolby Atmos" },
      { label: "Microphone", value: "Three-mic array with directional beamforming" },
    ],
  },
  {
    title: "Size & Weight",
    specs: [
      { label: "Height", value: "1.13 cm" },
      { label: "Width", value: "30.41 cm" },
      { label: "Depth", value: "21.5 cm" },
      { label: "Weight", value: "1.24 kg" },
    ],
  },
];

function SpecGroupComponent({ group }: { group: SpecGroup }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="border-b border-white/[0.06] last:border-b-0">
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={() => setExpanded(!expanded)}
      >
        <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-apple-blue transition-colors">
          {group.title}
        </h3>
        <svg
          className={`w-4 h-4 text-apple-muted transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {expanded && (
        <div className="pb-5 space-y-3">
          {group.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
            >
              <span className="text-xs sm:text-sm text-apple-muted sm:w-40 shrink-0">
                {spec.label}
              </span>
              <span className="text-xs sm:text-sm text-white/90">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SpecsSection() {
  return (
    <section id="specs" className="py-20 md:py-28 px-6 bg-apple-void border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-[0.15em] text-apple-muted uppercase mb-2">
            Technical Specifications
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
            style={{ letterSpacing: "-0.025em" }}
          >
            Under the hood.
          </h2>
        </div>

        <div className="rounded-3xl bg-apple-panel border border-white/[0.06] px-6 sm:px-8 md:px-10"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          {SPEC_GROUPS.map((group) => (
            <SpecGroupComponent key={group.title} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
