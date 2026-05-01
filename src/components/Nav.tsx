"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

const navLink: CSSProperties = {
  color: "#2A2520",
  textDecoration: "none",
  letterSpacing: "0.01em",
};

const links = [
  { href: "#conditions", label: "Who we help" },
  { href: "#process", label: "How it works" },
  { href: "#stories", label: "Results" },
  { href: "#team", label: "Dr. Tracy" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(245, 239, 228, 0.88)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #2A252015",
        }}
      >
        <div
          className="px-6 py-4 sm:px-12 sm:py-[18px]"
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: "'Inter Tight', sans-serif",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 26,
                fontStyle: "italic",
                color: "#2A2520",
              }}
            >
              New Life
            </span>
            <span
              className="hidden sm:inline"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#7C8A6F",
              }}
            >
              Healthcare · Jax FL
            </span>
          </div>

          <div
            className="hidden md:flex"
            style={{ gap: 36, fontSize: 14, color: "#2A2520" }}
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} style={navLink}>
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href="#contact"
              className="text-[12px] px-3 py-2 sm:text-[13px] sm:px-5 sm:py-2.5"
              style={{
                background: "#2A2520",
                color: "#F5EFE4",
                textDecoration: "none",
                letterSpacing: "0.02em",
                borderRadius: 999,
                whiteSpace: "nowrap",
              }}
            >
              <span className="hidden sm:inline">Free 15-min call →</span>
              <span className="sm:hidden">Free call →</span>
            </a>
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="md:hidden"
              style={{
                background: "transparent",
                border: "1px solid #2A252040",
                borderRadius: 999,
                padding: "8px 10px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="18"
                height="14"
                viewBox="0 0 18 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M1 1H17M1 7H17M1 13H17" stroke="#2A2520" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="md:hidden"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "#F5EFE4",
            display: "flex",
            flexDirection: "column",
            padding: "20px 24px 32px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontSize: 26,
                fontStyle: "italic",
                color: "#2A2520",
              }}
            >
              New Life
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: "1px solid #2A252040",
                borderRadius: 999,
                padding: "8px 10px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M2 2L14 14M14 2L2 14" stroke="#2A2520" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div
            style={{
              marginTop: 48,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontSize: 40,
                  lineHeight: 1.05,
                  color: "#2A2520",
                  textDecoration: "none",
                }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div style={{ flex: 1 }} />

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: 16,
              fontWeight: 500,
              padding: "18px 28px",
              background: "#2A2520",
              color: "#F5EFE4",
              textDecoration: "none",
              letterSpacing: "0.02em",
              borderRadius: 999,
              textAlign: "center",
            }}
          >
            Book your free 15-minute call →
          </a>
        </div>
      )}
    </>
  );
}
