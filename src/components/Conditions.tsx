"use client";

import { useState } from "react";
import { Placeholder } from "./Placeholder";
import { SectionLabel, italic } from "./shared";

type Tone = "clay" | "sage" | "terra" | "cream";

const CONDITIONS: {
  name: string;
  note: string;
  tone: Tone;
  sub: string;
}[] = [
  {
    name: "Thyroid & Autoimmune",
    note: "Hashimoto's, hypothyroid, Graves'",
    tone: "sage",
    sub: "When 'normal' TSH still leaves you flattened.",
  },
  {
    name: "Hormonal Imbalance",
    note: "Peri- & menopause, low T, PCOS",
    tone: "terra",
    sub: "Bioidentical, individualized, monitored.",
  },
  {
    name: "Type 2 Diabetes",
    note: "Insulin resistance, A1C reversal",
    tone: "clay",
    sub: "Reversal protocols built around your life.",
  },
  {
    name: "Stubborn Weight",
    note: "Plateau, metabolic resistance",
    tone: "cream",
    sub: "Past calories-in / calories-out.",
  },
  {
    name: "Chronic Fatigue",
    note: "Adrenals, mitochondria, sleep",
    tone: "sage",
    sub: "Find the engine, not the warning light.",
  },
  {
    name: "Gut Health",
    note: "IBS, SIBO, reflux, bloating",
    tone: "terra",
    sub: "Heal the lining. End the flare cycle.",
  },
];

export function Conditions() {
  return (
    <section
      id="conditions"
      className="px-6 py-20 sm:px-12 sm:py-[112px]"
      style={{
        background: "#EFE7D8",
        borderTop: "1px solid #2A252015",
      }}
    >
      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <SectionLabel n="02" title="Who we help" />
        <div className="flex flex-col items-start gap-6 mt-6 sm:mt-8 lg:flex-row lg:justify-between lg:items-end lg:gap-10">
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
              maxWidth: 900,
            }}
          >
            Six things we treat
            <br />
            <span style={italic}>better than &lsquo;normal.&rsquo;</span>
          </h2>
          <p
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 16,
              lineHeight: 1.5,
              color: "#3A332C",
              maxWidth: 320,
              margin: 0,
            }}
          >
            If you&apos;ve been told there&apos;s nothing wrong — but you know there is — start here.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {CONDITIONS.map((c, i) => (
            <ConditionCard key={c.name} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ConditionCard({
  c,
  i,
}: {
  c: (typeof CONDITIONS)[number];
  i: number;
}) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href="#contact"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 0,
        background: "#F5EFE4",
        textDecoration: "none",
        color: "inherit",
        border: "1px solid #2A252020",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        transition: "transform 280ms ease, box-shadow 280ms ease",
        boxShadow: hover ? "0 24px 48px -24px #2A252040" : "0 0 0 transparent",
        opacity: 1,
      }}
    >
      <Placeholder
        label={`${c.name} · editorial still life`}
        ratio="3/2"
        tone={c.tone}
      />
      <div style={{ padding: "24px 24px 28px" }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#7C8A6F",
          }}
        >
          {String(i + 1).padStart(2, "0")} · {c.note}
        </div>
        <h3
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: 36,
            fontWeight: 400,
            lineHeight: 1.05,
            margin: "10px 0 12px",
            color: "#2A2520",
          }}
        >
          {c.name}
        </h3>
        <p
          style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 14,
            lineHeight: 1.5,
            color: "#3A332C",
            margin: 0,
            textWrap: "pretty",
          }}
        >
          {c.sub}
        </p>
        <div
          style={{
            marginTop: 20,
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: 13,
            color: "#C97B5A",
            letterSpacing: "0.02em",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          Learn more{" "}
          <span
            style={{
              transform: hover ? "translateX(4px)" : "translateX(0)",
              transition: "transform 240ms ease",
              display: "inline-block",
            }}
          >
            →
          </span>
        </div>
      </div>
    </a>
  );
}
