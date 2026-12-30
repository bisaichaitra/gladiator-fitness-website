
const plans = [
  {
    name: "MONTHLY",
    duration: "01 MONTH",
    price: "₹1,000",
    perMonth: "₹1,000 / month",
    number: "01",
    tag: "FLEXIBLE",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000",
  },
  {
    name: "QUARTERLY",
    duration: "03 MONTHS",
    price: "₹2,600",
    perMonth: "₹867 / month",
    number: "02",
    tag: "SAVE ₹400",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
  },
  {
    name: "HALF YEARLY",
    duration: "06 MONTHS",
    price: "₹5,000",
    perMonth: "₹833 / month",
    number: "03",
    tag: "MOST POPULAR",
    popular: true,
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1000",
  },
  {
    name: "YEARLY",
    duration: "12 MONTHS",
    price: "₹9,600",
    perMonth: "₹800 / month",
    number: "04",
    tag: "BEST VALUE",
    popular: false,
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000",
  },
];

const benefits = [
  ["✦", "STRENGTH TRAINING"],
  ["◈", "FITNESS FOCUSED"],
  ["◷", "FLEXIBLE DURATION"],
  ["↗", "LONG-TERM PROGRESS"],
];

function Membership() {
  return (
    <section
      id="membership"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#080808] px-5 py-9 text-white sm:px-8 md:px-12 lg:px-16"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background overlays */}
      <div className="absolute inset-0 -z-10 bg-black/90" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/65 to-black/95" />

      {/* Red ambient light */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[350px] w-[350px] rounded-full bg-red-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px]">

        {/* Heading */}
        <div className="mb-5 flex flex-col justify-between gap-3 border-b border-white/10 pb-4 md:mb-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-red-500" />
              <p className="text-[9px] font-bold tracking-[0.3em] text-red-500 sm:text-[10px]">
                MEMBERSHIP OPTIONS
              </p>
            </div>

            <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-black uppercase leading-[0.9] tracking-tight">
              INVEST IN <span className="text-red-500">YOURSELF.</span>
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-5 text-gray-400 md:text-right">
            Your journey. Your commitment. Your results.
            Choose the membership that matches your fitness goals.
          </p>
        </div>

        {/* Benefits strip */}
        <div className="mb-5 grid grid-cols-2 gap-y-2 border-y border-white/10 py-3 sm:grid-cols-4 sm:gap-y-0">
          {benefits.map(([icon, title], index) => (
            <div
              key={title}
              className={`flex items-center gap-2 px-2 py-1 ${
                index !== 0 ? "sm:border-l sm:border-white/10 sm:px-4" : ""
              }`}
            >
              <span className="text-base text-red-500">{icon}</span>
              <span className="text-[8px] font-bold tracking-wider text-gray-300 sm:text-[9px]">
                {title}
              </span>
            </div>
          ))}
        </div>

        {/* Membership cards */}
        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.number}
              className={`group relative isolate flex h-[350px] flex-col overflow-hidden border p-4 transition-all duration-500 sm:h-[360px] sm:p-5 xl:h-[370px] ${
                plan.popular
                  ? "border-red-500/80 shadow-[0_0_30px_rgba(220,38,38,0.12)]"
                  : "border-white/15 hover:-translate-y-1 hover:border-red-500/60"
              }`}
            >
              {/* Background image */}
              <img
                src={plan.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image overlays */}
              <div className="absolute inset-0 -z-10 bg-black/65 transition-all duration-500 group-hover:bg-black/55" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/95" />

              {/* Popular lighting */}
              {plan.popular && (
                <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-48 w-48 rounded-full bg-red-600/20 blur-[70px]" />
              )}

              {/* Top row */}
              <div className="flex items-center justify-between">
                <span className="text-4xl font-black tracking-tighter text-white/25 transition-colors group-hover:text-red-500/50">
                  {plan.number}
                </span>

                <span
                  className={`px-2 py-1.5 text-[8px] font-extrabold tracking-wider ${
                    plan.popular
                      ? "bg-red-600 text-white"
                      : "border border-white/25 bg-black/30 text-gray-200"
                  }`}
                >
                  {plan.tag}
                </span>
              </div>

              {/* Plan details */}
              <div className="mt-auto">
                <p className="text-[9px] font-bold tracking-[0.25em] text-red-400">
                  {plan.duration}
                </p>

                <h3 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">
                  {plan.name}
                </h3>
              </div>

              {/* Price */}
              <div className="my-4">
                <h4 className="text-3xl font-black tracking-tight sm:text-4xl">
                  {plan.price}
                </h4>

                <p className="mt-1 text-[10px] font-medium tracking-wide text-gray-300">
                  {plan.perMonth}
                </p>
              </div>

              {/* Divider */}
              <div className="mb-4 h-px w-full bg-white/25 transition-colors group-hover:bg-red-500/70" />

              {/* Plan information */}
              <div className="mb-4 flex items-center gap-2 text-[11px] text-gray-200">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-[10px] text-red-400">
                  ✓
                </span>
                Gym membership access
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className={`flex items-center justify-between px-3 py-3 text-[9px] font-extrabold tracking-[0.12em] transition-all duration-300 ${
                  plan.popular
                    ? "bg-red-600 text-white hover:bg-red-500"
                    : "border border-white/30 bg-black/40 text-white hover:border-red-500 hover:bg-red-600"
                }`}
              >
                BECOME A MEMBER

                <span className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

              {/* Bottom accent */}
              <div
                className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${
                  plan.popular
                    ? "w-full bg-red-500"
                    : "w-0 bg-red-500 group-hover:w-full"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-4 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center">
          <p className="text-[9px] text-gray-500 sm:text-[10px]">
            *Prices are proposed demo prices and should be confirmed by the gym.
          </p>

          <a
            href="#contact"
            className="text-[9px] font-bold tracking-[0.15em] text-white transition-colors hover:text-red-500 sm:text-[10px]"
          >
            HAVE QUESTIONS? CONTACT US ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Membership;
