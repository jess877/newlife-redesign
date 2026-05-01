"use client";

import { useState } from "react";
import { Placeholder } from "./Placeholder";
import { SectionLabel } from "./shared";

export function Contact() {
  const [hovered, setHovered] = useState(false);
  return (
    <section
      id="contact"
      className="px-6 py-20 sm:px-12 sm:py-[120px]"
      style={{ maxWidth: 1440, margin: "0 auto" }}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12 lg:items-stretch">
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="p-8 sm:py-16 sm:px-14 min-h-[480px] lg:min-h-[620px]"
          style={{
            background: hovered ? "#C97B5A" : "#2A2520",
            color: "#F5EFE4",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transition: "background 400ms ease",
          }}
        >
          <SectionLabel n="06" title="Begin · Free, no pressure" dark />

          <div style={{ marginTop: 40 }}>
            <h2
              className="text-[36px] sm:text-[56px] lg:text-[clamp(56px,6.4vw,110px)]"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontWeight: 400,
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                color: "#F5EFE4",
                margin: 0,
                textWrap: "balance",
              }}
            >
              Not sure if functional medicine is{" "}
              <span
                style={{
                  fontStyle: "italic",
                  color: hovered ? "#F5EFE4" : "#E8B89E",
                  transition: "color 400ms ease",
                }}
              >
                right for you?
              </span>
            </h2>

            <p
              className="text-[17px] sm:text-[19px]"
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                lineHeight: 1.5,
                color: "#F5EFE4",
                maxWidth: 560,
                margin: "24px 0 0",
                textWrap: "pretty",
              }}
            >
              Book a free 15-minute call with Dr. Tracy. No pressure, no sales pitch — just answers. We&apos;ll tell you honestly if we can help.
            </p>
          </div>

          <div
            className="flex-col items-stretch gap-4 mt-10 sm:flex-row sm:justify-between sm:items-end sm:gap-6 sm:mt-14 sm:flex-wrap"
            style={{ display: "flex" }}
          >
            <a
              href="#"
              className="text-center text-[15px] py-4 px-6 sm:text-[16px] sm:py-5 sm:px-8"
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 500,
                background: hovered ? "#2A2520" : "#F5EFE4",
                color: hovered ? "#F5EFE4" : "#2A2520",
                textDecoration: "none",
                borderRadius: 999,
                letterSpacing: "0.01em",
                transition: "all 400ms ease",
              }}
            >
              Book your free 15-minute call →
            </a>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#F5EFE4CC",
              }}
            >
              Replies within 1 business day
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Placeholder
            label="Clinic interior · waiting room, linen light"
            ratio="4/3"
            tone="sage"
          />
          <div style={{ background: "#EFE7D8", padding: 28, flex: 1 }}>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#7C8A6F",
                marginBottom: 12,
              }}
            >
              Visit · Call · Write
            </div>
            <div
              className="text-[20px] sm:text-[22px]"
              style={{
                fontFamily: "'Instrument Serif', serif",
                color: "#2A2520",
                lineHeight: 1.3,
              }}
            >
              1742 Hendricks Avenue
              <br />
              San Marco, Jacksonville FL 32207
            </div>
            <div
              style={{
                marginTop: 20,
                display: "grid",
                gap: 6,
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: 15,
                color: "#3A332C",
              }}
            >
              <div>(904) 555-0184</div>
              <div>hello@newlifehealthcare.co</div>
              <div style={{ color: "#7C8A6F", marginTop: 6 }}>
                Mon–Thu · 8a–6p · Fri 8a–1p
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
