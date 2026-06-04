"use client";

import { useState } from "react";

interface ProductSpec {
  id: string;
  name: string;
  category: string;
  pigmentType: string;
  targetUser: string;
  blendability: string;
  gripBuild: string;
  usp: string;
  priceRange: string;
}

const productsData: ProductSpec[] = [
  {
    id: "brush-pens",
    name: "Studio Brush Pens",
    category: "Calligraphy & Ink",
    pigmentType: "Water-based Dye Ink",
    targetUser: "Design Students & Lettering Artists",
    blendability: "High (blends with water/blender)",
    gripBuild: "Round barrel, flexible nylon brush tip",
    usp: "Dual-purpose utility for fine strokes & broad fills",
    priceRange: "₹250 - ₹450",
  },
  {
    id: "triangular-pencils",
    name: "Groove Pencils",
    category: "Graphite & Sketching",
    pigmentType: "HB / 2B Premium Graphite",
    targetUser: "School Children & Illustrators",
    blendability: "Low (standard smudge/shading)",
    gripBuild: "Ergonomic triangular grip with non-slip grooves",
    usp: "Encourages correct grip, reduces finger fatigue",
    priceRange: "₹100 - ₹180",
  },
  {
    id: "oil-pastels",
    name: "Deluxe Oil Pastels",
    category: "Dry Media",
    pigmentType: "Soft Wax & Rich Pigments",
    targetUser: "Hobbyists & Art Learners",
    blendability: "Excellent (oil/scraper blendable)",
    gripBuild: "Thick round crayons with protective paper wrap",
    usp: "Super smooth laydown, scratch art capabilities",
    priceRange: "₹150 - ₹300",
  },
  {
    id: "watercolors",
    name: "Professional Watercolors",
    category: "Wet Media",
    pigmentType: "High-grade Organic Pigments",
    targetUser: "Water Artists & Fine Illustrators",
    blendability: "Exceptional (full water solubility)",
    gripBuild: "Solid paint pans inside dynamic pocket palette",
    usp: "Intense pigment loading, pure color transparency",
    priceRange: "₹350 - ₹600",
  },
];

export default function ProductComparison() {
  const [prodAId, setProdAId] = useState<string>(productsData[0].id);
  const [prodBId, setProdBId] = useState<string>(productsData[3].id);

  const prodA = productsData.find((p) => p.id === prodAId) || productsData[0];
  const prodB = productsData.find((p) => p.id === prodBId) || productsData[3];

  const specRows = [
    { label: "Category", key: "category" as keyof ProductSpec },
    { label: "Pigment Composition", key: "pigmentType" as keyof ProductSpec },
    { label: "Target Audience", key: "targetUser" as keyof ProductSpec },
    { label: "Blendability", key: "blendability" as keyof ProductSpec },
    { label: "Grip & Build", key: "gripBuild" as keyof ProductSpec },
    { label: "Unique Feature", key: "usp" as keyof ProductSpec },
    { label: "Price Range", key: "priceRange" as keyof ProductSpec },
  ];

  return (
    <section id="comparison" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Product Guide</span>
            <h2 className="section-heading small">Compare Art Supplies</h2>
          </div>
          <p className="section-copy">
            Can&apos;t decide between drawing mediums or paint sets? Compare the
            specifications, blend properties, and pricing of DOMS signature
            ranges.
          </p>
        </div>

        <div className="comparison-card">
          <div className="comparison-selectors">
            <div className="selector-group">
              <label htmlFor="select-product-a">Select Product A</label>
              <select
                id="select-product-a"
                value={prodAId}
                onChange={(e) => setProdAId(e.target.value)}
                className="comparison-select"
              >
                {productsData.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="comparison-vs">VS</div>

            <div className="selector-group">
              <label htmlFor="select-product-b">Select Product B</label>
              <select
                id="select-product-b"
                value={prodBId}
                onChange={(e) => setProdBId(e.target.value)}
                className="comparison-select"
              >
                {productsData.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th className="column-label">Specification</th>
                  <th className="column-product product-a">{prodA.name}</th>
                  <th className="column-product product-b">{prodB.name}</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((row) => (
                  <tr key={row.label}>
                    <td className="row-spec-label">{row.label}</td>
                    <td className="row-spec-value">{prodA[row.key]}</td>
                    <td className="row-spec-value">{prodB[row.key]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
