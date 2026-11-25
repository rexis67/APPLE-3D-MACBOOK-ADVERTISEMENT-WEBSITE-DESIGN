"use client";

import { useState } from "react";
import { playHapticClick } from "@/lib/sound";

type ChipGeneration = "m1" | "m2";

interface Benchmark {
  label: string;
  category: string;
  m4Value: number;
  comparisonValue: number;
  unit: string;
  multiplierText: string;
}

const BENCHMARKS: Record<ChipGeneration, Benchmark[]> = {
  m1: [
    {
      label: "CPU Multi-Core Performance",
      category: "Code Compilation & Logic Pro",
      m4Value: 100,
      comparisonValue: 43,
      unit: "index",
      multiplierText: "Up to 2.3× faster than M1",
    },
    {
      label: "GPU Graphics & Ray Tracing",
      category: "Hardware-accelerated 3D & Gaming",
      m4Value: 100,
      comparisonValue: 45,
      unit: "index",
      multiplierText: "Up to 2.2× faster graphics than M1",
    },
    {
      label: "Neural Engine AI Workloads",
      category: "Local LLM Inference & Image Generation",
      m4Value: 100,
      comparisonValue: 31,
      unit: "index",
      multiplierText: "Up to 3.2× faster AI processing than M1",
    },
    {
      label: "Unified Memory Bandwidth",
      category: "Bandwidth Throughput",
      m4Value: 120,
      comparisonValue: 68,
      unit: "GB/s",
      multiplierText: "1.8× memory throughput (120 GB/s vs 68 GB/s)",
    },
  ],
  m2: [
    {
      label: "CPU Multi-Core Performance",
      category: "Code Compilation & Logic Pro",
      m4Value: 100,
      comparisonValue: 62,
      unit: "index",
      multiplierText: "Up to 1.6× faster than M2",
    },
    {
      label: "GPU Graphics & Ray Tracing",
      category: "Hardware-accelerated 3D & Gaming",
      m4Value: 100,
      comparisonValue: 65,
      unit: "index",
      multiplierText: "Up to 1.5× faster graphics than M2",
    },
    {
      label: "Neural Engine AI Workloads",
      category: "Local LLM Inference & Image Generation",
      m4Value: 100,
      comparisonValue: 52,
      unit: "index",
      multiplierText: "Up to 1.9× faster AI processing than M2",
    },
    {
      label: "Unified Memory Bandwidth",
      category: "Bandwidth Throughput",
      m4Value: 120,
      comparisonValue: 100,
      unit: "GB/s",
      multiplierText: "1.2× memory throughput (120 GB/s vs 100 GB/s)",
    },
  ],
};

export default function ComparatorSection() {
  const [selectedBaseline, setSelectedBaseline] = useState<ChipGeneration>("m1");

  const handleBaselineChange = (gen: ChipGeneration) => {
    playHapticClick(1300, 0.03);
    setSelectedBaseline(gen);
  };

  const currentData = BENCHMARKS[selectedBaseline];

  return (
    <section id="compare" className="py-20 md:py-28 px-6 bg-apple-void border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.15em] text-apple-blue uppercase mb-2">
            Generational Upgrade
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
            style={{ letterSpacing: "-0.025em" }}
          >
            How M4 compares.
          </h2>
          <p className="text-sm md:text-base text-apple-muted max-w-xl mx-auto leading-relaxed">
            Whether upgrading from an earlier Apple Silicon generation or Intel, see the monumental leap in processing efficiency.
          </p>

          {/* Toggle Buttons */}
          <div className="inline-flex items-center gap-1 p-1 bg-apple-panel rounded-full border border-white/[0.08] mt-8">
            <button
              onClick={() => handleBaselineChange("m1")}
              className={`px-5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedBaseline === "m1"
                  ? "bg-apple-blue text-white shadow-sm"
                  : "text-apple-muted hover:text-white"
              }`}
            >
              Compare with M1
            </button>
            <button
              onClick={() => handleBaselineChange("m2")}
              className={`px-5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedBaseline === "m2"
                  ? "bg-apple-blue text-white shadow-sm"
                  : "text-apple-muted hover:text-white"
              }`}
            >
              Compare with M2
            </button>
          </div>
        </div>

        {/* Comparison Bars */}
        <div
          className="rounded-3xl bg-apple-panel border border-white/[0.06] p-6 sm:p-10 space-y-8"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          {currentData.map((bench) => (
            <div key={bench.label} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <div>
                  <span className="font-semibold text-white text-sm block sm:inline mr-2">
                    {bench.label}
                  </span>
                  <span className="text-apple-muted text-[11px]">({bench.category})</span>
                </div>
                <span className="text-apple-blue font-semibold text-xs sm:text-right">
                  {bench.multiplierText}
                </span>
              </div>

              {/* M4 Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-apple-secondary">
                  <span className="font-medium text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-apple-blue" />
                    MacBook Air (M4)
                  </span>
                  <span className="font-mono text-white">
                    {bench.unit === "GB/s" ? "120 GB/s" : "100%"}
                  </span>
                </div>
                <div className="h-3 w-full bg-black/60 rounded-full overflow-hidden p-0.5 border border-white/[0.05]">
                  <div
                    className="h-full bg-gradient-to-r from-apple-blue to-sky-400 rounded-full transition-all duration-700 ease-out"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              {/* Baseline Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-apple-muted">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white/20" />
                    MacBook Air ({selectedBaseline.toUpperCase()})
                  </span>
                  <span className="font-mono">
                    {bench.unit === "GB/s"
                      ? `${bench.comparisonValue} GB/s`
                      : `${bench.comparisonValue}%`}
                  </span>
                </div>
                <div className="h-2.5 w-full bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/[0.04]">
                  <div
                    className="h-full bg-white/20 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${bench.comparisonValue}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
