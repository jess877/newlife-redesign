import { Placeholder } from "./Placeholder";
import { btnDark, btnGhost } from "./shared";

export function Hero() {
  return (
    <section
      className="px-6 py-14 sm:px-12 sm:pt-[72px] sm:pb-[96px]"
      style={{ maxWidth: 1440, margin: "0 auto" }}
    >
      <div
        className="flex-col gap-2 mb-10 sm:flex-row sm:gap-0 sm:mb-14"
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#7C8A6F",
        }}
      >
        <span>(01) — Functional medicine, Jacksonville FL</span>
        <span>Family-owned since 2014</span>
      </div>

      <h1
        className="text-[36px] sm:text-[56px] md:text-[80px] lg:text-[clamp(56px,8.4vw,140px)]"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontWeight: 400,
          lineHeight: 0.98,
          letterSpacing: "-0.02em",
          color: "#2A2520",
          margin: 0,
          textWrap: "balance",
          maxWidth: 1300,
        }}
      >
        Your labs say{" "}
        <span style={{ fontStyle: "italic", color: "#7C8A6F" }}>&ldquo;normal.&rdquo;</span>
        <br />
        Your body{" "}
        <span style={{ fontStyle: "italic", color: "#C97B5A" }}>disagrees.</span>
      </h1>

      <div
        className="grid grid-cols-1 gap-10 mt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:mt-[72px] lg:items-end"
      >
        <Placeholder
          label="Hero · Patient consultation, warm window light"
          ratio="16/10"
          tone="terra"
        />
        <div style={{ paddingBottom: 8 }}>
          <p
            className="text-[17px] sm:text-[19px]"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              lineHeight: 1.5,
              color: "#3A332C",
              maxWidth: 480,
              margin: 0,
              textWrap: "pretty",
            }}
          >
            Functional medicine in Jacksonville for the symptoms conventional doctors dismiss —{" "}
            <em
              className="text-[19px] sm:text-[22px]"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              fatigue, hormone imbalance, weight that won&apos;t budge, gut issues.
            </em>{" "}
            We find the root cause.
          </p>
          <div
            className="flex-col items-stretch gap-3 mt-7 sm:flex-row sm:items-start sm:gap-3.5 sm:mt-9"
            style={{ display: "flex", flexWrap: "wrap" }}
          >
            <a href="#contact" style={btnDark} className="text-center">
              Book your free 15-minute call →
            </a>
            <a href="#process" style={btnGhost} className="text-center">
              How we work
            </a>
          </div>
          <div
            className="flex-wrap gap-x-5 gap-y-2 mt-6 sm:gap-x-6 sm:mt-7"
            style={{
              display: "flex",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#7C8A6F",
            }}
          >
            <span>✓ No pressure</span>
            <span>✓ Real conversation</span>
            <span>✓ Same-week openings</span>
          </div>
        </div>
      </div>
    </section>
  );
}
