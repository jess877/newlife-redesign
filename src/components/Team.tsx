import { Placeholder } from "./Placeholder";
import { SectionLabel, btnDark, italic } from "./shared";

export function Team() {
  return (
    <section
      id="team"
      className="px-6 py-20 sm:px-12 sm:py-[120px]"
      style={{ maxWidth: 1440, margin: "0 auto" }}
    >
      <SectionLabel n="05" title="Meet Dr. Tracy" />

      <div className="grid grid-cols-1 gap-10 mt-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:mt-12 lg:items-start">
        <div>
          <Placeholder label="Portrait · Dr. Tracy, founder" ratio="4/5" tone="terra" />
          <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Family-owned", "Since 2014", "IFM-trained", "A4M Fellow"].map((t) => (
              <span
                key={t}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "5px 10px",
                  border: "1px solid #2A252030",
                  color: "#3A332C",
                  borderRadius: 999,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2
            className="text-[32px] sm:text-[48px] lg:text-[clamp(48px,5.71vw,80px)]"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              lineHeight: 0.98,
              letterSpacing: "-0.02em",
              color: "#2A2520",
              margin: 0,
              textWrap: "balance",
            }}
          >
            Family-owned in
            <br />
            <span style={italic}>Jacksonville</span> since 2014.
          </h2>
          <p
            className="text-[16px] sm:text-[18px]"
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              lineHeight: 1.55,
              color: "#3A332C",
              marginTop: 28,
              maxWidth: 580,
              textWrap: "pretty",
            }}
          >
            Dr. Tracy left conventional practice when he realized fifteen-minute appointments couldn&apos;t fix the patients who needed him most. He founded New Life to build the kind of clinic his own family deserved — unhurried, evidence-based, and centered on the root cause.
          </p>
          <p
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 16,
              lineHeight: 1.55,
              color: "#3A332C",
              marginTop: 20,
              maxWidth: 580,
              textWrap: "pretty",
            }}
          >
            Twelve years in, the practice is still small by design. Dr. Tracy and his team see fewer patients on purpose — so every visit is measured in hours, not minutes.
          </p>

          <div
            className="grid grid-cols-1 gap-6 mt-10 pt-7 sm:grid-cols-2"
            style={{ borderTop: "1px solid #2A252025" }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#7C8A6F",
                  marginBottom: 8,
                }}
              >
                Located in
              </div>
              <div
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 26,
                  color: "#2A2520",
                  lineHeight: 1.2,
                }}
              >
                San Marco, Jacksonville
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#7C8A6F",
                  marginBottom: 8,
                }}
              >
                Serving
              </div>
              <div
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 16,
                  color: "#2A2520",
                  lineHeight: 1.5,
                }}
              >
                Jacksonville · Jacksonville Beach
                <br />
                Ponte Vedra · St. Augustine
              </div>
            </div>
          </div>

          <div style={{ marginTop: 36, display: "flex", gap: 14 }}>
            <a href="#contact" style={btnDark}>
              Book a call with Dr. Tracy →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
