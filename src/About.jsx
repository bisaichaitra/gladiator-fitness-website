
function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0a0a0a] text-white"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

        {/* Section heading */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/45">
            About Gladiator
          </span>

          <span className="text-xs uppercase tracking-[0.2em] text-red-500">
            01 / Who We Are
          </span>
        </div>

        {/* Main content */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Text */}
          <div className="order-2 lg:order-1">
            <h2 className="max-w-[650px] text-[clamp(3.2rem,6.5vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.065em]">
              BUILT
              <br />
              THROUGH
              <br />
              <span className="text-red-600">EFFORT.</span>
            </h2>

            <div className="mt-8 max-w-[480px]">
              <p className="text-base leading-8 text-white/65 sm:text-lg">
                Strength is not built overnight. It comes from showing up,
                pushing your limits, and staying consistent.
              </p>

              <p className="mt-4 text-sm leading-7 text-white/40 sm:text-base">
                At Gladiator Fitness Studio, every workout is an opportunity
                to become stronger, more confident, and better than yesterday.
              </p>
            </div>

            {/* Rating */}
            <div className="mt-9 flex items-center gap-5 border-t border-white/10 pt-6">
              <div>
                <div className="text-3xl font-bold tracking-tight">4.4</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Google Rating
                </div>
              </div>

              <div className="h-10 w-px bg-white/15" />

              <div>
                <div className="text-sm tracking-[0.18em] text-red-500">
                  ★★★★★
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  452 Reviews
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2">
            <div className="relative h-[300px] overflow-hidden sm:h-[400px] lg:h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
                alt="Gym training area"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                  No shortcuts. No excuses.
                </span>
                <p className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                  OWN YOUR STRENGTH.
                </p>
              </div>
            </div>

            {/* Image border accent */}
            <div className="pointer-events-none absolute -bottom-2 -right-2 -z-0 h-20 w-20 border-b border-r border-red-600/70" />
          </div>
        </div>

        {/* Bottom information strip */}
        <div className="mt-14 grid grid-cols-3 border-y border-white/10 py-6 sm:mt-16">
          <div className="pr-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Focus
            </span>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide sm:text-sm">
              Strength
            </p>
          </div>

          <div className="border-l border-white/10 px-4 sm:px-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Mindset
            </span>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide sm:text-sm">
              Consistency
            </p>
          </div>

          <div className="border-l border-white/10 pl-4 sm:pl-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              Goal
            </span>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wide sm:text-sm">
              Progress
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
