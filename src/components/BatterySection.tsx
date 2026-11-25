"use client";

export default function BatterySection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-apple-panel border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-semibold tracking-[0.15em] text-apple-muted uppercase mb-4">
          Battery &amp; Portability
        </p>

        {/* Large typography hero stat */}
        <h2
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gradient-silver mb-6"
          style={{ letterSpacing: "-0.035em" }}
        >
          Up to 18 hours.
        </h2>
        <p className="text-lg sm:text-xl text-apple-muted max-w-xl mx-auto leading-relaxed mb-16">
          The longest battery life ever in a MacBook Air. Power through your
          entire day — and then some.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 max-w-3xl mx-auto">
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
              1.24 kg
            </div>
            <div className="text-xs text-apple-muted mt-2">Featherweight</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
              1.13 cm
            </div>
            <div className="text-xs text-apple-muted mt-2">Thin profile</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              MagSafe
            </div>
            <div className="text-xs text-apple-muted mt-2">Fast charging</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              2× USB-C
            </div>
            <div className="text-xs text-apple-muted mt-2">Thunderbolt / USB 4</div>
          </div>
        </div>
      </div>
    </section>
  );
}
