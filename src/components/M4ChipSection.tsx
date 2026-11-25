"use client";

export default function M4ChipSection() {
  return (
    <section id="m4-chip" className="py-20 md:py-28 px-6 bg-apple-void border-b border-white/[0.06] relative">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.15em] text-apple-blue uppercase mb-2">
            Apple Silicon
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient-silver mb-4"
            style={{ letterSpacing: "-0.025em" }}
          >
            Rocket fuel for your day.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-apple-muted leading-relaxed">
            The M4 chip introduces groundbreaking performance and energy
            efficiency built on industry-leading second-generation 3-nanometre
            architecture.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Main chip card */}
          <div className="md:col-span-5 rounded-3xl bg-apple-panel border border-white/[0.06] p-8 flex flex-col items-center justify-center text-center"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Apple M4 Chip"
              className="w-40 h-40 sm:w-48 sm:h-48 object-contain select-none mb-5"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGGokZuDUBRjlT0KOnx01K5aHk8-AD1dkIqOew2ge7ukNO_Q55NRITLlZ1ghayEGPEeIMKTYJOTnZ_rg9z_sJcaDM_ssZt_L2ITWkB5tPGxd3gUx4-3fpFWm5X2FFs4MZP9b82UKjJ6rgJtWGmnNMPQXbWBpBKGFY2szjAYhcLVTSxCj0JY-XeXYG7rKIu_nTd2zEVdTqv-XYQ9Eh6x4XdwI0J5OsW6LkqrWTvGAarkbWjU3zCozcE"
            />
            <span className="text-xs font-medium text-apple-muted tracking-wide">
              Second-Generation 3nm Architecture
            </span>
          </div>

          {/* Specs column */}
          <div className="md:col-span-7 space-y-5">
            {/* CPU */}
            <div className="rounded-3xl bg-apple-panel border border-white/[0.06] p-7 md:p-8"
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                10-core CPU
              </div>
              <p className="text-xs sm:text-sm text-apple-muted leading-relaxed">
                Featuring 4 performance cores and 6 efficiency cores. Handles
                complex compilations, multi-track audio projects, and day-to-day
                multitasking with breathtaking speed.
              </p>
            </div>

            {/* GPU */}
            <div className="rounded-3xl bg-apple-panel border border-white/[0.06] p-7 md:p-8"
              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
            >
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
                Up to 10-core GPU
              </div>
              <p className="text-xs sm:text-sm text-apple-muted leading-relaxed">
                Hardware-accelerated ray tracing and mesh shading bring
                photorealistic lighting, reflections, and gaming performance
                never before seen in MacBook Air.
              </p>
            </div>

            {/* NPU + Memory row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-apple-panel border border-white/[0.06] p-7"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
              >
                <div className="text-2xl font-bold text-white tracking-tight mb-1">
                  16-core NPU
                </div>
                <div className="text-xs text-apple-muted leading-relaxed">
                  Supercharged Neural Engine built from the silicon up for Apple
                  Intelligence.
                </div>
              </div>
              <div className="rounded-3xl bg-apple-panel border border-white/[0.06] p-7"
                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.04)" }}
              >
                <div className="text-2xl font-bold text-white tracking-tight mb-1">
                  120 GB/s
                </div>
                <div className="text-xs text-apple-muted leading-relaxed">
                  Unified memory bandwidth for instant data sharing across CPU,
                  GPU, and Neural Engine.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
