"use client";

import Image from "next/image";

const products = [
  {
    tag: "Bestseller",
    name: "Grove Triangular Pencils",
    desc: "A comfortable triangular body paired with smooth HB lead for writing, shading, and daily school work.",
    price: "INR 45",
    img: "/images/image7.png",
  },
  {
    tag: "New Range",
    name: "Brush Pen Duo Set",
    desc: "Dual-tip brush pens with flexible control for calligraphy, borders, and expressive notebook art.",
    price: "INR 299",
    img: "/images/image2.png",
  },
  {
    tag: "Artist Choice",
    name: "Oil Pastel Deluxe 48",
    desc: "A deep color set with creamy texture and strong coverage for blending across multiple paper types.",
    price: "INR 199",
    img: "/images/image3.png",
  },
  {
    tag: "Watercolor",
    name: "Aqua Color Set",
    desc: "Twenty-four considered shades with smooth washes for school projects and compact travel studies.",
    price: "INR 149",
    img: "/images/image5.png",
  },
  {
    tag: "Collector Kit",
    name: "Complete Artist Kit",
    desc: "A composed creative kit with pencils, pens, pastels, watercolors, and essentials in one set.",
    price: "INR 599",
    img: "/images/image8.png",
  },
];

export default function ProductShowcase() {
  return (
    <section id="showcase" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Featured Objects</span>
            <h2 className="section-heading small">A curated desk, ready to make.</h2>
          </div>
          <p className="section-copy">
            A handpicked selection of DOMS signature creative instruments. Designed
            with ergonomic precision and loaded with rich pigments, ready for any project.
          </p>
        </div>

        <div className="showcase-grid-container">
          {products.map((product) => (
            <article className="showcase-card" key={product.name}>
              <div className="showcase-card-img-wrap">
                <Image
                  src={product.img}
                  alt={product.name}
                  width={420}
                  height={320}
                  className="showcase-card-img"
                />
              </div>
              <div className="showcase-content">
                <div className="showcase-tag">{product.tag}</div>
                <h3 className="showcase-name">{product.name}</h3>
                <p className="showcase-desc">{product.desc}</p>
              </div>
              <div className="showcase-footer">
                <div className="showcase-price">{product.price}</div>
                <button className="showcase-btn" type="button">
                  Add to Bag
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
