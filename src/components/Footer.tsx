function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#C9D2BE",
          marginBottom: 14,
        }}
      >
        {title}
      </div>
      <div style={{ display: "grid", gap: 8, lineHeight: 1.4 }}>
        {items.map((i) => (
          <div key={i}>{i}</div>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      className="px-6 pt-12 pb-8 sm:px-12 sm:pt-16 sm:pb-8"
      style={{ background: "#2A2520", color: "#F5EFE4" }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div
          className="text-[48px] sm:text-[96px] md:text-[140px] lg:text-[clamp(80px,14vw,220px)]"
          style={{
            fontFamily: "'Instrument Serif', serif",
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            color: "#F5EFE4",
            margin: 0,
          }}
        >
          New Life{" "}
          <span style={{ fontStyle: "italic", color: "#C97B5A" }}>Healthcare</span>
        </div>
        <div
          className="grid grid-cols-2 gap-8 mt-10 pt-8 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-10"
          style={{
            borderTop: "1px solid #F5EFE420",
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 14,
            color: "#F5EFE4DD",
          }}
        >
          <div className="col-span-2 lg:col-span-1">
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#C9D2BE",
                marginBottom: 14,
              }}
            >
              Functional medicine in Jacksonville
            </div>
            <div style={{ lineHeight: 1.55, maxWidth: 380 }}>
              Family-owned holistic doctor serving Jacksonville, Jacksonville Beach, Ponte Vedra, and St. Augustine since 2014.
            </div>
          </div>
          <FooterCol
            title="Who we help"
            items={["Thyroid", "Hormones", "Diabetes", "Weight", "Fatigue", "Gut"]}
          />
          <FooterCol
            title="Practice"
            items={["How it works", "Dr. Tracy", "Results", "Contact"]}
          />
          <FooterCol
            title="Visit"
            items={[
              "San Marco, Jax",
              "(904) 555-0184",
              "hello@newlifehealthcare.co",
            ]}
          />
        </div>
        <div
          className="flex-col gap-2 mt-10 pt-6 sm:flex-row sm:justify-between"
          style={{
            display: "flex",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#C9D2BE",
            borderTop: "1px solid #F5EFE420",
          }}
        >
          <span>© 2026 New Life Healthcare PLLC</span>
          <span>Jacksonville · Florida</span>
          <span>Privacy · Notice of practice</span>
        </div>
      </div>
    </footer>
  );
}
