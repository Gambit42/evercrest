import Image from "next/image";

type Shot = {
  src: string;
  alt: string;
  flex: number;
  sizes: string;
};

const SHOTS: Shot[] = [
  {
    src: "/properties/gallery-1.jpg",
    alt: "Modern luxury home exterior at dusk with warm lighting",
    flex: 1.1,
    sizes: "21vw",
  },
  {
    src: "/properties/gallery-2.jpg",
    alt: "Contemporary white villa with clean architectural lines",
    flex: 1.6,
    sizes: "31vw",
  },
  {
    src: "/properties/gallery-3.jpg",
    alt: "Bright open-plan living room of a high-end residence",
    flex: 1.5,
    sizes: "29vw",
  },
  {
    src: "/properties/gallery-4.jpg",
    alt: "Grand modern estate with manicured front lawn",
    flex: 1,
    sizes: "19vw",
  },
];

export default function Gallery() {
  return (
    <section className="w-full h-[88vh] reveal" style={{ animationDelay: "0.28s" }}>
      {/* Concave clip — the strip pinches inward at the center, full height at the edges.
          objectBoundingBox units (0–1) make the curve scale responsively with the element. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="galleryCurve" clipPathUnits="objectBoundingBox">
            <path d="M0,0 Q0.5,0.16 1,0 L1,1 Q0.5,0.84 0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="w-full h-full"
        style={{
          clipPath: "url(#galleryCurve)",
          WebkitClipPath: "url(#galleryCurve)",
        }}
      >
        <div className="flex h-full" style={{ gap: "3px" }}>
          {SHOTS.map((shot, i) => (
            <div
              key={shot.src}
              className="relative overflow-hidden group"
              style={{ flex: String(shot.flex) }}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                sizes={shot.sizes}
                priority={i < 2}
              />
              {/* gentle vignette to seat the curve and unify tonally */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,10,0.18) 0%, rgba(10,10,10,0) 22%, rgba(10,10,10,0) 78%, rgba(10,10,10,0.18) 100%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
