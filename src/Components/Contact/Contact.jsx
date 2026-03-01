import { useState, useEffect, useRef } from "react";
import "./Contact.css";

const contactInfo = [
  { icon: "📍", title: "Our Address",   lines: ["123 Store Street", "Cairo, Egypt"],               color: "#1a8cff" },
  { icon: "📞", title: "Phone",         lines: ["+20 127 421 508", "+20 127 421 508"],            color: "#10b981" },
  { icon: "✉️", title: "Email",         lines: ["support@redastore.com", "sales@redastore.com"],    color: "#f59e0b" },
  { icon: "🕐", title: "Working Hours", lines: ["Mon–Fri: 9 AM – 8 PM", "Sat–Sun: 10 AM – 6 PM"], color: "#8b5cf6" },
];

const faqs = [
  { q: "How long does shipping take?",   a: "Standard shipping takes 3–5 business days. Express shipping arrives within 1–2 business days." },
  { q: "What is your return policy?",   a: "We offer a 30-day hassle-free return policy. Items must be in original condition and packaging." },
  { q: "Do you ship internationally?",  a: "Yes! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by destination." },
  { q: "How can I track my order?",     a: "Once your order ships, you'll receive a tracking number via email. You can also track it in your account dashboard." },
];

/* ── Scroll Reveal Hook ── */
function useReveal(delay = 0) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── FAQ Item ── */
function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(false);
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`faq-item ${open ? "open" : ""} ${visible ? "revealed" : ""}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => setOpen((o) => !o)}
    >
      <div className="faq-q">
        <span>{faq.q}</span>
        <span className={`faq-icon ${open ? "rotated" : ""}`}>+</span>
      </div>
      <div className={`faq-a-wrap ${open ? "open" : ""}`}>
        <p className="faq-a">{faq.a}</p>
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm]       = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [heroRef, heroVisible] = useReveal();
  const [cardsRef, cardsVisible] = useReveal();
  const [formRef, formVisible]   = useReveal();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); setForm({ name: "", email: "", subject: "", message: "" }); }, 1600);
  };

  return (
    <div className="contact-page">

      {/* ══ HERO ══ */}
      <header className="contact-hero">
        <div className="hero-orb o1" /><div className="hero-orb o2" /><div className="hero-orb o3" />
        <div ref={heroRef} className={`c-container hero-inner ${heroVisible ? "revealed" : ""}`}>
          <span className="hero-eyebrow">📬 Contact Us</span>
          <h1 className="hero-title">We'd Love to <span className="hero-accent">Hear From You</span></h1>
          <p className="hero-subtitle">
            Have a question, feedback, or need help with an order?<br />
            Our team is ready to help — reach out anytime.
          </p>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f8fbff" />
          </svg>
        </div>
      </header>

      <div className="c-container contact-body">

        {/* ══ INFO CARDS ══ */}
        <div ref={cardsRef} className={`info-cards ${cardsVisible ? "revealed" : ""}`}>
          {contactInfo.map((item, i) => (
            <div
              className="info-card"
              key={item.title}
              style={{ "--card-color": item.color, animationDelay: `${i * 0.1}s` }}
            >
              <div className="info-icon-wrap">
                <span className="info-icon">{item.icon}</span>
              </div>
              <h3 className="info-title">{item.title}</h3>
              {item.lines.map((l) => <p className="info-line" key={l}>{l}</p>)}
            </div>
          ))}
        </div>

        {/* ══ FORM + MAP ══ */}
        <div ref={formRef} className={`main-grid ${formVisible ? "revealed" : ""}`}>

          {/* Form */}
          <div className="form-card">
            <div className="form-card-header">
              <h2 className="form-title">Send a Message</h2>
              <p className="form-sub">We'll get back to you within 24 hours.</p>
            </div>

            {sent ? (
              <div className="success-box">
                <div className="success-check">✓</div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll reply to your email shortly.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="field">
                    <label>Full Name <span>*</span></label>
                    <input type="text" name="name" required placeholder="John Doe" value={form.name} onChange={handleChange} />
                  </div>
                  <div className="field">
                    <label>Email <span>*</span></label>
                    <input type="email" name="email" required placeholder="john@example.com" value={form.email} onChange={handleChange} />
                  </div>
                </div>

                <div className="field">
                  <label>Subject <span>*</span></label>
                  <select name="subject" required value={form.subject} onChange={handleChange}>
                    <option value="">Select a subject...</option>
                    <option>Order Issue</option>
                    <option>Return & Refund</option>
                    <option>Product Inquiry</option>
                    <option>Shipping</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="field">
                  <label>Message <span>*</span></label>
                  <textarea name="message" required rows={5} placeholder="Write your message here..." value={form.message} onChange={handleChange} />
                </div>

                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading
                    ? <><span className="spinner" /> Sending...</>
                    : <>Send Message <span className="submit-arrow">→</span></>
                  }
                </button>
              </form>
            )}
          </div>

          {/* Map + Socials */}
          <div className="side-col">
            <div className="map-card">
              <h2 className="form-title">Find Us</h2>
              <p className="form-sub">Visit our store in Cairo, Egypt.</p>
              <div className="map-frame">
                <iframe
                  title="Reda Store"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110502.4!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145841ef14a24f67%3A0x1e72c2ca4fb94a7c!2sCairo%2C%20Egypt!5e0!3m2!1sen!2seg!4v1700000000000"
                  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="social-card">
              <h3 className="social-title">Follow Us</h3>
              <div className="socials-grid">
                {[
                  { name: "Facebook",  icon: "f",  color: "#1877f2" },
                  { name: "Instagram", icon: "📸", color: "#e1306c" },
                  { name: "Twitter X", icon: "𝕏",  color: "#000"    },
                  { name: "YouTube",   icon: "▶",  color: "#ff0000" },
                ].map((s) => (
                  <a key={s.name} href="#" className="social-tile" style={{ "--sc": s.color }}>
                    <span className="s-icon">{s.icon}</span>
                    <span className="s-name">{s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ══ FAQ ══ */}
        <section className="faq-section">
          <div className="faq-head">
            <span className="hero-eyebrow" style={{ background: "#e8f3ff", color: "#1a8cff" }}>FAQ</span>
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <p className="faq-sub">Quick answers to the most common questions.</p>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => <FaqItem key={f.q} faq={f} index={i} />)}
          </div>
        </section>

      </div>
    </div>
  );
}