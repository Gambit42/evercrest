import { RevealGroup, RevealItem } from "@/src/components/Reveal";

const STATS = [
  { value: "86", label: "Residences delivered" },
  { value: "14", label: "Countries" },
  { value: "100%", label: "Bespoke designs" },
  { value: "31", label: "Design awards" },
];

export default function Stats() {
  return (
    <section className="w-full px-6 md:px-8 py-16 md:py-20 bg-[#0a0a0a] text-white">
      <RevealGroup className="grid grid-cols-2 md:grid-cols-4" stagger={0.1}>
        {STATS.map((stat, i) => (
          <RevealItem
            key={i}
            className="flex flex-col items-center text-center py-4 px-0 md:px-6 border-t border-white/10 md:border-t-0 md:border-l md:[&:first-child]:border-l-0"
          >
            <span className="font-[family-name:var(--font-archivo)] font-black text-[clamp(40px,5vw,72px)] leading-none tracking-[-0.03em] tabular-nums">
              {stat.value}
            </span>
            <span className="mt-3 text-[12px] font-medium uppercase tracking-[0.18em] text-[#999999] leading-[1.3]">
              {stat.label}
            </span>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
