
import { useEffect, useState } from "react";

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;
    let finishTimer;

    const interval = setInterval(() => {
      value += 2;

      if (value >= 100) {
        value = 100;
        clearInterval(interval);

        finishTimer = setTimeout(() => {
          onComplete();
        }, 400);
      }

      setProgress(value);
    }, 30);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080808] text-white">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[150px]" />

      {/* Background Number */}
      <div className="pointer-events-none absolute select-none text-[250px] font-black text-white/[0.025] md:text-[400px]">
        G
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-lg px-8">

        {/* Logo */}
        <div className="mb-16 text-center">
          <p className="mb-4 text-[10px] font-bold tracking-[0.6em] text-red-500">
            WELCOME TO
          </p>

          <h1 className="text-3xl font-black tracking-tight md:text-5xl">
            GLADIATOR
            <span className="text-red-500"> FITNESS.</span>
          </h1>

          <p className="mt-4 text-[9px] font-semibold tracking-[0.45em] text-gray-500">
            STRENGTH · DISCIPLINE · POWER
          </p>
        </div>

        {/* Progress */}
        <div className="mb-4 flex items-end justify-between">
          <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400">
            PREPARING YOUR EXPERIENCE
          </span>

          <span className="text-2xl font-black tabular-nums text-red-500">
            {String(progress).padStart(2, "0")}
            <span className="text-sm">%</span>
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-[3px] w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-red-500 shadow-[0_0_15px_#ef4444] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Bottom Text */}
        <div className="mt-5 flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-[0.25em] text-gray-600">
            GLADIATOR FITNESS STUDIO
          </span>

          <span className="text-[9px] font-bold tracking-[0.25em] text-gray-600">
            {progress === 100 ? "READY" : "LOADING"}
          </span>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-red-600/20">
        <div className="h-full w-full origin-left animate-[heroReveal_1.8s_ease-out_forwards] bg-red-500" />
      </div>
    </div>
  );
}

export default Preloader;
