"use client";

import Image from "next/image";

type ProductCardProps = {
  src: string;
  alt: string;
  label: string;
  tag: string;
  className: string;
};

const products: ProductCardProps[] = [
  { src: "/images/image1.png", alt: "DOMS pencils", label: "Triangular Grip", tag: "Bestseller", className: "p1" },
  { src: "/images/image2.png", alt: "DOMS brush pens", label: "Brush Pens", tag: "New Drop", className: "p2" },
  { src: "/images/image3.png", alt: "DOMS oil pastels", label: "Oil Pastels", tag: "Rich Colors", className: "p3" },
  { src: "/images/image5.png", alt: "DOMS watercolors", label: "Watercolors", tag: "24 Shades", className: "p4" },
  { src: "/images/image4.png", alt: "DOMS geometry set", label: "Geometry Set", tag: "Precision", className: "p5" },
  { src: "/images/image6.png", alt: "DOMS erasers", label: "Erasers", tag: "Clean Erase", className: "p6" },
  { src: "/images/image7.png", alt: "DOMS sketch pencils", label: "Sketch Pencils", tag: "8B to HB", className: "p7" },
  { src: "/images/image8.png", alt: "DOMS art kit", label: "Art Kit", tag: "Complete Set", className: "p8" },
];

const navLinks = [
  { label: "Products", href: "#products" },
  { label: "Art Studio", href: "#art-studio" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#why-doms" },
];

function ProductCard({ src, alt, label, tag, className }: ProductCardProps) {
  return (
    <article className={`legacy-product-card ${className}`}>
      <div className="legacy-tape">{tag}</div>
      <div className="legacy-product-inner">
        <Image src={src} alt={alt} width={220} height={220} />
        <p>{label}</p>
      </div>
    </article>
  );
}

function Shaving({ className }: { className: string }) {
  return (
    <svg className={`legacy-shaving ${className}`} width="82" height="60" viewBox="0 0 82 60" fill="none">
      <path d="M10 40C8 30 15 20 25 22C35 24 38 35 30 42C22 49 10 45 12 38" stroke="#B78232" strokeWidth="2" fill="#F8E3B0" strokeLinecap="round" />
      <path d="M42 30C39 20 49 12 57 16C65 20 63 32 56 36C49 40 39 35 42 28" stroke="#A74324" strokeWidth="2" fill="#E9C17B" strokeLinecap="round" />
      <circle cx="22" cy="52" r="3" fill="#4A4540" opacity="0.42" />
      <circle cx="36" cy="55" r="2" fill="#4A4540" opacity="0.28" />
    </svg>
  );
}

function PaintDrop({ className }: { className: string }) {
  return (
    <svg className={`legacy-paint-drop ${className}`} width="32" height="72" viewBox="0 0 32 72" fill="none">
      <ellipse cx="16" cy="9" rx="13" ry="8" />
      <path d="M11 9C10 21 9 31 11 42C13 52 13 57 12 62Q12 68 15 70Q16 72 17 69Q18 67 17 62C16 57 16 52 18 42C20 31 19 21 18 9" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section id="hero" className="legacy-hero">
      <div className="legacy-ruled-lines" />

      <header className="legacy-hero-nav">
        <a href="#" className="legacy-brand" aria-label="DOMS home">
          <span>DOMS</span>
          <small>Rang Do Duniya Ko</small>
        </a>

        <nav className="legacy-nav-pill" aria-label="Hero navigation">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#launches" className="legacy-shop-btn">
          Shop Now
        </a>
      </header>

      <div className="legacy-products-layer" aria-label="DOMS product table">
        {products.map((product) => (
          <ProductCard key={product.alt} {...product} />
        ))}
        <Shaving className="s1" />
        <Shaving className="s2" />
        <PaintDrop className="d1" />
        <PaintDrop className="d2" />
        <PaintDrop className="d3" />
      </div>

      <div className="legacy-notebook-card">
        <div className="legacy-spine" />
        <span className="legacy-hole h1" />
        <span className="legacy-hole h2" />
        <span className="legacy-hole h3" />

        <div className="legacy-card-content">
          <div className="legacy-badge">
            <span />
            India&apos;s #1 Brand Since 1974
          </div>

          <h1>
            <span>Rang Do</span>
            Duniya Ko
          </h1>
          <div className="legacy-script">Creatively</div>
          <p>
            Premium stationery trusted by <strong>10 Crore+</strong> students
            and artists across India and the world.
          </p>

          <div className="legacy-actions">
            <a href="#products" className="legacy-primary">
              Explore Products
            </a>
            <a href="#art-studio" className="legacy-secondary">
              Try Art Studio
            </a>
          </div>

          <div className="legacy-stats">
            {[
              ["50+", "Years"],
              ["300+", "Products"],
              ["40+", "Countries"],
            ].map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="legacy-scroll">Scroll</div>
    </section>
  );
}
