const features = [
  {
    code: "01",
    title: "Better Grip",
    desc: "Shapes and finishes that support young hands through longer writing, drawing, and revision sessions.",
  },
  {
    code: "02",
    title: "Clean Pigment",
    desc: "Color ranges are presented with restraint, clarity, and dependable payoff across school and studio use.",
  },
  {
    code: "03",
    title: "Daily Durability",
    desc: "The experience emphasizes products that survive the bag, the bench, and repeated everyday use.",
  },
  {
    code: "04",
    title: "Trusted System",
    desc: "A broad catalogue feels cohesive, from erasers and geometry tools to complete creative kits.",
  },
];

const stats = [
  ["50+", "Years"],
  ["300+", "Products"],
  ["40+", "Countries"],
  ["15+", "Awards"],
];

export default function WhyDoms() {
  return (
    <section id="why-doms" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Why DOMS</span>
            <h2 className="section-heading small">
              Premium is a feeling of trust.
            </h2>
          </div>
          <p className="section-copy">
            Instead of shouting with effects, the redesign uses proof, spacing,
            contrast, and product texture to make DOMS feel dependable and
            desirable.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature) => (
            <article className="why-card" key={feature.title}>
              <div className="why-icon">{feature.code}</div>
              <h3 className="why-card-title">{feature.title}</h3>
              <p className="why-card-desc">{feature.desc}</p>
            </article>
          ))}
        </div>

        <div className="stat-banner">
          <div>
            <span className="eyebrow-script">Used by generations</span>
            <div className="stat-banner-number">10Cr+</div>
            <p>
              Students and artists trust DOMS products every day, from the first
              handwriting lesson to the first serious portfolio.
            </p>
          </div>
          <div className="mini-stats">
            {stats.map(([value, label]) => (
              <div className="mini-stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
