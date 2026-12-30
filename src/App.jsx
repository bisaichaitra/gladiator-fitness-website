
import { useEffect, useState } from "react";

import WhatsAppButton from "./WhatsAppButton";
import Preloader from "./Preloader";
import WhyChooseUs from "./WhyChooseUs";
import Contact from "./Contact";
import ParallaxHero from "./ParallaxHero";
import CustomCursor from "./CustomCursor";
import Spotlight from "./Spotlight";
import Reveal from "./Reveal";
import Marquee from "./Marquee";
import Membership from "./Membership";
import About from "./About";
import Programs from "./Programs";

const navLinks = [
  { name: "HOME", id: "home" },
  { name: "ABOUT", id: "about" },
  { name: "PROGRAMS", id: "programs" },
  { name: "WHY US", id: "why-us" },
  { name: "MEMBERSHIP", id: "membership" },
  { name: "CONTACT", id: "contact" },
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // SCROLL TRACKING
  useEffect(() => {
    let animationFrame;

    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;

        setScrolled(scrollTop > 40);

        const documentHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const progress =
          documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        setScrollProgress(Math.min(Math.max(progress, 0), 100));

        let currentSection = "home";

        const sections = navLinks
          .map((link) => ({
            id: link.id,
            element: document.getElementById(link.id),
          }))
          .filter((item) => item.element)
          .sort(
            (a, b) =>
              a.element.getBoundingClientRect().top -
              b.element.getBoundingClientRect().top
          );

        const marker = 180;

        sections.forEach((item) => {
          const sectionTop =
            item.element.getBoundingClientRect().top + scrollTop;

          if (scrollTop >= sectionTop - marker) {
            currentSection = item.id;
          }
        });

        if (
          window.innerHeight + scrollTop >=
          document.documentElement.scrollHeight - 5
        ) {
          currentSection = "contact";
        }

        setActiveSection(currentSection);
        animationFrame = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  // MOBILE MENU
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    setActiveSection(sectionId);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-white">

      {/* SCROLL PROGRESS */}
      <div className="fixed left-0 top-0 z-[120] h-[3px] w-full bg-white/10">
        <div
          className="h-full bg-red-500 shadow-[0_0_12px_#ef4444] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* PRELOADER */}
      {loading && (
        <Preloader onComplete={() => setLoading(false)} />
      )}

      {/* BACKGROUND EFFECTS */}
      <Spotlight />
      <CustomCursor />

      {/* NAVIGATION */}
      <header>
        <nav
          aria-label="Main navigation"
          className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
            scrolled
              ? "border-b border-white/10 bg-[#080808]/95 py-3 shadow-xl shadow-black/30 backdrop-blur-xl"
              : "bg-transparent py-5"
          }`}
        >
          <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-12">

            {/* LOGO */}
            <a
              href="#home"
              onClick={() => handleNavClick("home")}
              className="group flex items-center gap-2"
              aria-label="Gladiator Fitness Studio home"
            >
              <div className="flex h-10 w-10 items-center justify-center border-2 border-red-500 text-xl font-black text-red-500 transition-all duration-300 group-hover:bg-red-500 group-hover:text-white">
                G
              </div>

              <div>
                <h1 className="text-lg font-black tracking-tight text-white md:text-xl">
                  GLADIATOR
                </h1>

                <p className="text-[8px] font-bold tracking-[0.35em] text-red-500">
                  FITNESS STUDIO
                </p>
              </div>
            </a>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-7 md:flex lg:gap-9">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={
                    activeSection === link.id ? "page" : undefined
                  }
                  className={`relative py-2 text-[10px] font-bold tracking-[0.18em] transition-colors duration-300 ${
                    activeSection === link.id
                      ? "text-red-500"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-red-500 transition-all duration-300 ${
                      activeSection === link.id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              ))}
            </div>

            {/* DESKTOP JOIN NOW */}
            <a
              href="#membership"
              onClick={() => handleNavClick("membership")}
              className="group hidden items-center gap-3 rounded-full border border-red-600 bg-red-600 px-7 py-3 text-[10px] font-black uppercase tracking-[0.16em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black md:inline-flex"
            >
              <span>JOIN NOW</span>

              <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((previous) => !previous)}
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] border border-white/20 transition-colors hover:border-red-500 md:hidden"
            >
              <span
                className={`h-[2px] w-5 bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-[4px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-[2px] w-5 bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>

          {/* MOBILE NAVIGATION */}
          <div
            id="mobile-navigation"
            aria-hidden={!menuOpen}
            className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#090909]/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
              menuOpen
                ? "visible max-h-[500px] opacity-100"
                : "invisible pointer-events-none max-h-0 border-transparent opacity-0"
            }`}
          >
            <div className="flex flex-col px-6 py-4">
              {navLinks.map((link, index) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={
                    activeSection === link.id ? "page" : undefined
                  }
                  className={`border-b border-white/10 py-4 text-xs font-bold tracking-[0.2em] transition-colors ${
                    activeSection === link.id
                      ? "text-red-500"
                      : "text-gray-300 hover:text-red-500"
                  }`}
                  style={{ transitionDelay: `${index * 40}ms` }}
                >
                  {link.name}
                </a>
              ))}

              {/* MOBILE JOIN NOW */}
              <a
                href="#membership"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleNavClick("membership")}
                className="group mt-5 flex items-center justify-center gap-3 rounded-full border border-red-600 bg-red-600 px-5 py-4 text-xs font-black tracking-[0.2em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                JOIN NOW

                <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* WEBSITE SECTIONS */}
      <main>
        <ParallaxHero />

        {/* PROGRAMS */}
        <div className="border-t border-white/[0.08]">
          <Reveal>
            <Programs />
          </Reveal>
        </div>

        {/* ABOUT */}
        <div className="border-t border-white/[0.08]">
          <Reveal delay={100}>
            <About />
          </Reveal>
        </div>

        {/* SMALL SPACE BETWEEN ABOUT AND WHY US */}
        <div
          aria-hidden="true"
          className="h-12 md:h-16 lg:h-20"
        />

        {/* WHY CHOOSE US */}
        <div className="border-t border-white/[0.08]">
          <Reveal delay={150}>
            <WhyChooseUs />
          </Reveal>
        </div>

        {/* MEMBERSHIP */}
        <div className="border-t border-white/[0.08]">
          <Reveal delay={150}>
            <Membership />
          </Reveal>
        </div>

        {/* CONTACT */}
        <div className="border-t border-white/[0.08]">
          <Contact />
        </div>

        {/* FINAL MARQUEE */}
        <Marquee />
      </main>

      {/* FLOATING WHATSAPP BUTTON */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
