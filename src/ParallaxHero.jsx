
import { useState } from "react";

function ParallaxHero() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    setPosition({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#080808] px-5 pb-32 pt-32 sm:px-8 md:px-16 md:pb-28 md:pt-28"
    >
      {/* Background Athlete Image */}
      <div
        className="absolute inset-0 scale-[1.12] bg-cover bg-[62%_center] transition-transform duration-500 sm:bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920')",
          transform: `scale(1.12) translate(${-position.x}px, ${-position.y}px)`,
        }}
      />

      {/* Dark Overlays */}
      <div className="absolute inset-0 bg-black/40 md:bg-black/20" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/40" />

      {/* Red Ambient Glow */}
      <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-red-600/10 blur-[120px]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <div className="max-w-3xl">

          {/* Brand Label */}
          <p className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-red-500 sm:mb-8 sm:text-xs sm:tracking-[0.35em]">
            <span className="h-[2px] w-8 bg-red-500 sm:w-10" />
            GLADIATOR FITNESS STUDIO
          </p>

          {/* Heading */}
          <h1 className="text-[clamp(3.5rem,12vw,7rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-white md:text-8xl lg:text-[108px]">
            STRONGER
            <br />
            <span className="text-red-600">EVERY</span>
            <br />
            DAY<span className="text-red-600">.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-md text-sm leading-7 text-gray-300 sm:mt-8 sm:text-base md:text-lg">
            Don't wait for change. Work for it.
            Build strength, improve your fitness and
            push beyond what you thought possible.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col items-start gap-5 sm:mt-11 sm:flex-row sm:items-center sm:gap-9">

            {/* Primary Button */}
            <a
              href="#membership"
              className="group inline-flex w-full items-center justify-between gap-5 rounded-full border border-red-400/40 bg-gradient-to-r from-red-700 via-red-600 to-red-500 py-2 pl-6 pr-2 text-[10px] font-extrabold tracking-[0.12em] text-white shadow-[0_8px_35px_rgba(220,38,38,0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_45px_rgba(220,38,38,0.45)] sm:w-auto sm:pl-7 sm:text-xs sm:tracking-[0.16em]"
            >
              <span>START YOUR JOURNEY</span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xl text-red-600 transition-all duration-500 group-hover:rotate-45 group-hover:bg-black group-hover:text-white sm:h-11 sm:w-11">
                ↗
              </span>
            </a>

            {/* Secondary Button */}
            <a
              href="#programs"
              className="group inline-flex items-center gap-3 py-3 text-[10px] font-bold tracking-[0.18em] text-white/80 transition-colors duration-300 hover:text-red-500 sm:text-xs sm:tracking-[0.2em]"
            >
              <span className="relative">
                DISCOVER TRAINING

                <span className="absolute -bottom-2 left-0 h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
              </span>

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Information */}
      <div className="absolute bottom-6 left-5 right-5 z-10 flex items-center justify-between border-t border-white/20 pt-4 sm:left-8 sm:right-8 md:bottom-9 md:left-16 md:right-16 md:pt-5">

        <p className="text-[8px] font-bold tracking-[0.15em] text-white/50 sm:text-[9px] sm:tracking-[0.3em]">
          DISCIPLINE IS EVERYTHING.
        </p>

        <a
          href="#programs"
          className="text-[8px] font-bold tracking-[0.12em] text-white/70 transition hover:text-red-500 sm:text-[10px] sm:tracking-[0.25em]"
        >
          SCROLL TO EXPLORE ↓
        </a>
      </div>
    </section>
  );
}

export default ParallaxHero;
