const NAV_LINKS = ["Residences", "Index", "Journal", "Studio"];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-8 w-full shrink-0 min-h-[80px]">
      {/* Wordmark */}
      <a href="#" className="flex items-center gap-2.5 flex-shrink-0 group">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/evercrestlogo.svg"
          alt="Evercrest"
          className="h-[26px] w-auto transition-transform duration-500 group-hover:rotate-[-6deg]"
        />
        <span
          className="hidden sm:inline text-[13px] font-semibold uppercase tracking-[0.18em]"
          style={{ color: "#0a0a0a" }}
        >
          Evercrest
        </span>
      </a>

      {/* Center pill nav */}
      <div
        className="hidden md:flex items-center gap-0.5 rounded-full border px-1.5 py-1 backdrop-blur-sm"
        style={{ borderColor: "#e5e5e5", backgroundColor: "rgba(255,255,255,0.6)" }}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item}
            href="#"
            className="px-4 py-1.5 rounded-full font-medium transition-colors duration-300 hover:bg-[#f2f2f2]"
            style={{ color: "#0a0a0a", fontSize: "13px", letterSpacing: "0.01em" }}
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#"
        className="flex-shrink-0 rounded-full px-5 py-2 text-white font-medium transition-all duration-300 hover:opacity-85 hover:tracking-[0.04em]"
        style={{ backgroundColor: "#0a0a0a", fontSize: "13px", letterSpacing: "0.01em" }}
      >
        Book a viewing
      </a>
    </nav>
  );
}
