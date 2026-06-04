"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Products", href: "#products" },
  { label: "Studio", href: "#art-studio" },
  { label: "Gallery", href: "#gallery" },
  { label: "Launch", href: "#launches" },
];
const productLinks = ["Pencils", "Brush Pens", "Oil Pastels", "Watercolors", "Geometry", "Erasers"];
const supportLinks = ["Contact", "Wholesale", "Careers", "Returns", "FAQs"];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSent(true);
  };

  return (
    <footer id="footer">
      <div className="container">
        <h2 className="footer-cta">
          Make the page.
          <span>Then make another.</span>
        </h2>

        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">DOMS</div>
            <p className="footer-brand-desc">
              A premium creative stationery system for students, artists, and
              everyday makers. Built with practical tools, refined color, and a
              deep respect for the first mark.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Explore</div>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Products</div>
            <ul className="footer-links">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#products">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Stay Updated</div>
            {!sent ? (
              <form className="footer-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  className="footer-input"
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <button type="submit" className="btn terracotta">
                  Subscribe
                </button>
              </form>
            ) : (
              <p className="footer-brand-desc">
                Thanks. You are on the DOMS update list.
              </p>
            )}

            <ul className="footer-links" style={{ marginTop: 22 }}>
              {supportLinks.map((link) => (
                <li key={link}>
                  <a href="#footer">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright 2026 DOMS Industries Ltd. Concept storefront UI.</p>
          <div className="footer-bottom-links">
            <a href="#footer">Privacy</a>
            <a href="#footer">Terms</a>
            <a href="#footer">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
