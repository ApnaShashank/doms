"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

const launchDate = new Date("2026-07-01T10:00:00+05:30");

function useCountdown(targetDate: Date) {
  const calculate = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };

  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    setTime(calculate());
    const id = window.setInterval(() => setTime(calculate()), 1000);
    return () => window.clearInterval(id);
  }, [targetDate]);

  return time;
}

export default function NewLaunches() {
  const { d, h, m, s } = useCountdown(launchDate);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNotify = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section id="launches" className="section">
      <div className="container">
        <div className="launches-inner">
          <div>
            <span className="section-kicker">Next Drop</span>
            <h2 className="section-heading small">
              Studio Collection 2026.
            </h2>
            <p className="section-copy">
              A complete creative bundle with pencils, brush pens, watercolor,
              pastels, sketch paper, and a compact carrying case. Built as a
              premium starter kit for serious young makers.
            </p>

            <div className="countdown-grid" aria-label="Launch countdown">
              {[
                { value: d, label: "Days" },
                { value: h, label: "Hours" },
                { value: m, label: "Mins" },
                { value: s, label: "Secs" },
              ].map((item) => (
                <div key={item.label} className="countdown-item">
                  <div className="countdown-value">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="countdown-label">{item.label}</div>
                </div>
              ))}
            </div>

            {!submitted ? (
              <form className="notify-form" onSubmit={handleNotify}>
                <input
                  type="email"
                  className="notify-input"
                  placeholder="Email for early access"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <button type="submit" className="btn terracotta">
                  Notify Me
                </button>
              </form>
            ) : (
              <div className="form-success">
                You are on the early-access list. We will notify you when the
                Studio Collection opens.
              </div>
            )}

            <div className="launch-tags">
              {["120 colors", "Premium brushes", "Sketch pad", "Carry case"].map(
                (tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="launch-visual">
            <Image
              src="/images/image8.png"
              alt="DOMS Studio Collection 2026"
              width={680}
              height={520}
              className="launches-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
