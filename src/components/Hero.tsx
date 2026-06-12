export default function Hero() {
  return (
    <header className="flex flex-col items-center text-center px-4 mt-12 md:mt-16 pb-6 md:pb-8">
      {/* Headline — heavy display weight, tight leading, the visual anchor. */}
      <h1
        className="reveal inline-block font-extrabold text-[#0a0a0a] font-[family-name:var(--font-archivo)] text-[clamp(40px,5.8vw,80px)] leading-[0.95] tracking-[-0.035em]"
        style={{ animationDelay: "0.12s" }}
      >
        Homes Unlike
        <br />
        Anything Else
      </h1>

      {/* Subtitle — lighter weight + muted tone to sit clearly below the headline. */}
      <p
        className="reveal mt-5 md:mt-6 font-normal text-[clamp(15px,1.6vw,19px)] tracking-[0] leading-[1.6] text-[#6b6b6b] max-w-[46ch]"
        style={{ animationDelay: "0.2s" }}
      >
        The home you deserve has never been built before. We design and deliver
        one-of-a-kind private estates — start to finish.
      </p>
    </header>
  );
}
