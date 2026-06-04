const testimonials = [
  {
    quote:
      "The brush pens have the control I need for lettering, but the color still feels alive on the page.",
    name: "Priya Sharma",
    role: "Art Student, Mumbai",
    product: "Brush Pen Duo Set",
  },
  {
    quote:
      "The triangular pencils are the only ones my daughter uses without tiring. The grip is quietly excellent.",
    name: "Rahul Verma",
    role: "Parent, Delhi",
    product: "Triangular Pencils",
  },
  {
    quote:
      "The oil pastels blend with the softness I expect from a studio set, but they are still practical for classes.",
    name: "Kavitha Nair",
    role: "Illustrator, Bengaluru",
    product: "Oil Pastel Deluxe 48",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-row">
          <div>
            <span className="section-kicker">In Use</span>
            <h2 className="section-heading small">
              A product story told in human detail.
            </h2>
          </div>
          <p className="section-copy">
            The testimonial cards now read like editorial pull quotes: fewer
            decorations, stronger typography, and clearer evidence of what each
            product does well.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>

              <div className="testimonial-author">
                <div>
                  <div className="testimonial-name">{testimonial.name}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
                <div className="testimonial-product">{testimonial.product}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
