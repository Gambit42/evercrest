const COLUMNS = [
  {
    heading: "Explore",
    links: ["Residences", "Index", "Journal", "Studio"],
  },
  {
    heading: "Company",
    links: ["About", "Our approach", "Press", "Careers"],
  },
  {
    heading: "Contact",
    links: ["Book a viewing", "hello@evercrest.estates", "+1 (212) 555-0148"],
  },
];

const SOCIAL = ["Instagram", "Pinterest", "LinkedIn"];

export default function Footer() {
  return (
    <footer className="w-full px-6 md:px-8">
      {/* Top — brand statement + link columns */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 lg:gap-8 pb-14">
        <div className="max-w-[34ch]">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/evercrestlogo.svg" alt="Evercrest" className="h-6 w-auto" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#0a0a0a]">
              Evercrest
            </span>
          </div>
          <p className="mt-5 text-[14px] leading-[1.6] text-[#6b6b6b]">
            We compose private residences and estates from a blank page — no
            templates, no repeated floorplans, no shortcuts.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">
              {col.heading}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[14px] text-[#0a0a0a] transition-opacity duration-300 hover:opacity-50"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-7 border-t"
        style={{ borderColor: "#e8e8e8" }}
      >
        <p className="text-[13px] text-[#6b6b6b]">
          © {new Date().getFullYear()} Evercrest Estates. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {SOCIAL.map((s) => (
            <a
              key={s}
              href="#"
              className="text-[13px] font-medium text-[#0a0a0a] transition-opacity duration-300 hover:opacity-50"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
