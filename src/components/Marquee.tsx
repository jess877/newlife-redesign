function Star() {
  return <span style={{ color: "#C97B5A" }}>✦</span>;
}

export function Marquee() {
  return (
    <div
      style={{
        background: "#2A2520",
        color: "#F5EFE4",
        padding: "26px 0",
        overflow: "hidden",
      }}
    >
      <div
        className="text-[22px] gap-10 sm:text-[32px] sm:gap-14"
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          fontFamily: "'Instrument Serif', serif",
          animation: "marquee 50s linear infinite",
        }}
      >
        {Array(3)
          .fill(0)
          .map((_, i) => (
            <span
              key={i}
              className="gap-10 sm:gap-14"
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              <span>Root cause, not symptoms</span>
              <Star />
              <span style={{ fontStyle: "italic" }}>30 lbs down</span>
              <Star />
              <span>Off the meds</span>
              <Star />
              <span style={{ fontStyle: "italic" }}>BP down 20 points</span>
              <Star />
              <span>Energy back</span>
              <Star />
              <span style={{ fontStyle: "italic" }}>Sleep restored</span>
              <Star />
              <span>Hormones rebalanced</span>
              <Star />
            </span>
          ))}
      </div>
    </div>
  );
}
