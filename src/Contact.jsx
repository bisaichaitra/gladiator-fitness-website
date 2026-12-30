
function Contact() {
  const address =
    "Gladiator Fitness Studio, Hitech City Main Road, opposite Leaf Hospital, Sri Vivekananda Nagar, Madhapur, Hyderabad, Telangana 500114";

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(address);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] text-white"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-red-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 py-12 sm:px-8 md:px-12 md:py-14 lg:px-16">

        {/* Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-red-500" />
              <p className="text-[10px] font-bold tracking-[0.35em] text-red-500">
                GET IN TOUCH
              </p>
            </div>

            <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[0.95] tracking-tight">
              READY TO
              <br />
              <span className="text-red-500">LEVEL UP?</span>
            </h2>
          </div>

          <div className="max-w-xs border-l-2 border-red-500/60 pl-4">
            <p className="text-xs leading-6 text-gray-400 sm:text-sm">
              Every transformation starts with a decision.
              Take the first step and discover your next level.
            </p>

            <a
              href="#membership"
              className="mt-3 inline-flex items-center gap-3 text-[10px] font-extrabold tracking-[0.15em] text-white transition-colors hover:text-red-500"
            >
              EXPLORE MEMBERSHIPS
              <span className="text-base">↗</span>
            </a>
          </div>
        </div>

        {/* Main contact layout */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">

          {/* Gym image */}
          <div className="group relative h-[320px] overflow-hidden border border-white/10 sm:h-[380px] lg:h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1600"
              alt="Gym training environment"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

            <div className="absolute left-5 top-5 flex items-center gap-2 border border-white/20 bg-black/40 px-3 py-2 backdrop-blur-md sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              <span className="text-[9px] font-bold tracking-[0.2em]">
                GLADIATOR FITNESS STUDIO
              </span>
            </div>

            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="mb-3 text-[10px] font-bold tracking-[0.3em] text-red-500">
                YOUR JOURNEY STARTS HERE
              </p>

              <h3 className="text-3xl font-black leading-[1.05] sm:text-5xl">
                TRAIN HARD.
                <br />
                <span className="text-red-500">STAY STRONG.</span>
              </h3>

              <div className="mt-5 h-[2px] w-14 bg-red-500 transition-all duration-500 group-hover:w-28" />
            </div>
          </div>

          {/* Information panels */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">

            {/* Location */}
            <div className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#121212] p-5 transition-all duration-500 hover:border-red-500/60 sm:p-6">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-red-600/10 blur-[60px]" />

              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center bg-red-600/15 text-red-500">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                  </div>

                  <span className="text-4xl font-black text-white/5">01</span>
                </div>

                <p className="mb-2 text-[9px] font-bold tracking-[0.25em] text-red-500">
                  FIND OUR STUDIO
                </p>

                <h3 className="mb-3 text-xl font-black sm:text-2xl">
                  OUR LOCATION.
                </h3>

                <p className="text-xs leading-6 text-gray-400">
                  Hitech City Main Road,
                  <br />
                  Opposite Leaf Hospital,
                  <br />
                  Sri Vivekananda Nagar, Madhapur,
                  <br />
                  Hyderabad, Telangana 500114.
                </p>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="relative mt-4 inline-flex items-center gap-3 self-start border-b border-red-500 pb-1.5 text-[10px] font-extrabold tracking-[0.15em] transition-colors hover:text-red-500"
              >
                GET DIRECTIONS
                <span className="text-red-500">↗</span>
              </a>
            </div>

            {/* Membership */}
            <div className="group relative flex flex-col justify-between overflow-hidden border border-white/10 bg-[#121212] p-5 transition-all duration-500 hover:border-red-500/60 sm:p-6">
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-red-600/10 blur-[60px]" />

              <div className="relative">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center bg-red-600/15 text-red-500">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                    >
                      <path d="M6 4h12v16H6z" />
                      <path d="M9 8h6M9 12h6M9 16h3" />
                    </svg>
                  </div>

                  <span className="text-4xl font-black text-white/5">02</span>
                </div>

                <p className="mb-2 text-[9px] font-bold tracking-[0.25em] text-red-500">
                  START YOUR JOURNEY
                </p>

                <h3 className="mb-3 text-xl font-black sm:text-2xl">
                  READY TO JOIN?
                </h3>

                <p className="max-w-sm text-xs leading-6 text-gray-400">
                  Explore the available membership options and choose a
                  duration that suits your fitness goals.
                </p>
              </div>

              <a
                href="#membership"
                className="group/button relative mt-4 inline-flex items-center justify-between gap-3 self-start bg-gradient-to-r from-red-700 to-red-500 px-4 py-3 text-[9px] font-extrabold tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-red-600/20"
              >
                VIEW MEMBERSHIP PLANS
                <span className="text-base transition-transform duration-300 group-hover/button:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Map section */}
        <div className="mt-12 border-t border-white/10 pt-8 sm:mt-14">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="h-[2px] w-7 bg-red-500" />
                <p className="text-[10px] font-bold tracking-[0.3em] text-red-500">
                  FIND YOUR WAY
                </p>
              </div>

              <h3 className="text-3xl font-black sm:text-4xl">
                COME FIND <span className="text-red-500">US.</span>
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Madhapur, Hyderabad, Telangana.
              </p>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 self-start border border-white/20 px-4 py-3 text-[10px] font-bold tracking-[0.12em] transition-all duration-300 hover:border-red-500 hover:bg-red-600 sm:self-auto"
            >
              OPEN GOOGLE MAPS
              <span className="text-base transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>

          <div className="relative h-[260px] overflow-hidden border border-white/10 sm:h-[320px] lg:h-[360px]">
            <iframe
              title="Gladiator Fitness Studio location"
              src="https://maps.google.com/maps?q=Gladiator%20Fitness%20Studio%2C%20Hitech%20City%20Main%20Road%2C%20Madhapur%2C%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "grayscale(100%) invert(90%) contrast(90%)",
              }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black">
        <div className="mx-auto flex max-w-[1450px] flex-col items-center justify-between gap-4 px-5 py-6 sm:px-8 md:flex-row md:px-12 lg:px-16">
          <a href="#home" className="text-xl font-black tracking-wider">
            GLADIATOR <span className="text-red-500">FITNESS.</span>
          </a>

          <p className="text-center text-[9px] tracking-[0.12em] text-gray-600">
            © {new Date().getFullYear()} GLADIATOR FITNESS STUDIO.
            ALL RIGHTS RESERVED.
          </p>

          <a
            href="#home"
            className="group flex items-center gap-2 text-[10px] font-bold tracking-widest text-gray-400 transition-colors hover:text-red-500"
          >
            BACK TO TOP
            <span className="transition-transform group-hover:-translate-y-1">
              ↑
            </span>
          </a>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
