"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    id: "q1",
    question: "Are DOMS pencils and stationery non-toxic and safe for kids?",
    answer: "Yes, absolutely. All DOMS products are manufactured under strict quality standards and conform to global safety criteria, including EN 71-3 (European safety standards) and ASTM D-4236 (US standards), ensuring they are completely non-toxic and child-safe.",
  },
  {
    id: "q2",
    question: "What is the difference between DOMS student and professional watercolors?",
    answer: "Student watercolors are formulated for ease of wash, quick drying, and vibrant colors that are easy to blend for classroom assignments. The professional ranges contain higher pigment concentration, superior lightfastness (fade-resistance), and professional-grade binder for fine art painting.",
  },
  {
    id: "q3",
    question: "How do I maintain and care for the brush pen tips?",
    answer: "Our brush pens feature durable, flexible nylon tips that return to shape after pressure. To maximize their life, always recap them tightly after use to prevent drying, store them horizontally, and avoid using them on rough, abrasive surfaces which can fray the tips.",
  },
  {
    id: "q4",
    question: "Do you offer international shipping or distributor partnerships?",
    answer: "Yes, DOMS exports to over 40 countries worldwide. For corporate orders, wholesale inquiries, or international dealership networks, you can contact our export division directly through our global business portal on our website.",
  },
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">Frequently Asked</span>
            <h2 className="section-heading small">Questions & Answers</h2>
          </div>
          <p className="section-copy">
            Everything you need to know about our premium stationery range, safety
            standards, and maintenance tips for creative tools.
          </p>
        </div>

        <div className="accordion-wrapper">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`accordion-item ${isOpen ? "open" : ""}`}
                id={`faq-item-${item.id}`}
              >
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                >
                  <span className="accordion-title">{item.question}</span>
                  <svg
                    className="accordion-icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>

                <div
                  id={`faq-panel-${item.id}`}
                  className="accordion-content"
                  role="region"
                  aria-labelledby={`faq-item-${item.id}`}
                >
                  <div className="accordion-content-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
