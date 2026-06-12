import { RevealGroup, RevealItem } from "@/src/components/Reveal";

export default function CallToAction() {
  return (
    <section className="w-full px-6 md:px-8 py-24 md:py-32">
      <RevealGroup className="flex flex-col items-center text-center" stagger={0.1}>
        <RevealItem className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#6b6b6b]">
          Begin
        </RevealItem>
        <RevealItem className="mt-4 font-black uppercase text-[#0a0a0a] font-[family-name:var(--font-archivo)] text-[clamp(36px,6vw,96px)] leading-[0.9] tracking-[-0.03em] max-w-[14ch]">
          <h2>Let&apos;s Build Yours</h2>
        </RevealItem>
        <RevealItem className="mt-5 text-[clamp(15px,1.6vw,18px)] leading-[1.55] text-[#6b6b6b] max-w-[44ch]">
          Placeholder closing copy inviting prospective clients to start a
          conversation with the studio.
        </RevealItem>
        <RevealItem className="mt-8">
          <a
            href="#"
            className="inline-block rounded-full px-7 py-3.5 text-white font-medium transition-all duration-300 hover:opacity-85 hover:tracking-[0.03em]"
            style={{ backgroundColor: "#0a0a0a", fontSize: "14px", letterSpacing: "0.01em" }}
          >
            Book a viewing
          </a>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
