"use client";

import { useEffect, useRef, useState } from "react";
import { playHapticClick, playChime } from "@/lib/sound";

// Centralized URL for Apple Store redirect
const APPLE_STORE_URL = "https://www.apple.com/in/mac";

// Track button click analytics
const trackBuyClick = () => {
  // In a real app, this would send to an analytics service
  console.log("Buy button clicked, redirecting to:", APPLE_STORE_URL);
};

const TOTAL_FRAMES = 192;
const SCROLL_HEIGHT = "420vh";

interface StorySlide {
  startProgress: number;
  endProgress: number;
  eyebrow: string;
  headline: string;
  subtext: string;
  alignment: "center" | "left" | "right";
}

const STORY_SLIDES: StorySlide[] = [
  {
    startProgress: 0,
    endProgress: 0.18,
    eyebrow: "MACBOOK AIR · M4",
    headline: "Impossibly thin.",
    subtext: "More capability. Less compromise.",
    alignment: "left",
  },
  {
    startProgress: 0.18,
    endProgress: 0.42,
    eyebrow: "PRECISION ARCHITECTURE",
    headline: "Every millimetre\nhas a purpose.",
    subtext: "Unibody enclosure carved from solid aluminum.",
    alignment: "left",
  },
  {
    startProgress: 0.42,
    endProgress: 0.68,
    eyebrow: "APPLE SILICON",
    headline: "Raw M4 power.\nZero noise.",
    subtext: "10-core CPU. Up to 10-core GPU. Completely fanless.",
    alignment: "left",
  },
  {
    startProgress: 0.68,
    endProgress: 0.86,
    eyebrow: "LIQUID RETINA",
    headline: "Brilliance at\nevery angle.",
    subtext: "Over 1 billion colours. 500 nits brightness.",
    alignment: "left",
  },
  {
    startProgress: 0.86,
    endProgress: 1.0,
    eyebrow: "THE NEW MACBOOK AIR",
    headline: "Power in its\npurest form.",
    subtext: "Built to go wherever your ideas take you. From $1,099.",
    alignment: "left",
  },
];

export default function EngineeringReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const loadedCountRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const lastFrameRef = useRef(-1);
  const rafRef = useRef(0);
  const chimeTriggeredRef = useRef(false);

  // Preload all frames
  useEffect(() => {
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    imagesRef.current = images;

    const loadImage = (index: number) => {
      const img = new Image();
      img.onload = () => {
        images[index] = img;
        loadedCountRef.current++;
        if (loadedCountRef.current >= Math.min(20, TOTAL_FRAMES)) {
          setIsLoaded(true);
        }
      };
      img.src = `/images/macbook/sequence/frame_${String(index + 1).padStart(4, "0")}.jpg`;
    };

    const priorities = [0, 48, 96, 144, TOTAL_FRAMES - 1];
    priorities.forEach(loadImage);

    requestAnimationFrame(() => {
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!priorities.includes(i)) {
          loadImage(i);
        }
      }
    });

    return () => {
      imagesRef.current = [];
    };
  }, []);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollableDistance = containerHeight - viewportHeight;

      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      setProgress(rawProgress);

      if (rawProgress > 0.88 && !chimeTriggeredRef.current) {
        chimeTriggeredRef.current = true;
        playChime();
      } else if (rawProgress < 0.7) {
        chimeTriggeredRef.current = false;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Render canvas frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frameIndex = Math.min(
      Math.floor(progress * (TOTAL_FRAMES - 1)),
      TOTAL_FRAMES - 1
    );

    if (frameIndex === lastFrameRef.current) return;
    lastFrameRef.current = frameIndex;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      let img = imagesRef.current[frameIndex];

      if (!img) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const before = frameIndex - offset;
          const after = frameIndex + offset;
          if (before >= 0 && imagesRef.current[before]) {
            img = imagesRef.current[before];
            break;
          }
          if (after < TOTAL_FRAMES && imagesRef.current[after]) {
            img = imagesRef.current[after];
            break;
          }
        }
      }

      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);

      const imgAspect = img.width / img.height;
      const canvasAspect = w / h;
      let dw: number, dh: number, dx: number, dy: number;

      if (imgAspect > canvasAspect) {
        dw = w;
        dh = w / imgAspect;
        dx = 0;
        dy = (h - dh) / 2;
      } else {
        dh = h;
        dw = h * imgAspect;
        dx = (w - dw) / 2;
        dy = 0;
      }

      ctx.drawImage(img, dx, dy, dw, dh);
    });
  }, [progress]);

  const getSlideOpacity = (slide: StorySlide): number => {
    const fadeIn = 0.04;
    const fadeOut = 0.04;
    const start = slide.startProgress;
    const end = slide.endProgress;

    if (progress < start || progress > end) return 0;
    if (start === 0 && progress < start + fadeIn) return 1;
    if (end === 1.0 && progress >= end - fadeOut) return 1;
    if (progress < start + fadeIn) return (progress - start) / fadeIn;
    if (progress > end - fadeOut) return (end - progress) / fadeOut;
    return 1;
  };

  return (
    <section id="engineering" ref={containerRef} style={{ height: SCROLL_HEIGHT }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Loading */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black">
            <span className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin mb-4" />
            <span className="text-xs text-neutral-400 tracking-[0.2em] uppercase font-medium">
              Loading
            </span>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full sequence-canvas"
          style={{ opacity: isLoaded ? 1 : 0.2, transition: "opacity 0.6s ease" }}
        />

        {/* Soft edge blend to pure black */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 50%, transparent 40%, rgba(0,0,0,0.5) 70%, #000000 100%)",
          }}
        />

        {/* Authentic Apple Keynote Minimalist Typography */}
        {STORY_SLIDES.map((slide, i) => {
          const opacity = getSlideOpacity(slide);
          if (opacity <= 0) return null;

          return (
            <div
              key={i}
              className="absolute top-1/2 left-6 sm:left-12 md:left-20 lg:left-28 max-w-xl z-20 pointer-events-none transition-all duration-200"
              style={{
                opacity,
                transform: `translateY(calc(-50% + ${(1 - opacity) * 28}px))`,
                filter: `blur(${(1 - opacity) * 4}px)`,
              }}
            >
              <div className="space-y-4">
                {/* Condensed Poster Eyebrow */}
                <p
                  className="text-sm sm:text-base tracking-[0.18em] text-[#2997FF] uppercase"
                  style={{ fontFamily: "var(--font-poster)" }}
                >
                  {slide.eyebrow}
                </p>

                {/* Tall Condensed Editorial Poster Headline */}
                <h2
                  className="text-6xl sm:text-7xl md:text-8xl lg:text-[96px] uppercase text-[#f5f5f7] tracking-[0.01em] leading-[0.88] whitespace-pre-line"
                  style={{
                    fontFamily: "var(--font-poster)",
                    textShadow:
                      "0 6px 0 rgba(0, 113, 227, 0.32), 0 18px 40px rgba(0, 0, 0, 0.9)",
                  }}
                >
                  {slide.headline}
                </h2>

                {/* Editorial Divider */}
                <div className="w-28 h-[2px] bg-gradient-to-r from-[#2997FF] via-white/40 to-transparent" />

                {/* Subtext */}
                <p className="text-base sm:text-lg md:text-xl text-[#A1A1A6] font-normal tracking-[-0.01em] leading-snug max-w-md">
                  {slide.subtext}
                </p>

                {/* Reassembly Finale CTAs */}
                {slide.startProgress >= 0.86 && (
                  <div className="pt-6 flex items-center gap-4 pointer-events-auto">
                    <a
                      href={APPLE_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        playHapticClick(1400, 0.03);
                        trackBuyClick();
                      }}
                      className="bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-150 shadow-lg shadow-[#0071E3]/25"
                      aria-label="Open Apple Store in new tab"
                    >
                      Buy
                    </a>
                    <a
                      href="#specs"
                      onClick={() => playHapticClick(1000, 0.02)}
                      className="text-[#2997FF] hover:text-white text-sm font-medium flex items-center gap-1 transition-colors"
                    >
                      <span>Learn more</span>
                      <span>›</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Minimal Progress Line at Bottom */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
          <div className="w-24 sm:w-32 h-[1.5px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-75"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
