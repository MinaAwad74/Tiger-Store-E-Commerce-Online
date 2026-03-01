import "./Footer.css";

const footerLinks = {
  "Quick Links": ["Home", "About", "Blog", "Contact"],
  "Categories": ["Smartphones", "Laptops", "Tablets", "Accessories", "Sunglasses", "Sports"],
  "Customer Service": ["My Account", "Track Order", "Returns & Refunds", "FAQ", "Support"],
};

const socials = [
  { label: "f",  href: "#", title: "Facebook" },
  { label: "in", href: "#", title: "Instagram" },
  { label: "𝕏",  href: "#", title: "Twitter / X" },
  { label: "▶",  href: "#", title: "YouTube" },
];

const payments = ["💳 Visa", "💳 Mastercard", "🅿️ PayPal", "🍎 Apple Pay", "🤖 Google Pay"];

export default function Footer() {
  return (
    <footer className="footer">

      {/* ── Newsletter Banner ── */}
      <div className="footer-newsletter">
        <div className="footer-container newsletter-inner">
          <div className="newsletter-text">
            <h3 className="newsletter-title">Subscribe to Our Newsletter</h3>
            <p className="newsletter-sub">Get the latest deals and new arrivals straight to your inbox.</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address..." className="newsletter-input" />
            <button className="newsletter-btn">Subscribe</button>
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="footer-main">
        <div className="footer-container footer-grid">

          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">🛍️</span>
              <div>
                <span className="logo-name">Tiger</span>
                <span className="logo-tagline">Online Store</span>
              </div>
            </div>
            <p className="brand-desc">
              Your one-stop destination for premium tech, accessories, fashion and sports gear.
              Quality products, unbeatable prices, fast delivery.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a key={s.title} href={s.href} title={s.title} className="social-icon">{s.label}</a>
              ))}
            </div>
            <div className="footer-contact-info">
              <div className="contact-row">📍 123 Store Street, Cairo, Egypt</div>
              <div className="contact-row">📞 +20 127 042 1508</div>
              <div className="contact-row">✉️ support@Tigerstore.com</div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div className="footer-col" key={title}>
              <h4 className="footer-col-title">{title}</h4>
              <ul className="footer-col-list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* App Download Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Download App</h4>
            <p className="app-desc">Shop on the go with our mobile app.</p>
            <a href="#" className="app-btn">
              <span className="app-icon">🍎</span>
              <div>
                <span className="app-sub">Download on the</span>
                <span className="app-name">App Store</span>
              </div>
            </a>
            <a href="#" className="app-btn">
              <span className="app-icon">🤖</span>
              <div>
                <span className="app-sub">Get it on</span>
                <span className="app-name">Google Play</span>
              </div>
            </a>
          </div>

        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <div className="footer-container bottom-inner">
          <p className="copyright">© {new Date().getFullYear()} Tiger Online Store. All rights reserved.</p>
          <div className="payment-methods">
            {payments.map((p) => (
              <span className="payment-badge" key={p}>{p}</span>
            ))}
          </div>
          <div className="bottom-links">
            <a href="#" className="bottom-link">Privacy Policy</a>
            <a href="#" className="bottom-link">Terms of Service</a>
          </div>
        </div>
      </div>

    </footer>
  );
}