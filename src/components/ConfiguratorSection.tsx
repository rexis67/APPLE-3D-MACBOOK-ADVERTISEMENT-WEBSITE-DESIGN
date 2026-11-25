"use client";

import { useState, useCallback, useEffect } from "react";
import { playHapticClick } from "@/lib/sound";
import ApplePayModal from "@/components/ApplePayModal";
import ShareBuildModal from "@/components/ShareBuildModal";

const MEMORY_OPTIONS = [
  { val: "16 GB", label: "Standard", price: 0, desc: "Fluid everyday multitasking and baseline for on-device Apple Intelligence." },
  { val: "24 GB", label: "Pro Tasks", price: 200, desc: "Sweet spot for creative workflows, large programming projects, and complex design." },
  { val: "32 GB", label: "Maximum", price: 400, desc: "Maximum bandwidth for heavy creative pipelines and virtual machines." },
];

const STORAGE_OPTIONS = [
  { val: "256 GB", label: "Essential", price: -100, desc: "Essential storage for daily documents and cloud-first workflows." },
  { val: "512 GB", label: "Recommended", price: 0, desc: "Sweet spot for creatives. Generous room for photo libraries and pro apps." },
  { val: "1 TB", label: "Heavy Creator", price: 200, desc: "High-capacity headroom for 4K video and dev environments." },
  { val: "2 TB", label: "Max Archive", price: 600, desc: "Maximum offline storage capacity for total archive independence." },
];

const FINISH_OPTIONS = [
  { name: "Sky Blue", color: "#7BAFD4" },
  { name: "Silver", color: "#e3e4e6" },
  { name: "Starlight", color: "#e2dcd2" },
  { name: "Midnight", color: "#2e3642" },
];

const BASE_PRICE = 1099;

export default function ConfiguratorSection() {
  const [memoryIdx, setMemoryIdx] = useState(0);
  const [storageIdx, setStorageIdx] = useState(1);
  const [finishIdx, setFinishIdx] = useState(3);
  const [isApplePayOpen, setIsApplePayOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Parse share code from query params if loaded with shared build
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        fetch(`/api/builds?code=${encodeURIComponent(code)}`)
          .then((res) => res.json())
          .then((data) => {
            if (data.success && data.build) {
              const mem = MEMORY_OPTIONS.findIndex((m) => m.val === data.build.memory);
              const ssd = STORAGE_OPTIONS.findIndex((s) => s.val === data.build.storage);
              const fin = FINISH_OPTIONS.findIndex((f) => f.name === data.build.finish);
              if (mem !== -1) setMemoryIdx(mem);
              if (ssd !== -1) setStorageIdx(ssd);
              if (fin !== -1) setFinishIdx(fin);
            }
          })
          .catch(() => {});
      }
    }
  }, []);

  const totalPrice = BASE_PRICE + MEMORY_OPTIONS[memoryIdx].price + STORAGE_OPTIONS[storageIdx].price;
  const monthlyPrice = (totalPrice / 12).toFixed(2);

  const summaryText = `M4 (10-core CPU, 10-core GPU) · ${MEMORY_OPTIONS[memoryIdx].val} Memory · ${STORAGE_OPTIONS[storageIdx].val} SSD · ${FINISH_OPTIONS[finishIdx].name}`;
  const specTitle = `MacBook Air 13" (M4, 10-core CPU, 10-core GPU, ${MEMORY_OPTIONS[memoryIdx].val}, ${STORAGE_OPTIONS[storageIdx].val})`;

  const handleMemorySlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    playHapticClick(1200, 0.02);
    setMemoryIdx(parseInt(e.target.value, 10));
  }, []);

  const handleStorageSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    playHapticClick(1200, 0.02);
    setStorageIdx(parseInt(e.target.value, 10));
  }, []);

  return (
    <section id="configurator" className="py-20 md:py-28 px-6 bg-apple-panel border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.15em] text-apple-blue uppercase mb-2">
            Build Yours
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-3" style={{ letterSpacing: "-0.025em" }}>
            Configure your MacBook Air.
          </h2>
          <p className="text-apple-muted text-sm sm:text-base">
            Select memory, storage capacity, and finish. Real-time server-verified pricing and checkout.
          </p>
        </div>

        {/* Config card */}
        <div
          className="rounded-3xl bg-black border border-white/[0.06] p-6 sm:p-8 md:p-10 space-y-8"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          {/* Summary bar with Share button */}
          <div className="p-4 rounded-2xl bg-apple-subtle border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-apple-muted uppercase tracking-[0.1em] text-[10px] font-semibold block mb-0.5">
                Selected Specification
              </span>
              <span className="text-white font-medium text-sm">{summaryText}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  playHapticClick(1500, 0.03);
                  setIsShareOpen(true);
                }}
                className="px-3 py-1 rounded-full border border-white/10 hover:border-white/25 text-neutral-300 hover:text-white transition-colors text-xs flex items-center gap-1.5"
              >
                <span>↗</span>
                <span>Share Build</span>
              </button>
              <span className="inline-block px-3 py-1 rounded-full bg-apple-blue/15 text-apple-blue text-xs font-medium border border-apple-blue/30 whitespace-nowrap">
                Available to ship
              </span>
            </div>
          </div>

          {/* Finish selector */}
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-white">Finish</h3>
            <div className="flex items-center gap-4">
              {FINISH_OPTIONS.map((finish, i) => (
                <button
                  key={finish.name}
                  aria-label={finish.name}
                  className="p-1 rounded-full transition"
                  onClick={() => {
                    playHapticClick(1300, 0.02);
                    setFinishIdx(i);
                  }}
                >
                  <span
                    className={`w-7 h-7 rounded-full block border transition-all ${
                      finishIdx === i
                        ? "ring-2 ring-apple-blue ring-offset-2 ring-offset-black border-white/20"
                        : "ring-0 border-white/15"
                    }`}
                    style={{ backgroundColor: finish.color }}
                  />
                </button>
              ))}
              <span className="text-sm text-apple-muted ml-2">{FINISH_OPTIONS[finishIdx].name}</span>
            </div>
          </div>

          <div className="border-t border-white/[0.06]" />

          {/* Memory */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">Unified Memory</h3>
                <p className="text-xs text-apple-muted">120 GB/s bandwidth across all unified tiers</p>
              </div>
              <span className="text-xl font-bold text-white">{MEMORY_OPTIONS[memoryIdx].val}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {MEMORY_OPTIONS.map((opt, i) => (
                <button
                  key={opt.val}
                  className={`py-3 px-4 rounded-xl border text-center text-xs font-medium transition ${
                    memoryIdx === i
                      ? "border-apple-blue bg-apple-blue/10 text-white"
                      : "border-white/[0.06] bg-apple-panel text-apple-muted hover:text-white"
                  }`}
                  onClick={() => {
                    playHapticClick(1300, 0.02);
                    setMemoryIdx(i);
                  }}
                >
                  <span className="block text-sm font-semibold">{opt.val}</span>
                  <span className="text-[11px] text-apple-muted">{opt.label}</span>
                </button>
              ))}
            </div>
            <input
              type="range"
              className="apple-slider mt-2"
              min="0"
              max="2"
              step="1"
              value={memoryIdx}
              onChange={handleMemorySlider}
              aria-label="Unified Memory"
            />
            <p className="text-xs text-apple-muted leading-relaxed">{MEMORY_OPTIONS[memoryIdx].desc}</p>
          </div>

          <div className="border-t border-white/[0.06]" />

          {/* Storage */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-white">Storage (SSD)</h3>
                <p className="text-xs text-apple-muted">High-throughput NVMe flash storage</p>
              </div>
              <span className="text-xl font-bold text-white">{STORAGE_OPTIONS[storageIdx].val}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STORAGE_OPTIONS.map((opt, i) => (
                <button
                  key={opt.val}
                  className={`py-3 px-3 rounded-xl border text-center text-xs font-medium transition ${
                    storageIdx === i
                      ? "border-apple-blue bg-apple-blue/10 text-white"
                      : "border-white/[0.06] bg-apple-panel text-apple-muted hover:text-white"
                  }`}
                  onClick={() => {
                    playHapticClick(1300, 0.02);
                    setStorageIdx(i);
                  }}
                >
                  <span className="block text-sm font-semibold">{opt.val}</span>
                  <span className="text-[11px] text-apple-muted">{opt.label}</span>
                </button>
              ))}
            </div>
            <input
              type="range"
              className="apple-slider mt-2"
              min="0"
              max="3"
              step="1"
              value={storageIdx}
              onChange={handleStorageSlider}
              aria-label="Storage"
            />
            <p className="text-xs text-apple-muted leading-relaxed">{STORAGE_OPTIONS[storageIdx].desc}</p>
          </div>

          {/* Checkout Bar with Apple Pay integration */}
          <div className="rounded-2xl bg-apple-subtle border border-apple-blue/25 p-6 sm:p-7 ring-1 ring-apple-blue/15">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider px-2 py-0.5 rounded-full bg-apple-blue">
                    Your Build
                  </span>
                  <span className="text-xs text-apple-muted">{FINISH_OPTIONS[finishIdx].name}</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-white leading-tight">
                  {specTitle}
                </div>
              </div>
              <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-5">
                <div className="text-right">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                    ${totalPrice.toLocaleString()}.00
                  </div>
                  <div className="text-xs text-apple-blue font-semibold tabular-nums">
                    or ${monthlyPrice}/mo. for 12 mo.*
                  </div>
                </div>
                <button
                  onClick={() => {
                    playHapticClick(1600, 0.04);
                    setIsApplePayOpen(true);
                  }}
                  className="px-6 py-3 rounded-full bg-apple-blue hover:bg-apple-blue-hover text-white text-xs font-semibold tracking-wide transition shadow-lg shadow-apple-blue/20 shrink-0 cursor-pointer"
                >
                  Buy with Apple Pay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ApplePayModal
        isOpen={isApplePayOpen}
        onClose={() => setIsApplePayOpen(false)}
        specSummary={summaryText}
        totalPrice={totalPrice}
        memory={MEMORY_OPTIONS[memoryIdx].val}
        storage={STORAGE_OPTIONS[storageIdx].val}
        finish={FINISH_OPTIONS[finishIdx].name}
      />

      <ShareBuildModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        memory={MEMORY_OPTIONS[memoryIdx].val}
        storage={STORAGE_OPTIONS[storageIdx].val}
        finish={FINISH_OPTIONS[finishIdx].name}
        price={totalPrice}
      />
    </section>
  );
}
