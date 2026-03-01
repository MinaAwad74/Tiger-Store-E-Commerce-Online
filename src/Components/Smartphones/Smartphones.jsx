import { useState, useEffect, useRef } from "react";
import "./Smartphones.css";

const phones = [
  {
    id: 1, name: "iPhone 6", price: 299.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=85&fit=crop",
    brand: "Apple", storage: "64 GB", ram: "2 GB", screen: "4.7 inch", battery: "1810 mAh",
    desc: "The sixth generation iPhone with an elegant aluminum design and a stunning Retina HD display.",
  },
  {
    id: 2, name: "iPhone 13 Pro", price: 1099.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&q=85&fit=crop",
    brand: "Apple", storage: "256 GB", ram: "6 GB", screen: "6.1 inch", battery: "3095 mAh",
    desc: "Pro triple camera system with Super Retina XDR display and the blazing-fast A15 Bionic chip.",
  },
  {
    id: 3, name: "iPhone X", price: 899.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=85&fit=crop",
    brand: "Apple", storage: "256 GB", ram: "3 GB", screen: "5.8 inch", battery: "2716 mAh",
    desc: "The first iPhone with an OLED display and no Home button, featuring Face ID and a premium glass design.",
  },
  {
    id: 4, name: "Oppo A57", price: 249.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85&fit=crop",
    brand: "Oppo", storage: "128 GB", ram: "4 GB", screen: "6.56 inch", battery: "4500 mAh",
    desc: "A budget-friendly phone with a large display, long-lasting battery, and a 16MP front camera.",
  },
  {
    id: 5, name: "Oppo F19 Pro Plus", price: 399.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=85&fit=crop",
    brand: "Oppo", storage: "256 GB", ram: "8 GB", screen: "6.43 inch", battery: "4500 mAh",
    desc: "90Hz AMOLED display with 65W fast charging and a quad camera system at 50MP.",
  },
  {
    id: 6, name: "Samsung Galaxy S25 Ultra", price: 1299.99, rating: 5.0,
    img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=85&fit=crop",
    brand: "Samsung", storage: "512 GB", ram: "12 GB", screen: "6.9 inch", battery: "5000 mAh",
    desc: "Samsung's most powerful phone with S Pen, a 200MP camera, and the Snapdragon 8 Elite processor.",
  },
  {
    id: 7, name: "Google Pixel 9 Pro", price: 999.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=85&fit=crop",
    brand: "Google", storage: "256 GB", ram: "12 GB", screen: "6.3 inch", battery: "4700 mAh",
    desc: "The purest Android experience with an outstanding AI-powered camera and 7 years of updates.",
  },
  {
    id: 8, name: "OnePlus 13", price: 799.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=85&fit=crop",
    brand: "OnePlus", storage: "256 GB", ram: "12 GB", screen: "6.82 inch", battery: "6000 mAh",
    desc: "Massive 6000mAh battery with 100W fast charging, 120Hz AMOLED display, and Snapdragon 8 Elite.",
  },
  {
    id: 9, name: "Xiaomi 15 Pro", price: 899.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&q=85&fit=crop",
    brand: "Xiaomi", storage: "512 GB", ram: "16 GB", screen: "6.73 inch", battery: "6100 mAh",
    desc: "Professional Leica camera with LTPO AMOLED display and 80W wireless charging.",
  },
  {
    id: 10, name: "Sony Xperia 1 VII", price: 1099.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&q=85&fit=crop",
    brand: "Sony", storage: "256 GB", ram: "12 GB", screen: "6.5 inch", battery: "5000 mAh",
    desc: "4K OLED display at 21:9 aspect ratio with a Zeiss camera built for professional photographers.",
  },
  {
    id: 11, name: "Samsung Galaxy Z Fold 6", price: 1799.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&q=85&fit=crop",
    brand: "Samsung", storage: "512 GB", ram: "12 GB", screen: '7.6" Fold', battery: "4400 mAh",
    desc: "Foldable phone with a 7.6-inch inner display, slim design, and built-in S Pen.",
  },
  {
    id: 12, name: "Realme GT 7 Pro", price: 549.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=600&q=85&fit=crop",
    brand: "Realme", storage: "256 GB", ram: "12 GB", screen: "6.78 inch", battery: "6500 mAh",
    desc: "Snapdragon 8 Elite at a competitive price with a 144Hz display and a massive battery.",
  },
  {
    id: 13, name: "Nothing Phone 3", price: 699.99, rating: 3.0,
    img: "https://images.unsplash.com/photo-1533228100845-08145b01de14?w=600&q=85&fit=crop",
    brand: "Nothing", storage: "256 GB", ram: "12 GB", screen: "6.67 inch", battery: "5000 mAh",
    desc: "Unique transparent design with Glyph Interface lighting and the clean Nothing OS experience.",
  },
  {
    id: 14, name: "Vivo X200 Pro", price: 849.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=85&fit=crop",
    brand: "Vivo", storage: "512 GB", ram: "16 GB", screen: "6.78 inch", battery: "6000 mAh",
    desc: "ZEISS camera with 200x zoom, Dimensity 9400 processor, and a 6000mAh battery.",
  },
  {
    id: 15, name: "Oppo Find X8 Pro", price: 1049.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=85&fit=crop",
    brand: "Oppo", storage: "512 GB", ram: "16 GB", screen: "6.82 inch", battery: "5910 mAh",
    desc: "Dual Hasselblad camera system with Dimensity 9400 processor and a 120Hz AMOLED display.",
  },
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = phones.length - VISIBLE;

/* ── Star Rating ── */
function StarRating({ rating, size = 17 }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => {
        const full = rating >= star;
        const half = !full && rating >= star - 0.5;
        return (
          <span key={star} className="star-wrap" style={{ fontSize: size }}>
            ★
            {(full || half) && (
              <span className="star-fill" style={{ width: full ? "100%" : "50%" }}>★</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/* ── Product Modal ── */
function ProductModal({ phone, onClose }) {
  const [wished, setWished] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Left – image */}
        <div className="modal-img-side">
          <img src={phone.img} alt={phone.name}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85&fit=crop"; }}
          />
        </div>

        {/* Right – info */}
        <div className="modal-info-side">
          <span className="modal-badge">{phone.brand}</span>
          <h2 className="modal-name">{phone.name}</h2>

          <div className="modal-stars-row">
            <StarRating rating={phone.rating} size={20} />
            <span className="modal-rating-text">{phone.rating} / 5</span>
          </div>

          <div className="modal-price">$ {phone.price.toFixed(2)}</div>

          <p style={{ fontSize: "13.5px", color: "#666", lineHeight: 1.6 }}>{phone.desc}</p>

          <div className="modal-divider" />

          {/* Specs grid */}
          <div className="modal-specs">
            <div className="spec-item">
              <span className="spec-label">Screen</span>
              <span className="spec-value">{phone.screen}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Storage</span>
              <span className="spec-value">{phone.storage}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">RAM</span>
              <span className="spec-value">{phone.ram}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Battery</span>
              <span className="spec-value">{phone.battery}</span>
            </div>
          </div>

          <div className="modal-divider" />

          {/* Action buttons */}
          <div className="modal-actions">
            <button className="btn-cart">🛒 Add to Cart</button>
            <button
              className={`btn-wish ${wished ? "active" : ""}`}
              onClick={() => setWished((w) => !w)}
              title="Wishlist"
            >
              {wished ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Phone Card ── */
function PhoneCard({ phone, onOpen }) {
  const [wished, setWished] = useState(false);

  return (
    <div className="phone-card" onClick={() => onOpen(phone)}>
      <div className="phone-img-wrap">
        <img src={phone.img} alt={phone.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart"    title="Add to Cart"  onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished((w) => !w); }}
            style={{ color: wished ? "#ff4d6d" : "#555" }}
          >
            {wished ? "❤️" : "🤍"}
          </button>
          <button className="action-btn share"   title="Share"       onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="phone-name">{phone.name}</div>
      <StarRating rating={phone.rating} />
      <div className="phone-price">$ {phone.price.toFixed(2)}</div>
    </div>
  );
}

/* ── Main Carousel ── */
export default function SmartphonesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedPhone, setSelectedPhone] = useState(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setCurrentIndex((i) => (i < MAX_INDEX ? i + 1 : 0));
      }
    }, 2000);
    return () => clearInterval(id);
  }, []);

  // Pause auto-scroll when modal is open
  useEffect(() => {
    pausedRef.current = !!selectedPhone;
  }, [selectedPhone]);

  const goPrev = () => setCurrentIndex((i) => (i > 0        ? i - 1    : MAX_INDEX));
  const goNext = () => setCurrentIndex((i) => (i < MAX_INDEX ? i + 1    : 0));

  const translateX = -(currentIndex * CARD_STEP);

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true;  }}
        onMouseLeave={() => { if (!selectedPhone) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Smartphones</h2>
        <p className="carousel-subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?
        </p>
        <div className="carousel-line" />

        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>

          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(${translateX}px)` }}>
              {phones.map((phone) => (
                <PhoneCard key={phone.id} phone={phone} onOpen={setSelectedPhone} />
              ))}
            </div>
          </div>

          <button className="carousel-btn" onClick={goNext}>›</button>
        </div>

        <div className="carousel-dots">
          {Array.from({ length: MAX_INDEX + 1 }).map((_, i) => (
            <div
              key={i}
              className={`carousel-dot ${i === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedPhone && (
        <ProductModal phone={selectedPhone} onClose={() => setSelectedPhone(null)} />
      )}
    </>
  );
}