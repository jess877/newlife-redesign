"use client";

import { useState } from "react";
import { Placeholder } from "./Placeholder";
import { SectionLabel, italic } from "./shared";

type Tone = "sage" | "clay" | "terra" | "cream";

type Step = {
  n: string;
  name: string;
  italic: string;
  body: string;
  meta: string[];
  tone: Tone;
};

const STEPS: Step[] = [
  {
    n: "01",
    name: "Free 15-minute call",
    italic: "minute call",
    body: "A real conversation with Dr. Tracy — not a sales pitch. Tell us what's been going on. We'll tell you honestly whether functional medicine is the right fit.",
    meta: ["Phone or video", "No cost, no commitment", "Booked within the week"],
    tone: "sage",
  },
  {
    n: "02",
    name: "Comprehensive testing",
    italic: "testing",
    body: "Bloodwork that goes beyond the basics — full thyroid, hormones, micronutrients, inflammation, gut. We read the labs like a story, not a checklist.",
    meta: ["Advanced panels", "Stool & saliva when needed", "Reviewed in plain English"],
    tone: "clay",
  },
  {
    n: "03",
    name: "Personalized protocol",
    italic: "protocol",
    body: "A plan built for your biology and your life — nutrition, supplements, hormones, lifestyle. Specific, sequenced, and adjusted as your numbers move.",
    meta: ["Written for your labs", "Realistic timelines", "Tracked, not guessed"],
    tone: "terra",
  },
  {
    n: "04",
    name: "Ongoing coaching",
    italic: "coaching",
    body: "We walk with you through the messy middle. Regular check-ins, recalibrations, and a team that picks up the phone when life gets in the way of the plan.",
    meta: ["1:1 health coaching", "Quarterly recheck", "Long-term partnership"],
    tone: "cream",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="px-6 py-20 sm:px-12 sm:py-[120px]"
      style={{ maxWidth: 1440, margin: "0 auto" }}
    >
      <SectionLabel n="03" title="How New Life works" />
      <div className="flex flex-col items-start gap-6 mt-6 sm:mt-8 lg:flex-row lg:justify-between lg:items-end lg:gap-10">
        <h2
          className="text-[36px] sm:text-[56px] lg:text-[clamp(48px,6.86vw,96px)]"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400,
            lineHeight: 0.98,
            letterSpacing: "-0.02em",
            color: "#2A2520",
            margin: 0,
            textWrap: "balance",
            maxWidth: 1000,
          }}
        >
          Four steps. No mystery.
          <br />
          <span style={italic}>Just the path.</span>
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
          Most patients feel meaningfully better within 90 days. Here&apos;s exactly how we get there.
        </p>
      </div>

      <div className="mt-16 lg:mt-24">
        {STEPS.map((s, i) => (
          <StepRow key={s.n} s={s} last={i === STEPS.length - 1} />
        ))}
      </div>
    </section>
  );
}

function StepRow({ s, last }: { s: Step; last: boolean }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="flex flex-col gap-6 py-8 lg:grid lg:grid-cols-[100px_1fr_1.2fr_280px] lg:gap-12 lg:py-10 lg:items-start"
      style={{
        borderTop: "1px solid #2A252025",
        borderBottom: last ? "1px solid #2A252025" : "none",
        transition: "background 300ms ease",
        background: hover ? "#EFE7D8" : "transparent",
      }}
    >
      <div
        className="text-[44px] lg:text-[64px]"
        style={{
          fontFamily: "'Instrument Serif', serif",
          lineHeight: 0.9,
          color: hover ? "#C97B5A" : "#7C8A6F",
          transition: "color 300ms ease",
        }}
      >
        {s.n}
      </div>

      <div>
        <h3
          className="text-[28px] sm:text-[40px] lg:text-[52px]"
          style={{
            fontFamily: "'Instrument Serif', serif",
            lineHeight: 1,
            fontWeight: 400,
            margin: 0,
            color: "#2A2520",
          }}
        >
          {s.name.replace(s.italic, "").trim()}{" "}
          <span style={{ fontStyle: "italic", color: "#C97B5A" }}>{s.italic}</span>
        </h3>
        <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          {s.meta.map((m) => (
            <span
              key={m}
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
              {m}
            </span>
          ))}
        </div>
      </div>

      <p
        className="text-[15px] lg:text-[17px] lg:pt-3"
        style={{
          fontFamily: "'Inter Tight', sans-serif",
          lineHeight: 1.55,
          color: "#3A332C",
          margin: 0,
          textWrap: "pretty",
        }}
      >
        {s.body}
      </p>

      <div style={{ width: "100%" }}>
        <Placeholder label={`Step ${s.n} · ${s.name}`} ratio="4/3" tone={s.tone} />
      </div>
    </div>
  );
}
