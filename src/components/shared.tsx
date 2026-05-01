import type { CSSProperties } from "react";

export const btnDark: CSSProperties = {
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: 14,
  fontWeight: 500,
  padding: "16px 26px",
  background: "#2A2520",
  color: "#F5EFE4",
  textDecoration: "none",
  borderRadius: 999,
  letterSpacing: "0.01em",
};

export const btnGhost: CSSProperties = {
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: 14,
  fontWeight: 500,
  padding: "16px 26px",
  color: "#2A2520",
  textDecoration: "none",
  borderRadius: 999,
  letterSpacing: "0.01em",
  border: "1px solid #2A252040",
};

export const display = (px: number): CSSProperties => ({
  fontFamily: "'Instrument Serif', serif",
  fontSize: `clamp(48px, ${px / 14}vw, ${px}px)`,
  fontWeight: 400,
  lineHeight: 0.98,
  letterSpacing: "-0.02em",
  color: "#2A2520",
  margin: 0,
  textWrap: "balance",
});

export const italic: CSSProperties = { fontStyle: "italic", color: "#C97B5A" };

export function SectionLabel({
  n,
  title,
  dark = false,
}: {
  n: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: dark ? "#C9D2BE" : "#7C8A6F",
      }}
    >
      <span>({n})</span>
      <span
        style={{
          flex: "0 0 48px",
          height: 1,
          background: dark ? "#C9D2BE" : "#7C8A6F",
        }}
      />
      <span>{title}</span>
    </div>
  );
}
