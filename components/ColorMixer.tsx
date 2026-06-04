"use client";

import { useState } from "react";

interface DOMSColor {
  name: string;
  hex: string;
}

const domsBrandColors: DOMSColor[] = [
  { name: "Terracotta", hex: "#A74324" },
  { name: "Wine Red", hex: "#743037" },
  { name: "Forest Green", hex: "#244B3B" },
  { name: "Indigo Blue", hex: "#273C59" },
  { name: "Brass Gold", hex: "#A9782D" },
  { name: "Ink Black", hex: "#171412" },
  { name: "Paper Warm", hex: "#EFE4D4" },
  { name: "Studio Cream", hex: "#FBF6ED" },
];

// Helper to convert hex to RGB
function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 167, g: 67, b: 36 }; // Terracotta default
}

// Helper to convert RGB to Hex
function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
      .toUpperCase()
  );
}

// Helper to convert RGB to HSL
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export default function ColorMixer() {
  const [r, setR] = useState(167);
  const [g, setG] = useState(67);
  const [b, setB] = useState(36);
  const [savedSwatches, setSavedSwatches] = useState<string[]>([
    "#A74324",
    "#244B3B",
    "#273C59",
  ]);
  const [copiedText, setCopiedText] = useState(false);

  const hexColor = rgbToHex(r, g, b);
  const hslColor = rgbToHsl(r, g, b);

  const handleCopy = () => {
    navigator.clipboard.writeText(hexColor);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleSaveSwatch = () => {
    if (!savedSwatches.includes(hexColor)) {
      setSavedSwatches((prev) => [hexColor, ...prev].slice(0, 10)); // max 10 swatches
    }
  };

  const handleClearSwatches = () => {
    setSavedSwatches([]);
  };

  const selectColor = (hex: string) => {
    const rgb = hexToRgb(hex);
    setR(rgb.r);
    setG(rgb.g);
    setB(rgb.b);
  };

  return (
    <section id="color-mixer" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Interactive Palette</span>
            <h2 className="section-heading small">DOMS Color Lab & Mixer</h2>
          </div>
          <p className="section-copy">
            Mix and match colors to create custom palettes for your next art project.
            Inspired by high-end design generators, copy HEX codes instantly or save
            swatches directly to your workspace.
          </p>
        </div>

        <div className="mixer-grid">
          {/* Controls */}
          <div className="mixer-card controls-card">
            <h3 className="mixer-section-title">Mix Channels</h3>

            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-name">Red</span>
                <span className="slider-value color-red">{r}</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={r}
                onChange={(e) => setR(Number(e.target.value))}
                className="mixer-slider red-slider"
                aria-label="Red channel slider"
              />
            </div>

            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-name">Green</span>
                <span className="slider-value color-green">{g}</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={g}
                onChange={(e) => setG(Number(e.target.value))}
                className="mixer-slider green-slider"
                aria-label="Green channel slider"
              />
            </div>

            <div className="slider-group">
              <div className="slider-label-row">
                <span className="slider-name">Blue</span>
                <span className="slider-value color-blue">{b}</span>
              </div>
              <input
                type="range"
                min="0"
                max="255"
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="mixer-slider blue-slider"
                aria-label="Blue channel slider"
              />
            </div>

            <div className="preset-colors-section">
              <h4 className="preset-title">Brand Presets</h4>
              <div className="preset-grid">
                {domsBrandColors.map((color) => (
                  <button
                    key={color.hex}
                    type="button"
                    className="preset-swatch-btn"
                    onClick={() => selectColor(color.hex)}
                    style={{
                      border: hexColor === color.hex ? "2px solid #171412" : "1px solid var(--line)",
                    }}
                  >
                    <span
                      className="preset-color-dot"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="preset-color-name">{color.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="mixer-card preview-card">
            <div
              className="color-preview-box"
              style={{ backgroundColor: hexColor }}
            >
              <div className="preview-label">Live Preview</div>
            </div>

            <div className="color-details">
              <div className="detail-row">
                <span className="detail-label">HEX</span>
                <div className="detail-copy-wrap">
                  <span className="detail-value font-mono">{hexColor}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="icon-btn"
                    aria-label="Copy hex code"
                  >
                    {copiedText ? (
                      <span className="copied-tooltip">Copied!</span>
                    ) : null}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="9"
                        y="9"
                        width="13"
                        height="13"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  </button>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-label">RGB</span>
                <span className="detail-value font-mono">
                  rgb({r}, {g}, {b})
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">HSL</span>
                <span className="detail-value font-mono">
                  hsl({hslColor.h}°, {hslColor.s}%, {hslColor.l}%)
                </span>
              </div>
            </div>

            <div className="mixer-actions">
              <button
                type="button"
                className="btn terracotta w-full"
                onClick={handleSaveSwatch}
              >
                Save Swatch
              </button>
            </div>
          </div>

          {/* Saved Swatches */}
          <div className="mixer-card swatches-card">
            <div className="swatches-header">
              <h3 className="mixer-section-title">My Saved Swatches</h3>
              {savedSwatches.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearSwatches}
                  className="clear-swatches-btn"
                >
                  Clear All
                </button>
              )}
            </div>

            {savedSwatches.length > 0 ? (
              <div className="saved-swatches-grid">
                {savedSwatches.map((hex, idx) => (
                  <div key={`${hex}-${idx}`} className="saved-swatch-item">
                    <button
                      type="button"
                      className="swatch-color-box"
                      style={{ backgroundColor: hex }}
                      onClick={() => selectColor(hex)}
                      aria-label={`Select saved color ${hex}`}
                    />
                    <span className="swatch-hex">{hex}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-swatches">
                <p>No swatches saved yet. Click &quot;Save Swatch&quot; above to store your mixed colors.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
