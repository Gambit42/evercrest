import { Reveal, RevealGroup, RevealItem } from "@/src/components/Reveal";

const STEPS = [
  {
    id: "01",
    title: "Discovery",
    body: "We begin with how you actually live — your routines, your taste, the site and its light. No templates, no assumptions.",
  },
  {
    id: "02",
    title: "Design",
    body: "Our architects translate that brief into a singular concept, refined together until every room earns its place.",
  },
  {
    id: "03",
    title: "Build & handover",
    body: "We manage construction end to end with trusted makers, then hand you the keys to a home that exists nowhere else.",
  },
];

export default function Approach() {
  return (
    <section className="w-full px-6 md:px-8 py-20 md:py-28 border-t" style={{ borderColor: "#e8e8e8" }}>
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
        {/* Left — heading */}
        <Reveal>
          <span className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#6b6b6b]">
            Our Approach
          </span>
          <h2 className="mt-3 font-black uppercase text-[#0a0a0a] font-[family-name:var(--font-archivo)] text-[clamp(32px,4.5vw,64px)] leading-[0.92] tracking-[-0.025em]">
            From Blank
            <br />
            Page to Keys
          </h2>
          <p className="mt-5 text-[15px] leading-[1.6] text-[#6b6b6b] max-w-[42ch]">
            Every Evercrest home follows the same path and ends somewhere entirely
            its own. Three steps, no shortcuts.
          </p>
        </Reveal>

        {/* Right — numbered steps */}
        <RevealGroup className="flex flex-col">
          {STEPS.map((step) => (
            <RevealItem
              key={step.id}
              className="flex gap-6 py-6 border-t first:border-t-0 lg:first:border-t lg:pt-6"
              style={{ borderColor: "#e8e8e8" }}
            >
              <span className="font-[family-name:var(--font-archivo)] font-bold text-[15px] text-[#b0b0b0] pt-0.5">
                {step.id}
              </span>
              <div>
                <h3 className="font-semibold text-[#0a0a0a] text-[19px] tracking-[-0.01em]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[#6b6b6b] max-w-[48ch]">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
