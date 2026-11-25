"use client";

export default function DisplaySection() {
  return (
    <section
      id="display"
      className="py-20 md:py-28 px-6 bg-apple-void border-b border-white/[0.06] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.15em] text-apple-blue uppercase mb-2">
            Liquid Retina Display
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient-silver mb-4"
            style={{ letterSpacing: "-0.025em" }}
          >
            See the brilliance.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-apple-muted leading-relaxed max-w-2xl mx-auto">
            The 13.6-inch Liquid Retina display brings everything to life with over a billion colours, 500 nits of brightness and support for one billion colours.
          </p>
        </div>

        {/* Display visual */}
        <div className="relative rounded-3xl overflow-hidden bg-apple-panel border border-white/[0.06] p-8 md:p-12"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          {/* Simulated display glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-apple-blue/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative max-w-3xl mx-auto">
            {/* Display mockup frame */}
            <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-black aspect-[16/10]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-teal-500/20 to-purple-600/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl sm:text-7xl md:text-8xl font-bold text-white/90" style={{ letterSpacing: "-0.04em" }}>
                    13.6&quot;
                  </div>
                  <div className="text-sm text-white/50 mt-2 tracking-wide">
                    Liquid Retina Display
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Display specs grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-8 border-t border-white/[0.06]">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">500</div>
              <div className="text-[11px] text-apple-muted mt-1">nits brightness</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">P3</div>
              <div className="text-[11px] text-apple-muted mt-1">wide colour</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">1B+</div>
              <div className="text-[11px] text-apple-muted mt-1">colours</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">True Tone</div>
              <div className="text-[11px] text-apple-muted mt-1">adaptive colour</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
