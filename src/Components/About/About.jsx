import { useState, useEffect, useRef } from "react";
import "./About.css";

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "10K+", label: "Products Available" },
  { value: "15+",  label: "Years Experience" },
  { value: "99%",  label: "Satisfaction Rate" },
];

const team = [
  {
    name: "James Carter",
    role: "CEO & Founder",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85&fit=crop",
  },
  {
    name: "Sarah Mitchell",
    role: "Head of Product",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=85&fit=crop",
  },
  {
    name: "David Nguyen",
    role: "Lead Developer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=85&fit=crop",
  },
  {
    name: "Amara Osei",
    role: "Customer Success",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=85&fit=crop",
  },
];

const values = [
  { icon: "🏆", title: "Quality First",    desc: "Every product is carefully selected and tested to meet our high quality standards." },
  { icon: "🚀", title: "Fast Delivery",    desc: "We ship worldwide with express delivery options and real-time order tracking." },
  { icon: "🔒", title: "Secure Shopping",  desc: "Your data is protected with bank-level SSL encryption and secure payment gateways." },
  { icon: "💬", title: "24/7 Support",     desc: "Our dedicated support team is always here to help you with anything you need." },
  { icon: "♻️", title: "Sustainability",   desc: "We're committed to eco-friendly packaging and responsible supply chain practices." },
  { icon: "💎", title: "Best Prices",      desc: "We offer competitive pricing with regular deals and exclusive member discounts." },
];

/* ── Animated Counter ── */
function Counter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const num = parseInt(target.replace(/\D/g, ""));
    const suffix = target.replace(/[0-9]/g, "");

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.ceil(num / 60);
        const timer = setInterval(() => {
          start += step;
          if (start >= num) { setCount(num); clearInterval(timer); }
          else setCount(start);
        }, 30);
      }
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const num = parseInt(target.replace(/\D/g, ""));
  const suffix = target.replace(/[0-9]/g, "");
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function About() {
  return (
    <div className="about-page">

      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="hero-bg-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
        <div className="about-container hero-content">
          <div className="hero-text">
            <span className="hero-eyebrow">About Us</span>
            <h1 className="hero-title">
              We Bring the Best <br />
              <span className="hero-accent">Products to You</span>
            </h1>
            <p className="hero-desc">
              Reda Online Store was founded with a simple mission — make premium tech, accessories,
              and lifestyle products accessible to everyone, everywhere.
            </p>
            <div className="hero-btns">
              <button className="btn-primary">Shop Now</button>
              <button className="btn-outline">Contact Us</button>
            </div>
          </div>
          <div className="hero-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&q=85&fit=crop"
              alt="About Reda Store"
              className="hero-img"
            />
            <div className="hero-img-badge">
              <span className="badge-num">50K+</span>
              <span className="badge-text">Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="about-stats">
        <div className="about-container stats-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-value">
                <Counter target={s.value} />
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ── */}
      <section className="about-story">
        <div className="about-container story-grid">
          <div className="story-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=85&fit=crop"
              alt="Our Story"
            />
            <div className="story-img-tag">Est. 2009</div>
          </div>
          <div className="story-text">
            <span className="section-eyebrow">Our Story</span>
            <h2 className="section-title">From a Small Shop to a Global Store</h2>
            <p>
              What started as a small electronics shop in 2009 has grown into one of the region's
              most trusted online retail destinations. We started with a handful of smartphones
              and a big dream — to give every customer access to the best products at fair prices.
            </p>
            <p>
              Today, Reda Online Store carries over 10,000 products across smartphones, laptops,
              tablets, accessories, sports equipment, and fashion — all backed by our commitment
              to quality, fast shipping, and outstanding customer support.
            </p>
            <div className="story-tags">
              <span className="tag">📦 Free Returns</span>
              <span className="tag">⚡ Fast Shipping</span>
              <span className="tag">✅ Verified Products</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="about-values">
        <div className="about-container">
          <div className="section-header">
            <span className="section-eyebrow">Why Choose Us</span>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className="values-grid">
            {values.map((v) => (
              <div className="value-card" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="about-team">
        <div className="about-container">
          <div className="section-header">
            <span className="section-eyebrow">The People</span>
            <h2 className="section-title">Meet Our Team</h2>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-img-wrap">
                  <img src={member.img} alt={member.name}
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=85&fit=crop"; }}
                  />
                  <div className="team-overlay">
                    <div className="team-socials">
                      <a href="#" className="social-btn">in</a>
                      <a href="#" className="social-btn">𝕏</a>
                    </div>
                  </div>
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="about-container cta-inner">
          <h2 className="cta-title">Ready to Start Shopping?</h2>
          <p className="cta-desc">Join over 50,000 satisfied customers and discover your next favorite product today.</p>
          <button className="btn-primary btn-large">Explore Products →</button>
        </div>
      </section>

    </div>
  );
}