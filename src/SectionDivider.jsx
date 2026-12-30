
function SectionDivider({ number, label, children }) {
  return (
    <div className="relative mx-3 my-8 border border-white/15 bg-[#0d0d0d] shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:mx-5 sm:my-12 lg:mx-8">
      
      {/* Red corner accents */}
      <span className="absolute left-0 top-0 z-20 h-10 w-[3px] bg-red-500 shadow-[0_0_15px_#ef4444]" />
      <span className="absolute right-0 top-0 z-20 h-[3px] w-10 bg-red-500" />
      <span className="absolute bottom-0 right-0 z-20 h-10 w-[3px] bg-red-500 shadow-[0_0_15px_#ef4444]" />
      <span className="absolute bottom-0 left-0 z-20 h-[3px] w-10 bg-red-500" />

      {/* Section header */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-[#111111] px-4 py-4 sm:px-7 sm:py-5">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <span className="text-xl font-black tracking-tighter text-red-500 sm:text-2xl">
            {number}
          </span>

          <div className="h-7 w-px bg-white/20" />

          <span className="truncate text-[10px] font-extrabold tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.3em]">
            {label}
          </span>
        </div>

        <span className="hidden text-[9px] font-bold tracking-[0.2em] text-gray-600 sm:block">
          GLADIATOR FITNESS STUDIO
        </span>

        <span className="h-2 w-2 shrink-0 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] sm:hidden" />
      </div>

      {/* Actual section */}
      <div className="relative">
        {children}
      </div>
    </div>
  );
}

export default SectionDivider;
