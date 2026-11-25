"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { playHapticClick } from "@/lib/sound";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
  action?: {
    label: string;
    href: string;
  };
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm Apple Intelligence for MacBook Air M4. Ask me anything about M4 performance, memory & storage, finishes, pricing, or share your feedback.",
  suggestions: [
    "Compare M4 vs M2",
    "Which RAM should I pick?",
    "What finishes are available?",
    "Leave a product review",
  ],
};

function AppleIntelligenceLogo({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="aiOrbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2997FF" stopOpacity="0.35" />
          <stop offset="65%" stopColor="#a855f7" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#16161a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aiRing1" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2997FF" />
          <stop offset="45%" stopColor="#a855f7" />
          <stop offset="80%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="aiRing2" x1="54" y1="12" x2="12" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#65A9E8" />
          <stop offset="50%" stopColor="#0071e3" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>

      {/* Soft ambient glow submerged into dark surface */}
      <circle cx="32" cy="32" r="30" fill="url(#aiOrbGlow)" />

      {/* Outer iridescent ribbon */}
      <circle
        cx="32"
        cy="32"
        r="20"
        stroke="url(#aiRing1)"
        strokeWidth="3.2"
        strokeOpacity="0.92"
      />

      {/* Overlapping tilted inner wave */}
      <ellipse
        cx="32"
        cy="32"
        rx="19.5"
        ry="13"
        transform="rotate(-28 32 32)"
        stroke="url(#aiRing2)"
        strokeWidth="2.4"
        strokeOpacity="0.85"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="19.5"
        ry="13"
        transform="rotate(32 32 32)"
        stroke="url(#aiRing1)"
        strokeWidth="2"
        strokeOpacity="0.7"
      />

      {/* Subtle core highlight */}
      <circle cx="32" cy="32" r="6" fill="url(#aiRing2)" fillOpacity="0.28" />
    </svg>
  );
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}_${msgCounterRef.current}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    playHapticClick(1100, 0.02);

    const userMsg: Message = {
      id: nextId("usr"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const botMsg: Message = {
        id: nextId("bot"),
        role: "assistant",
        content: data.reply,
        suggestions: data.suggestions,
        action: data.action,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("err"),
          role: "assistant",
          content:
            "I had trouble connecting just now. Please try your question again, or scroll to the Reviews & Feedback section below.",
          action: { label: "Go to Feedback", href: "#feedback" },
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleActionClick = (href: string) => {
    playHapticClick(1200, 0.02);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  const handleReset = () => {
    playHapticClick(950, 0.02);
    setMessages([INITIAL_MESSAGE]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[75vh] rounded-3xl bg-[#16161a]/95 backdrop-blur-2xl border border-white/15 flex flex-col overflow-hidden"
            style={{
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.95), inset 0 1px 0 rgba(255,255,255,0.12)",
            }}
            data-lenis-prevent
            role="dialog"
            aria-label="Apple Specialist AI Chatbot"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between bg-black/30">
              <div className="flex items-center gap-2.5">
                <AppleIntelligenceLogo className="w-8 h-8 shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-white leading-tight tracking-tight">
                    Apple Intelligence
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-apple-blue animate-pulse" />
                    <span className="text-[11px] text-apple-muted">
                      MacBook Air M4 • Online
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  className="text-[11px] text-[#86868b] hover:text-white px-2.5 py-1 rounded-full hover:bg-white/[0.06] transition"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playHapticClick();
                    setIsOpen(false);
                  }}
                  aria-label="Close chat"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#86868b] hover:text-white hover:bg-white/[0.08] transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4 scroll-smooth"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const isLatestBot = !isUser && idx === messages.length - 1;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                        isUser
                          ? "bg-[#0071e3] text-white rounded-br-sm"
                          : "bg-white/[0.06] border border-white/[0.08] text-[#f5f5f7] rounded-bl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>

                    {msg.action && (
                      <button
                        type="button"
                        onClick={() => handleActionClick(msg.action!.href)}
                        className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#2997FF] hover:text-white bg-[#2997FF]/10 hover:bg-[#0071e3] border border-[#2997FF]/25 px-3 py-1.5 rounded-full transition"
                      >
                        {msg.action.label}
                        <span aria-hidden="true">→</span>
                      </button>
                    )}

                    {isLatestBot && msg.suggestions && msg.suggestions.length > 0 && !loading && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => sendMessage(suggestion)}
                            className="text-[11px] text-[#a1a1a6] hover:text-white bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] px-2.5 py-1 rounded-full transition"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-start">
                  <div className="bg-white/[0.06] border border-white/[0.08] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#86868b] animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#86868b] animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#86868b] animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-white/[0.08] bg-black/40"
            >
              <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.1] focus-within:border-[#2997FF]/60 rounded-full px-3.5 py-1.5 transition">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Apple Intelligence..."
                  className="flex-1 bg-transparent text-[13px] text-[#f5f5f7] placeholder:text-[#86868b] focus:outline-none py-1"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="w-7 h-7 rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-40 disabled:hover:bg-[#0071e3] text-white flex items-center justify-center transition shrink-0"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => {
          playHapticClick(1100, 0.02);
          setIsOpen((prev) => !prev);
        }}
        aria-label={isOpen ? "Close Apple Intelligence" : "Ask Apple Intelligence"}
        className="group relative flex items-center gap-2 pl-2.5 pr-4 py-1.5 rounded-full bg-[#16161a]/90 backdrop-blur-2xl border border-white/15 hover:border-apple-blue/50 text-[#f5f5f7] transition-all duration-200 hover:scale-[1.02]"
        style={{
          boxShadow:
            "0 12px 36px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12)",
        }}
      >
        {isOpen ? (
          <span className="w-7 h-7 rounded-full bg-white/[0.08] flex items-center justify-center text-[#f5f5f7] transition-colors">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </span>
        ) : (
          <AppleIntelligenceLogo className="w-7 h-7 shrink-0" />
        )}
        <span className="text-[13px] font-medium tracking-tight text-[#f5f5f7]">
          {isOpen ? "Close" : "Ask Apple Intelligence"}
        </span>
      </button>
    </div>
  );
}
