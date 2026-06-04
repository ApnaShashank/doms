"use client";
import { useEffect, useRef } from "react";

// Flat brand color palette.
const COLORS = [
  "#C94B1A", // primary terracotta
  "#2A5C45", // forest green
  "#C47B0A", // warm amber
  "#2059A0", // steel blue
  "#A81B1B", // deep red
  "#5B2D8E", // muted purple
  "#1A6B6B", // dark teal
];

export default function CustomCursor() {
  const pencilRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const colorIdxRef = useRef(0);

  useEffect(() => {
    let trailTimeout: ReturnType<typeof setTimeout>;

    const move = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      posRef.current = { x, y };

      if (pencilRef.current) {
        pencilRef.current.style.left = x + "px";
        pencilRef.current.style.top = y + "px";
      }
      if (dotRef.current) {
        dotRef.current.style.left = x + "px";
        dotRef.current.style.top = y + "px";
      }

      // Paint trail dot using flat brand colors
      clearTimeout(trailTimeout);
      trailTimeout = setTimeout(() => {
        const dot = document.createElement("div");
        const size = Math.random() * 8 + 4;
        const color = COLORS[colorIdxRef.current % COLORS.length];
        colorIdxRef.current++;
        dot.className = "trail-dot";
        dot.style.cssText = `
          left:${x}px;top:${y}px;
          width:${size}px;height:${size}px;
          background:${color};
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
        `;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 700);
      }, 16);
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      clearTimeout(trailTimeout);
    };
  }, []);

  return (
    <>
      {/* Pencil SVG cursor with clean flat colors */}
      <div ref={pencilRef} className="cursor-pencil">
        <svg
          width="38" height="38" viewBox="0 0 38 38"
          fill="none" xmlns="http://www.w3.org/2000/svg"
        >
          {/* Pencil body - Solid Amber color */}
          <rect
            x="10" y="2" width="10" height="24"
            rx="2"
            fill="#C47B0A"
          />
          {/* Pencil tip (sharpened wood) */}
          <polygon
            points="10,26 20,26 15,34"
            fill="#F6F1EA"
          />
          {/* Pencil tip lead */}
          <polygon
            points="13,30 17,30 15,34"
            fill="#1C1917"
          />
          {/* Eraser - Solid Muted Brick Red */}
          <rect
            x="10" y="0" width="10" height="5"
            rx="1"
            fill="#A81B1B"
          />
          {/* Eraser metal band - Solid Steel Blue */}
          <rect x="10" y="4.5" width="10" height="1.5" fill="#2059A0" />
          {/* Shine - Solid warm off-white overlay */}
          <rect x="12" y="7" width="2" height="14" rx="1" fill="rgba(254,252,248,0.4)" />
        </svg>
      </div>
      {/* Small dot (tip indicator) */}
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
