import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/src/components/Reveal";

const LISTINGS = [
  {
    id: "01",
    name: "Glasshouse on the Bluff",
    location: "Carmel, California",
    price: "$8,450,000",
    src: "/properties/listing-1.jpg",
    alt: "Modern luxury villa exterior with glass walls",
  },
  {
    id: "02",
    name: "The Aspen Residence",
    location: "Aspen, Colorado",
    price: "$12,900,000",
    src: "/properties/listing-2.jpg",
    alt: "Contemporary house with landscaped driveway",
  },
  {
    id: "03",
    name: "Villa Serena",
    location: "Montecito, California",
    price: "$15,750,000",
    src: "/properties/listing-3.jpg",
    alt: "Illuminated modern estate at twilight",
  },
];

export default function FeaturedListings() {
  return (
    <section className="w-full px-6 md:px-8 py-20 md:py-28">
      {/* Section header */}
      <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-14">
        <div>
          <span className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#6b6b6b]">
            Featured
          </span>
          <h2 className="mt-3 font-black uppercase text-[#0a0a0a] font-[family-name:var(--font-archivo)] text-[clamp(32px,4.5vw,64px)] leading-[0.92] tracking-[-0.025em]">
            Select Residences
          </h2>
        </div>
        <a
          href="#"
          className="self-start md:self-auto font-semibold underline underline-offset-[5px] decoration-[1.5px] transition-opacity duration-300 hover:opacity-50"
          style={{ fontSize: "14px", color: "#0a0a0a" }}
        >
          View all residences
        </a>
      </Reveal>

      {/* Property cards — placeholder copy, real imagery */}
      <RevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {LISTINGS.map((listing) => (
          <RevealItem key={listing.id}>
          <a href="#" className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-[#f2f2f2]">
              <Image
                src={listing.src}
                alt={listing.alt}
                fill
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="absolute top-3 left-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 mix-blend-difference">
                {listing.id}
              </span>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[#0a0a0a] text-[17px] tracking-[-0.01em] transition-opacity duration-300 group-hover:opacity-60">
                  {listing.name}
                </h3>
                <p className="mt-1 text-[13px] text-[#6b6b6b]">{listing.location}</p>
              </div>
              <span className="shrink-0 text-[13px] font-medium text-[#0a0a0a] pt-0.5">
                {listing.price}
              </span>
            </div>
          </a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
