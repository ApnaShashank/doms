"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, TouchEvent } from "react";

const palette = [
  "#A74324",
  "#743037",
  "#244B3B",
  "#273C59",
  "#A9782D",
  "#5B4636",
  "#171412",
  "#6B6258",
];

const tools = ["brush", "pencil", "eraser"] as const;

const features = [
  {
    title: "Refined Palette",
    desc: "A quieter DOMS-inspired color set keeps the studio useful while matching the premium visual direction.",
  },
  {
    title: "Instant Tool Switching",
    desc: "Brush, pencil, and eraser controls are compact, visible, and simple enough for a student to use immediately.",
  },
  {
    title: "Download Artwork",
    desc: "The canvas exports a PNG so visitors leave with something they made, not just a product impression.",
  },
];

function paintBaseCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#FFFDF7";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#E4D8C9";
  ctx.lineWidth = 1;

  for (let y = 40; y < canvas.height; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#C8B29C";
  ctx.beginPath();
  ctx.moveTo(64, 0);
  ctx.lineTo(64, canvas.height);
  ctx.stroke();

  ctx.fillStyle = "#AFA396";
  ctx.font = "700 22px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Make your first mark", canvas.width / 2, canvas.height / 2);
  ctx.textAlign = "left";
}

export default function ArtStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const [activeColor, setActiveColor] = useState(palette[0]);
  const [brushSize, setBrushSize] = useState(7);
  const [tool, setTool] = useState<(typeof tools)[number]>("brush");

  useEffect(() => {
    if (canvasRef.current) paintBaseCanvas(canvasRef.current);
  }, []);

  const getPos = (event: MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ("touches" in event) {
      return {
        x: (event.touches[0].clientX - rect.left) * scaleX,
        y: (event.touches[0].clientY - rect.top) * scaleY,
      };
    }

    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  };

  const startDraw = (event: MouseEvent | TouchEvent) => {
    event.preventDefault();
    drawing.current = true;
    lastPos.current = getPos(event);
  };

  const draw = (event: MouseEvent | TouchEvent) => {
    if (!drawing.current) return;
    event.preventDefault();

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const pos = getPos(event);
    const last = lastPos.current || pos;

    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = tool === "eraser" ? "#FFFDF7" : activeColor;
    ctx.lineWidth = tool === "eraser" ? brushSize * 3 : brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = tool === "pencil" ? 0.48 : 1;
    ctx.stroke();
    ctx.globalAlpha = 1;

    lastPos.current = pos;
  };

  const stopDraw = () => {
    drawing.current = false;
    lastPos.current = null;
  };

  const clearCanvas = () => {
    if (canvasRef.current) paintBaseCanvas(canvasRef.current);
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "doms-studio-artwork.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section id="art-studio" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Interactive Studio</span>
            <h2 className="section-heading small">A quieter place to create.</h2>
          </div>
          <p className="section-copy">
            The drawing board remains playful, but the controls have been
            tightened into a clean tool tray so it feels like part of a premium
            product experience.
          </p>
        </div>

        <div className="studio-grid">
          <div className="canvas-shell">
            <canvas
              ref={canvasRef}
              id="drawing-canvas"
              width={620}
              height={440}
              onMouseDown={startDraw}
              onMouseMove={draw}
              onMouseUp={stopDraw}
              onMouseLeave={stopDraw}
              onTouchStart={startDraw}
              onTouchMove={draw}
              onTouchEnd={stopDraw}
            />

            <div className="canvas-controls" aria-label="Drawing tools">
              {tools.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`canvas-tool-btn ${tool === item ? "active" : ""}`}
                  onClick={() => setTool(item)}
                >
                  {item}
                </button>
              ))}

              <label className="tag" htmlFor="brush-size">
                Size
              </label>
              <input
                id="brush-size"
                className="size-slider"
                type="range"
                min={2}
                max={34}
                value={brushSize}
                onChange={(event) => setBrushSize(Number(event.target.value))}
              />
            </div>

            <div className="color-palette" aria-label="Color palette">
              {palette.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Use color ${color}`}
                  className={`color-swatch ${activeColor === color ? "active" : ""}`}
                  style={{ background: color }}
                  onClick={() => setActiveColor(color)}
                />
              ))}
            </div>

            <div className="canvas-actions">
              <button type="button" className="canvas-tool-btn" onClick={clearCanvas}>
                Clear
              </button>
              <button type="button" className="btn terracotta" onClick={downloadCanvas}>
                Download PNG
              </button>
            </div>
          </div>

          <div className="studio-panel">
            {features.map((feature) => (
              <article className="studio-card" key={feature.title}>
                <strong>{feature.title}</strong>
                <p>{feature.desc}</p>
              </article>
            ))}

            <article className="studio-card">
              <span className="eyebrow-script">Try a quick brief</span>
              <p>
                Sketch a monogram, build a two-color pattern, or use the eraser
                as negative space. Small prompts make this section feel alive
                without turning it into a toy.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
