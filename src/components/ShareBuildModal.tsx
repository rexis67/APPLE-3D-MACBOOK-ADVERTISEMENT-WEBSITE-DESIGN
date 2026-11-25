"use client";

import { useState } from "react";
import { playHapticClick } from "@/lib/sound";

interface ShareBuildModalProps {
  isOpen: boolean;
  onClose: () => void;
  memory: string;
  storage: string;
  finish: string;
  price: number;
}

export default function ShareBuildModal({
  isOpen,
  onClose,
  memory,
  storage,
  finish,
  price,
}: ShareBuildModalProps) {
  const [copied, setCopied] = useState(false);
  const [shareLink, setShareLink] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/builds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memory, storage, finish }),
      });
      const data = await res.json();
      if (data.success) {
        const origin = window.location.origin;
        const link = `${origin}?code=${data.build.shareCode}`;
        setShareLink(link);
      }
    } catch {
      // fallback
      const origin = window.location.origin;
      setShareLink(`${origin}?mem=${encodeURIComponent(memory)}&ssd=${encodeURIComponent(storage)}`);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!shareLink && !isGenerating) {
    handleGenerateLink();
  }

  const handleCopy = () => {
    playHapticClick(1600, 0.04);
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />
      <div
        className="relative w-full max-w-md rounded-3xl bg-[#121316] border border-white/15 p-6 sm:p-8 text-white shadow-2xl z-10 animate-in fade-in zoom-in-95"
        style={{
          boxShadow:
            "0 30px 80px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.15)",
        }}
      >
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="text-lg font-bold text-white tracking-tight">
            Share Your Build
          </h3>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-1 text-sm"
          >
            ✕
          </button>
        </div>

        <div className="py-5 space-y-4 text-xs">
          <p className="text-neutral-300 leading-relaxed">
            Your customized MacBook Air with M4 ({memory}, {storage}, {finish} · ${price.toLocaleString()}) has been saved to the database. Share this custom link with anyone to load your exact configuration:
          </p>

          <div className="flex items-center gap-2 p-2 rounded-xl bg-black/50 border border-white/10 font-mono text-[11px]">
            <input
              type="text"
              readOnly
              value={shareLink || "Generating share link..."}
              className="bg-transparent text-slate-300 w-full outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-lg bg-apple-blue hover:bg-apple-blue-hover text-white font-medium shrink-0 transition-colors"
            >
              {copied ? "Copied! ✓" : "Copy"}
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full border border-white/15 hover:border-white/30 text-xs text-neutral-300 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
