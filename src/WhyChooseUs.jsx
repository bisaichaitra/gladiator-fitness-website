
import { ArrowUpRight, Dumbbell, ShieldCheck, CalendarDays, TrendingUp } from "lucide-react";

const features = [
  {
    number: "01",
    title: "EXPERT",
    highlight: "GUIDANCE",
    description:
      "Get the right direction and support to make every workout count.",
    tag: "TRAIN SMARTER",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "02",
    title: "TRAINING",
    highlight: "FACILITIES",
    description:
      "Train with quality equipment designed for strength and performance.",
    tag: "BUILT TO PERFORM",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "03",
    title: "FLEXIBLE",
    highlight: "PLANS",
    description:
      "Choose a membership that works with your routine and fitness goals.",
    tag: "YOUR ROUTINE",
    icon: CalendarDays,
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    number: "04",
    title: "CONSISTENT",
    highlight: "PROGRESS",
    description:
      "Build discipline, stay consistent and keep moving towards your goals.",
    tag: "KEEP MOVING",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1000&q=85",
  },
];

function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-[#090909] px-5 py-10 text-white sm:px-8 md:px-12 lg:px-16"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold tracking-[0.3em] text-red-500">
              THE GLADIATOR ADVANTAGE
            </p>

            <h2 className="text-3xl font-black leading-none tracking-tight sm:text-4xl md:text-5xl">
              WHY CHOOSE <span className="text-red-600">US?</span>
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-white/50 sm:text-sm md:text-right">
            More than a workout. A place to build strength, develop discipline
            and become better every day.
          </p>
        </div>

        {/* Four image boxes */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.number}
                className="group relative isolate h-[220px] overflow-hidden rounded-sm border border-white/10 bg-[#151515] sm:h-[230px] lg:h-[250px]"
              >
                {/* Background image */}
                <img
                  src={feature.image}
                  alt={feature.title + " " + feature.highlight}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/10 transition-opacity duration-500 group-hover:from-black/90" />

                {/* Background number */}
                <span className="absolute right-4 top-2 -z-0 text-7xl font-black tracking-tighter text-white/[0.09] sm:text-8xl">
                  {feature.number}
                </span>

                {/* Card content */}
                <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black/30 backdrop-blur-sm">
                      <Icon size={17} strokeWidth={1.6} />
                    </div>

                    <span className="border border-white/20 bg-black/30 px-2.5 py-1 text-[9px] font-semibold tracking-[0.18em] text-white/80 backdrop-blur-sm">
                      {feature.tag}
                    </span>
                  </div>

                  <div className="relative z-10 max-w-[90%]">
                    <h3 className="text-xl font-black leading-[0.95] tracking-tight sm:text-2xl">
                      {feature.title}
                      <br />
                      <span className="text-red-500">
                        {feature.highlight}
                      </span>
                    </h3>

                    <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-white/65 sm:text-xs">
                      {feature.description}
                    </p>
                  </div>

                  <div className="absolute bottom-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-all duration-300 group-hover:border-red-500 group-hover:bg-red-600">
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-red-600 transition-all duration-500 group-hover:w-full" />
              </article>
            );
          })}
        </div>

        {/* Bottom line */}
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-white/40 sm:text-xs">
            YOUR FITNESS. YOUR JOURNEY.
          </p>

          <a
            href="#membership"
            className="group flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-white transition-colors hover:text-red-500 sm:text-xs"
          >
            EXPLORE MEMBERSHIP
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
