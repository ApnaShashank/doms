"use client";

import Image from "next/image";
import { MouseEvent, useState } from "react";

const categories = [
  {
    name: "Writing Instruments",
    desc: "Triangular pencils, graphite sets, and everyday tools designed for long sessions and cleaner control.",
    img: "/images/image1.png",
    badge: "Core Range",
  },
  {
    name: "Brush Pens",
    desc: "Flexible tips, saturated ink, and controlled strokes for lettering, sketch notes, and illustration.",
    img: "/images/image2.png",
    badge: "Artist Pick",
  },
  {
    name: "Oil Pastels",
    desc: "Creamy pigments with a soft laydown for blending, layering, and expressive classroom projects.",
    img: "/images/image3.png",
    badge: "Rich Color",
  },
  {
    name: "Geometry Sets",
    desc: "Clean measuring tools for technical drawing, precision work, and confident school prep.",
    img: "/images/image4.png",
    badge: "Precision",
  },
  {
    name: "Watercolors",
    desc: "Compact color sets with smooth washes for studies, landscapes, and first serious artwork.",
    img: "/images/image5.png",
    badge: "Studio Ready",
  },
  {
    name: "Erasers and Essentials",
    desc: "Daily-use companions with smudge-conscious performance and a refined pencil-case finish.",
    img: "/images/image6.png",
    badge: "Everyday",
  },
];

function BentoCard({
  cat,
  index,
}: {
  cat: (typeof categories)[0];
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <article
      className="category-card"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: "relative" }}
    >
      {isHovered && (
        <div
          className="bento-glow-overlay"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(350px circle at ${coords.x}px ${coords.y}px, rgba(167, 67, 36, 0.09), transparent 80%)`,
            zIndex: 0,
            transition: "opacity 0.2s ease",
          }}
        />
      )}

      <div className="category-meta" style={{ position: "relative", zIndex: 1 }}>
        <span className="category-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="tag">{cat.badge}</span>
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <h3 className="category-name">{cat.name}</h3>
        <p className="category-desc">{cat.desc}</p>
      </div>

      <Image
        src={cat.img}
        alt={cat.name}
        width={520}
        height={360}
        className="category-image"
        style={{ position: "relative", zIndex: 1 }}
      />
    </article>
  );
}

export default function BentoGrid() {
  return (
    <section id="products" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">The Range</span>
            <h2 className="section-heading small">
              Stationery that feels designed, not decorated.
            </h2>
          </div>
          <p className="section-copy">
            The product system is arranged like a premium catalogue: clear,
            tactile, and easy to scan. Each range gets space to breathe while
            still feeling part of one disciplined creative house.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((cat, index) => (
            <BentoCard key={cat.name} cat={cat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
