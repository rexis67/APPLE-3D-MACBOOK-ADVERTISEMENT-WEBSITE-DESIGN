"use client";

import { useState, useEffect, useRef } from "react";
import { toggleSound, isSoundEnabled, playHapticClick } from "@/lib/sound";

// Centralized URL for Apple Store redirect
const APPLE_STORE_URL = "https://www.apple.com/in/mac";

// Track button click analytics
const trackBuyClick = () => {
  // In a real app, this would send to an analytics service
  console.log("Buy button clicked, redirecting to:", APPLE_STORE_URL);
};

const NAV_ITEMS = [
  { label: "Overview", href: "#hero" },
  { label: "Design", href: "#engineering" },
  { label: "M4", href: "#m4-chip" },
  { label: "Compare", href: "#compare" },
  { label: "Display", href: "#display" },
  { label: "Specs", href: "#specs" },
  { label: "Reviews", href: "#feedback" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundActive, setSoundActive] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean) as Element[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sections.forEach((section) => observerRef.current?.observe(section));
    return () => observerRef.current?.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    playHapticClick(1200, 0.02);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  const handleSoundToggle = () => {
    const active = toggleSound();
    setSoundActive(active);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-2xl border-b border-white/[0.08]"
            : "bg-transparent"
        }`}
        style={{
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          backdropFilter: scrolled ? "blur(20px)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Left Brand */}
          <div className="flex items-center gap-3">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="flex items-center gap-3 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/apple_logo.webp"
                alt="Apple"
                className="h-8 sm:h-9 w-auto object-contain select-none transition-opacity group-hover:opacity-80"
              />
              <span className="text-white/20 font-light select-none text-base">|</span>
              <span className="text-sm sm:text-base font-semibold tracking-tight text-white group-hover:text-white/90 transition-colors">
                MacBook Air
              </span>
            </a>
            <span className="text-[10px] sm:text-[11px] font-medium text-apple-muted px-2 py-0.5 rounded border border-white/10">
              13&quot; M4
            </span>
          </div>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-normal text-apple-muted">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`transition-colors duration-150 hover:text-white ${
                  activeSection === item.href.slice(1) ? "text-white font-medium" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Audio Toggle + Buy + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              className={`p-1.5 rounded-full border transition-all text-xs flex items-center justify-center ${
                soundActive
                  ? "bg-apple-blue/20 border-apple-blue text-apple-blue"
                  : "border-white/10 text-apple-muted hover:text-white"
              }`}
              title={soundActive ? "Mute interactive audio" : "Enable tactile Apple audio"}
              aria-label="Toggle Audio"
            >
              {soundActive ? (
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                </svg>
              )}
            </button>

            <a
              href={APPLE_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.preventDefault();
                playHapticClick();
                trackBuyClick();
              }}
              className="bg-apple-blue hover:bg-apple-blue-hover text-white text-xs font-medium px-3.5 py-1 rounded-full transition duration-150"
            >
              Buy
            </a>

            <button
              className="md:hidden flex flex-col gap-1 p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`w-4 h-[1.5px] bg-white transition-all duration-200 ${
                  mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-white transition-all duration-200 ${
                  mobileOpen ? "-rotate-45 -translate-y-[2px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute top-12 left-0 right-0 bg-apple-void/95 backdrop-blur-2xl border-b border-white/[0.08]">
            <nav className="flex flex-col px-6 py-4 gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`py-3 text-sm transition-colors ${
                    activeSection === item.href.slice(1)
                      ? "text-white font-medium"
                      : "text-apple-muted"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
