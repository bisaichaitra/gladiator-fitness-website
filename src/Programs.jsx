
import { useState } from "react";

const programs = [
  {
    number: "01",
    title: "WEIGHT",
    subtitle: "TRAINING",
    description: "Build muscle. Develop strength.",
    image: "https://images.unsplash.com/photo-1534368270820-9de3d8053204?w=1400",
  },
  {
    number: "02",
    title: "CARDIO",
    subtitle: "TRAINING",
    description: "Improve stamina and endurance.",
    image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=1400",
  },
  {
    number: "03",
    title: "PERSONAL",
    subtitle: "TRAINING",
    description: "Focused training for your goals.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1400",
  },
  {
    number: "04",
    title: "FUNCTIONAL",
    subtitle: "TRAINING",
    description: "Move better. Build strength.",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1400",
  },
];

function Programs() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="programs"
      className="flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0a0a0a] px-5 py-16 sm:px-8 md:px-12 md:py-16 lg:px-16"
    >
      <div className="mx-auto w-full max-w-[1450px]">

        {/* COMPACT HEADING */}
        <div className="mb-6 md:mb-7">

          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-red-600" />
            <p className="text-[9px] font-bold tracking-[0.28em] text-red-500">
              OUR PROGRAMS
            </p>
          </div>

          <div className="flex items-end justify-between gap-5">

            <h2 className="min-w-0 text-[clamp(2.5rem,6.5vw,6rem)] font-black uppercase leading-[0.82] tracking-[-0.07em] text-white">
              TRAIN WITH
              <br />
              <span className="text-red-600">PURPOSE.</span>
            </h2>

            <p className="hidden max-w-[210px] shrink-0 border-l border-white/20 pl-4 pb-1 text-xs leading-5 text-neutral-400 sm:block">
              Different goals.
              <span className="text-white"> One stronger you.</span>
            </p>

          </div>
        </div>

        {/* PROGRAM PANELS */}
        <div className="grid grid-cols-2 gap-2 md:flex md:h-[min(58vh,540px)] md:gap-3">

          {programs.map((program, index) => {
            const isActive = active === index;

            return (
              <article
                key={program.number}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={`group relative min-h-[230px] overflow-hidden border border-white/10 bg-neutral-900 transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[280px] md:min-h-0 ${
                  isActive ? "md:flex-[2.3]" : "md:flex-1"
                }`}
              >

                {/* IMAGE */}
                <img
                  src={program.image}
                  alt={`${program.title} ${program.subtitle}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* IMAGE SHADE */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/15 transition-all duration-500 group-hover:from-black/90" />

                {/* NUMBER */}
                <span className="absolute left-4 top-4 text-[10px] font-bold tracking-[0.2em] text-white/75 md:left-5 md:top-5">
                  {program.number}
                </span>

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">

                  <h3 className="text-[clamp(1.35rem,2.3vw,2.5rem)] font-black uppercase leading-[0.88] tracking-[-0.055em] text-white">
                    {program.title}
                    <span className="text-red-600">.</span>
                    <br />
                    <span className="text-white/65">
                      {program.subtitle}
                    </span>
                  </h3>

                  <p className="mt-3 max-w-[230px] text-[11px] leading-5 text-neutral-300 sm:text-xs">
                    {program.description}
                  </p>

                  <a
                    href="#contact"
                    className="mt-3 inline-flex items-center gap-2 text-[9px] font-bold tracking-[0.18em] text-white transition-colors hover:text-red-500"
                  >
                    EXPLORE
                    <span className="text-red-500">↗</span>
                  </a>

                </div>

                {/* ACTIVE ACCENT */}
                <div
                  className={`absolute bottom-0 left-0 h-[3px] bg-red-600 transition-all duration-500 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Programs;
