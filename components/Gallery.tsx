"use client";

import Image from "next/image";
import { useState } from "react";

const filters = ["All", "Pencil", "Brush Pen", "Watercolor", "Pastel"];

const items = [
  { img: "/images/image7.png", name: "Graphite Study", maker: "Student desk", category: "Pencil" },
  { img: "/images/image2.png", name: "Lettering Sheet", maker: "Brush practice", category: "Brush Pen" },
  { img: "/images/image5.png", name: "Wash Set", maker: "Color test", category: "Watercolor" },
  { img: "/images/image3.png", name: "Soft Blend", maker: "Pastel range", category: "Pastel" },
  { img: "/images/image1.png", name: "Grip Detail", maker: "Writing range", category: "Pencil" },
  { img: "/images/image8.png", name: "Studio Kit", maker: "Complete set", category: "Pastel" },
  { img: "/images/image4.png", name: "Geometry Study", maker: "Technical tools", category: "Pencil" },
  { img: "/images/image6.png", name: "Desk Essentials", maker: "Daily kit", category: "Brush Pen" },
];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Gallery</span>
            <h2 className="section-heading small">
              A desk-wall of DOMS materials.
            </h2>
          </div>
          <p className="section-copy">
            The gallery now behaves like a product moodboard, with filters that
            feel functional and image cards that keep the products visible.
          </p>
        </div>

        <div className="gallery-filters" aria-label="Gallery filters">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-btn ${active === filter ? "active" : ""}`}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((item) => (
            <article className="gallery-item" key={item.name}>
              <Image
                src={item.img}
                alt={item.name}
                width={640}
                height={520}
              />
              <div className="gallery-overlay">
                <div>
                  <div className="gallery-overlay-name">{item.name}</div>
                  <div className="gallery-overlay-label">{item.maker}</div>
                </div>
                <span className="tag">{item.category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
