import type { CSSProperties } from "react";

type Tone = "clay" | "sage" | "terra" | "cream" | "ink";

const tones: Record<Tone, { bg: string; stripe: string; ink: string }> = {
  clay: { bg: "#E8D9C5", stripe: "#D9C5AB", ink: "#5C4A3A" },
  sage: { bg: "#C9D2BE", stripe: "#B5C0A6", ink: "#3F4A35" },
  terra: { bg: "#E8B89E", stripe: "#D49A7C", ink: "#5A2E1E" },
  cream: { bg: "#EFE7D8", stripe: "#E2D6C0", ink: "#4A4035" },
  ink: { bg: "#2A2520", stripe: "#3A332C", ink: "#E8D9C5" },
};

export function Placeholder({
  label,
  ratio = "4/5",
  tone = "clay",
  style = {},
}: {
  label: string;
  ratio?: string;
  tone?: Tone;
  style?: CSSProperties;
}) {
  const t = tones[tone];
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: ratio,
        backgroundColor: t.bg,
        backgroundImage: `repeating-linear-gradient(135deg, ${t.stripe} 0 1px, transparent 1px 14px)`,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "flex-end",
          padding: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            fontSize: "10px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: t.ink,
            background: t.bg,
            padding: "4px 8px",
            border: `1px solid ${t.ink}22`,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
