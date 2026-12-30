
function WhatsAppButton() {
  const phoneNumber = "919948313442";

  const message = encodeURIComponent(
    "Hi Gladiator Fitness Studio! I'm interested in your gym membership plans. Could you please share more details?"
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gladiator Fitness Studio on WhatsApp"
      className="group fixed bottom-6 right-6 z-[60] flex items-center gap-3"
    >
      {/* Hover Label */}
      <span className="translate-x-3 rounded-full border border-white/10 bg-[#111] px-4 py-3 text-xs font-bold tracking-wide text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        CHAT WITH US
      </span>

      {/* WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_30px_rgba(37,211,102,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_5px_40px_rgba(37,211,102,0.55)]">

        {/* Pulse Ring */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />

        {/* WhatsApp SVG */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.02 3C8.84 3 3 8.83 3 16c0 2.3.6 4.54 1.74 6.53L3 29l6.63-1.73A13 13 0 0 0 16.02 29C23.19 29 29 23.17 29 16S23.19 3 16.02 3Zm0 23.7c-2.05 0-4.06-.55-5.82-1.6l-.42-.25-3.94 1.03 1.05-3.84-.27-.43A10.7 10.7 0 1 1 16.02 26.7Zm5.87-8.02c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.84-1.59-1.87-1.77-2.19-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.53-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.38 5.37 4.74.75.32 1.33.52 1.79.66.75.24 1.43.2 1.97.12.6-.09 1.88-.77 2.14-1.51.27-.74.27-1.37.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </span>
    </a>
  );
}

export default WhatsAppButton;
