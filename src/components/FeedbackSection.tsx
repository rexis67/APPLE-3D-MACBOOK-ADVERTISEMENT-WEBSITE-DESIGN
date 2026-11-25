"use client";

import { useState, useEffect } from "react";
import { playHapticClick } from "@/lib/sound";

type FeedbackCategory = "Product Review" | "Feedback" | "General Query";

interface FeedbackItem {
  id: string;
  name: string;
  rating: number;
  category: FeedbackCategory;
  finish?: string;
  title: string;
  message: string;
  helpfulCount: number;
  createdAt: string;
}

const CATEGORIES: FeedbackCategory[] = [
  "Product Review",
  "Feedback",
  "General Query",
];

const FINISHES = ["Sky Blue", "Silver", "Starlight", "Midnight"];

function StarRow({
  rating,
  size = "sm",
  interactive = false,
  hoverRating = 0,
  onSelect,
  onHover,
}: {
  rating: number;
  size?: "sm" | "lg";
  interactive?: boolean;
  hoverRating?: number;
  onSelect?: (r: number) => void;
  onHover?: (r: number) => void;
}) {
  const activeValue = hoverRating || rating;
  const dim = size === "lg" ? "w-6 h-6" : "w-4 h-4";

  return (
    <div
      className="inline-flex items-center gap-1"
      onMouseLeave={() => interactive && onHover?.(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= activeValue;
        return interactive ? (
          <button
            key={star}
            type="button"
            onClick={() => {
              playHapticClick(1000 + star * 60, 0.02);
              onSelect?.(star);
            }}
            onMouseEnter={() => onHover?.(star)}
            aria-label={`Rate ${star} out of 5 stars`}
            className="transition-transform hover:scale-110 focus:outline-none"
          >
            <svg
              className={`${dim} ${filled ? "text-amber-400" : "text-white/20"}`}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.46l-5.87 3.08 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
            </svg>
          </button>
        ) : (
          <svg
            key={star}
            className={`${dim} ${filled ? "text-amber-400" : "text-white/15"}`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2.5l2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.46l-5.87 3.08 1.12-6.53L2.51 9.39l6.56-.95L12 2.5z" />
          </svg>
        );
      })}
    </div>
  );
}

export default function FeedbackSection() {
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [avgRating, setAvgRating] = useState(4.8);
  const [filter, setFilter] = useState<"All" | FeedbackCategory>("All");
  const [loadingList, setLoadingList] = useState(true);

  // Form state
  const [category, setCategory] = useState<FeedbackCategory>("Product Review");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [finish, setFinish] = useState("Sky Blue");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [helpfulIds, setHelpfulIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    fetch("/api/feedback", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.items)) {
          setItems(data.items);
        }
        if (data.stats?.avgRating) {
          setAvgRating(data.stats.avgRating);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingList(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!name.trim() || !message.trim()) {
      setErrorMsg("Please enter your name and your review, feedback, or query.");
      return;
    }

    playHapticClick(1150, 0.025);
    setSubmitting(true);

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim() || undefined,
          rating,
          category,
          finish: category === "Product Review" ? finish : undefined,
          title: title.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit feedback.");
      }

      const nextItems = [data.item as FeedbackItem, ...items];
      setItems(nextItems);
      const nextAvg = Number(
        (
          nextItems.reduce((sum, item) => sum + item.rating, 0) / nextItems.length
        ).toFixed(1)
      );
      setAvgRating(nextAvg);

      setName("");
      setEmail("");
      setTitle("");
      setMessage("");
      setRating(5);
      setSuccessMsg("Thank you! Your entry has been published.");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to submit right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleHelpful = async (id: string) => {
    if (helpfulIds[id]) return;
    playHapticClick(1250, 0.02);
    setHelpfulIds((prev) => ({ ...prev, [id]: true }));
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, helpfulCount: item.helpfulCount + 1 } : item
      )
    );

    try {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "helpful", id }),
      });
    } catch {
      // ignore network error on optimistic vote
    }
  };

  const filteredItems =
    filter === "All"
      ? items
      : items.filter((item) => item.category === filter);

  return (
    <section
      id="feedback"
      className="relative py-20 md:py-28 px-6 bg-black border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2997FF] mb-3">
              Community & Support
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-gradient-silver"
              style={{ letterSpacing: "-0.03em" }}
            >
              Reviews, Feedback &amp; Queries.
            </h2>
            <p className="text-sm sm:text-base text-[#86868b] mt-3 max-w-xl">
              Share your experience with the MacBook Air M4, suggest improvements,
              or ask any question—our team and community see it live.
            </p>
          </div>

          {/* Aggregate Rating Card */}
          <div className="flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-[#101114] border border-white/[0.08] shrink-0">
            <div className="text-3xl font-bold text-[#f5f5f7] tabular-nums">
              {avgRating.toFixed(1)}
            </div>
            <div>
              <StarRow rating={Math.round(avgRating)} />
              <div className="text-xs text-[#86868b] mt-1">
                Based on {items.length} {items.length === 1 ? "entry" : "entries"}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 rounded-3xl bg-[#101114] border border-white/[0.08] p-6 sm:p-7 space-y-5"
          >
            <div>
              <h3 className="text-lg font-semibold text-[#f5f5f7]">
                Share Your Thoughts
              </h3>
              <p className="text-xs text-[#86868b] mt-1">
                Rate the product, tell us your feedback, or post any query.
              </p>
            </div>

            {/* Category Selector */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1a6] mb-2">
                Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        playHapticClick();
                        setCategory(cat);
                      }}
                      className={`text-xs font-medium py-2 px-2.5 rounded-xl border transition ${
                        active
                          ? "bg-[#0071e3] border-[#0071e3] text-white"
                          : "bg-white/[0.03] border-white/[0.08] text-[#a1a1a6] hover:text-white hover:border-white/[0.18]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Star Rating */}
            <div className="flex items-center justify-between py-1">
              <span className="text-xs font-medium text-[#a1a1a6]">
                Rating
              </span>
              <div className="flex items-center gap-2.5">
                <StarRow
                  rating={rating}
                  hoverRating={hoverRating}
                  size="lg"
                  interactive
                  onSelect={setRating}
                  onHover={setHoverRating}
                />
                <span className="text-xs text-[#86868b] w-8 text-right tabular-nums">
                  {hoverRating || rating}/5
                </span>
              </div>
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[#2997FF] px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder:text-[#86868b] focus:outline-none transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@icloud.com"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[#2997FF] px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder:text-[#86868b] focus:outline-none transition"
                />
              </div>
            </div>

            {/* Finish (for product reviews) */}
            {category === "Product Review" && (
              <div>
                <label className="block text-xs font-medium text-[#a1a1a6] mb-2">
                  Finish
                </label>
                <div className="flex flex-wrap gap-2">
                  {FINISHES.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        playHapticClick();
                        setFinish(f);
                      }}
                      className={`text-xs px-3 py-1.5 rounded-full border transition ${
                        finish === f
                          ? "bg-white text-black border-white font-medium"
                          : "bg-white/[0.03] border-white/[0.08] text-[#a1a1a6] hover:text-white"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                Headline
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  category === "General Query"
                    ? "Summary of your question"
                    : "Summarize your experience"
                }
                className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[#2997FF] px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder:text-[#86868b] focus:outline-none transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-medium text-[#a1a1a6] mb-1.5">
                {category === "General Query"
                  ? "Your Query *"
                  : category === "Feedback"
                    ? "Your Feedback *"
                    : "Your Review *"}
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  category === "General Query"
                    ? "Ask anything about MacBook Air M4, shipping, or specs..."
                    : "Tell others what you loved or what we can improve..."
                }
                className="w-full rounded-xl bg-white/[0.04] border border-white/[0.1] focus:border-[#2997FF] px-3.5 py-2.5 text-sm text-[#f5f5f7] placeholder:text-[#86868b] focus:outline-none transition resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2">
                {successMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 text-white text-sm font-medium py-3 rounded-full transition shadow-lg shadow-[#0071e3]/20"
            >
              {submitting ? "Submitting..." : `Submit ${category}`}
            </button>
          </form>

          {/* Right: Live Feed */}
          <div className="lg:col-span-7 space-y-5">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(["All", ...CATEGORIES] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      playHapticClick();
                      setFilter(tab);
                    }}
                    className={`text-xs font-medium px-3.5 py-1.5 rounded-full border transition ${
                      active
                        ? "bg-white text-black border-white"
                        : "bg-white/[0.03] border-white/[0.08] text-[#a1a1a6] hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {loadingList ? (
              <div className="space-y-4">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-36 rounded-3xl bg-[#101114] border border-white/[0.06] animate-pulse"
                  />
                ))}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-3xl bg-[#101114] border border-white/[0.08] p-10 text-center text-sm text-[#86868b]">
                No entries in this category yet. Be the first to share one!
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-3xl bg-[#101114] border border-white/[0.08] p-6 transition hover:border-white/[0.15]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5">
                        <StarRow rating={item.rating} />
                        <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#a1a1a6] border border-white/[0.08]">
                          {item.category}
                        </span>
                        {item.finish && (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#0071e3]/15 text-[#2997FF] border border-[#0071e3]/25">
                            {item.finish}
                          </span>
                        )}
                      </div>
                      <time className="text-[11px] text-[#86868b]">
                        {new Date(item.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                    </div>

                    <h4 className="text-base font-semibold text-[#f5f5f7] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#a1a1a6] leading-relaxed mb-4">
                      {item.message}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                      <span className="text-xs font-medium text-[#f5f5f7]">
                        {item.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleHelpful(item.id)}
                        disabled={Boolean(helpfulIds[item.id])}
                        className={`text-xs px-3 py-1 rounded-full border transition ${
                          helpfulIds[item.id]
                            ? "bg-[#0071e3]/15 border-[#0071e3]/30 text-[#2997FF]"
                            : "bg-white/[0.03] border-white/[0.08] text-[#86868b] hover:text-white"
                        }`}
                      >
                        Helpful ({item.helpfulCount})
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
