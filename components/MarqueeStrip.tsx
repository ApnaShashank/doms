const items = [
  "ISO-safe pigments",
  "Artist-tested ranges",
  "School-ready durability",
  "Precision geometry tools",
  "Made for daily creativity",
  "Trusted across India",
  "Premium paper feel",
  "Built for young makers",
];

export default function MarqueeStrip() {
  return (
    <section id="marquee-strip" aria-label="DOMS highlights">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <div key={`${item}-${index}`} className="marquee-item">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
