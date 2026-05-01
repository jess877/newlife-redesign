import { Placeholder } from "./Placeholder";
import { SectionLabel, btnDark } from "./shared";

type Tone = "terra" | "sage" | "clay";

const TESTIMONIALS: {
  headline: string;
  quote: string;
  name: string;
  meta: string;
  tone: Tone;
}[] = [
  {
    headline: "30 lbs down. A1C normal. Off two meds.",
    quote:
      "I'd tried every diet and every doctor in town. Dr. Tracy ran labs nobody had ever ordered, found my thyroid was barely functioning, and built a plan I could actually live with. Six months in, I've lost 30 pounds and my A1C is back in the normal range.",
    name: "Karen Miller",
    meta: "Patient since 2024 · Mandarin",
    tone: "terra",
  },
  {
    headline: "Blood pressure down 20 points without new prescriptions.",
    quote:
      "My cardiologist wanted to add a third blood pressure medication. New Life found the inflammation driving my numbers up. Four months later my BP is down 20 points, my energy is back, and I haven't taken a new pill — I've stopped two.",
    name: "Tom Piedlow",
    meta: "Patient since 2023 · Ponte Vedra",
    tone: "sage",
  },
  {
    headline: "Off acid reflux meds I'd taken for 14 years.",
    quote:
      "I'd been on omeprazole since 2010 and assumed I'd take it forever. The team here figured out it was a gut issue, not an acid issue. After their protocol, I've been off the medication for nine months. I sleep through the night now.",
    name: "Fred Paternostro",
    meta: "Patient since 2023 · Jacksonville Beach",
    tone: "clay",
  },
];

export function Testimonials() {
  return (
    <section
      id="stories"
      className="px-6 py-20 sm:px-12 sm:py-[120px]"
      style={{ background: "#2A2520", color: "#F5EFE4" }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <SectionLabel n="04" title="Real patients · Real outcomes" dark />
        <h2
          className="text-[36px] mt-8 sm:text-[52px] lg:text-[clamp(48px,6.28vw,88px)] lg:mt-12"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#F5EFE4",
            margin: 0,
            textWrap: "balance",
            maxWidth: 1100,
          }}
        >
          Numbers that moved.
          <br />
          <span style={{ fontStyle: "italic", color: "#E8B89E" }}>
            Mornings that returned.
          </span>
        </h2>

        <div className="grid grid-cols-1 gap-6 mt-16 lg:grid-cols-3 lg:gap-7 lg:mt-24">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              className="p-7 sm:py-9 sm:px-[30px]"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 24,
                background: "#332D26",
                border: "1px solid #F5EFE415",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C9D2BE",
                }}
              >
                Outcome · {String(i + 1).padStart(2, "0")}
              </div>
              <h3
                className="text-[26px] sm:text-[32px]"
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  lineHeight: 1.1,
                  fontWeight: 400,
                  color: "#E8B89E",
                  margin: 0,
                  textWrap: "balance",
                }}
              >
                {t.headline}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "#F5EFE4DD",
                  margin: 0,
                  textWrap: "pretty",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ flex: 1 }} />
              <Placeholder
                label={`Patient · ${t.name.split(" ")[0]}`}
                ratio="3/2"
                tone={t.tone}
              />
              <div style={{ borderTop: "1px solid #F5EFE420", paddingTop: 16 }}>
                <div
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#F5EFE4",
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "#C9D2BE",
                    marginTop: 4,
                  }}
                >
                  {t.meta}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className="flex-col items-stretch gap-5 p-6 mt-12 sm:flex-row sm:items-center sm:gap-8 sm:py-7 sm:px-8 sm:mt-16"
          style={{
            display: "flex",
            justifyContent: "space-between",
            border: "1px solid #F5EFE425",
            flexWrap: "wrap",
          }}
        >
          <div
            className="text-[22px] sm:text-[26px]"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              color: "#F5EFE4",
            }}
          >
            Could your story be next?
          </div>
          <a
            href="#contact"
            className="text-center"
            style={{ ...btnDark, background: "#C97B5A", color: "#F5EFE4" }}
          >
            Book your free 15-minute call →
          </a>
        </div>
      </div>
    </section>
  );
}
