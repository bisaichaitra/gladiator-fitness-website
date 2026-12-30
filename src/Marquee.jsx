
function Marquee() {
  const message =
    "STRENGTH  ✦  DISCIPLINE  ✦  POWER  ✦  CONSISTENCY  ✦  ";

  return (
    <div className="overflow-hidden bg-red-600 py-4">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <span className="px-3 text-xl font-black tracking-widest text-white">
          {message.repeat(4)}
        </span>

        <span className="px-3 text-xl font-black tracking-widest text-white">
          {message.repeat(4)}
        </span>
      </div>
    </div>
  );
}

export default Marquee;
