import { useState, useEffect, useRef } from "react";
import "./Mobileaccessories.css";

const accessories = [
  {
    id: 1,  name: "Apple AirPower Wireless Charger", price: 79.99,  rating: 4.0,
    img: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&q=85&fit=crop",
    brand: "Apple", type: "Charger", compatibility: "iPhone / AirPods", warranty: "1 Year",
    color: "White",
    desc: "Wireless charging pad compatible with all Qi-enabled devices. Charge your iPhone and AirPods simultaneously.",
  },
  {
    id: 2,  name: "Apple HomePod Mini", price: 99.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1589003511541-f8fb741e9b1b?w=600&q=85&fit=crop",
    brand: "Apple", type: "Smart Speaker", compatibility: "iOS / macOS", warranty: "1 Year",
    color: "Space Gray",
    desc: "Compact smart speaker with incredible sound, Siri built-in, and seamless integration with your Apple devices.",
  },
  {
    id: 3,  name: "Apple iPhone Charger Cable", price: 19.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    brand: "Apple", type: "Cable & Adapter", compatibility: "iPhone / iPad", warranty: "1 Year",
    color: "White",
    desc: "Official Apple Lightning to USB cable with 20W fast charging adapter. Charges your iPhone up to 50% in 30 minutes.",
  },
  {
    id: 4,  name: "Apple MagSafe Battery Pack", price: 99.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=85&fit=crop",
    brand: "Apple", type: "Battery Pack", compatibility: "iPhone 12/13/14/15", warranty: "1 Year",
    color: "White",
    desc: "Magnetic wireless battery pack that snaps perfectly onto your MagSafe-compatible iPhone for on-the-go charging.",
  },
  {
    id: 5,  name: "Apple Watch Series 4 Gold", price: 349.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&q=85&fit=crop",
    brand: "Apple", type: "Smartwatch", compatibility: "iPhone 6s or later", warranty: "1 Year",
    color: "Gold",
    desc: "Elegant gold aluminum Apple Watch with heart rate monitoring, ECG, fall detection, and GPS built-in.",
  },
  {
    id: 6,  name: "Portable Power Bank 20000mAh", price: 45.99, rating: 5.0,
    img: "https://images.unsplash.com/photo-1609592806382-7b33c3c7e7a4?w=600&q=85&fit=crop",
    brand: "Anker", type: "Power Bank", compatibility: "Universal", warranty: "2 Years",
    color: "Black",
    desc: "20,000mAh high-capacity portable charger with PowerIQ and VoltageBoost for fast, efficient charging.",
  },
  {
    id: 7,  name: "Samsung 45W Fast Charger", price: 49.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=85&fit=crop",
    brand: "Samsung", type: "Charger", compatibility: "Galaxy S / Note Series", warranty: "1 Year",
    color: "Black",
    desc: "Super-fast 45W USB-C charging adapter that charges your Galaxy phone from 0 to 70% in just 30 minutes.",
  },
  {
    id: 8,  name: "Phone Gimbal Stabilizer", price: 89.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=85&fit=crop",
    brand: "DJI", type: "Gimbal", compatibility: "All Smartphones", warranty: "1 Year",
    color: "Grey",
    desc: "3-axis motorized gimbal for buttery-smooth video recording. ActiveTrack 3.0 keeps your subject in frame.",
  },
  {
    id: 9,  name: "Spigen Ultra Hybrid Case", price: 14.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=85&fit=crop",
    brand: "Spigen", type: "Phone Case", compatibility: "iPhone 15 Pro", warranty: "6 Months",
    color: "Crystal Clear",
    desc: "Military-grade drop protection with a crystal clear back that showcases your phone's original design.",
  },
  {
    id: 10, name: "USB-C Hub 7-in-1", price: 39.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?w=600&q=85&fit=crop",
    brand: "Anker", type: "USB Hub", compatibility: "MacBook / iPad / Windows", warranty: "1 Year",
    color: "Silver",
    desc: "7-in-1 USB-C hub with 4K HDMI, 100W PD, SD card reader, and 3 USB-A ports.",
  },
  {
    id: 11, name: "Logitech MX Keys Mini", price: 99.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=85&fit=crop",
    brand: "Logitech", type: "Keyboard", compatibility: "iOS / Android / Windows", warranty: "1 Year",
    color: "Graphite",
    desc: "Compact wireless keyboard with smart backlit keys, multi-device support, and up to 10 days of battery life.",
  },
  {
    id: 12, name: "Phone Car Mount", price: 24.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&q=85&fit=crop",
    brand: "iOttie", type: "Car Mount", compatibility: "Universal", warranty: "1 Year",
    color: "Black",
    desc: "One-touch car mount with telescopic arm and 360° rotation. Compatible with all smartphones up to 3.5 inches wide.",
  },
  {
    id: 13, name: "Baseus 65W GaN Charger", price: 35.99, rating: 3.0,
    img: "https://images.unsplash.com/photo-1563770660941-10a63607a422?w=600&q=85&fit=crop",
    brand: "Baseus", type: "GaN Charger", compatibility: "Universal USB-C", warranty: "1 Year",
    color: "Black",
    desc: "GaN technology 65W 3-port charger — charge your laptop, phone, and tablet at the same time.",
  },
  {
    id: 14, name: "Selfie Ring Light", price: 29.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=85&fit=crop",
    brand: "Neewer", type: "Ring Light", compatibility: "All Smartphones", warranty: "6 Months",
    color: "White",
    desc: "10-inch LED ring light with phone holder and adjustable color temperature for perfect selfies and video calls.",
  },
  {
    id: 15, name: "Wireless Charging Stand", price: 79.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=85&fit=crop",
    brand: "Twelve South", type: "Charging Stand", compatibility: "iPhone / AirPods / Watch", warranty: "2 Years",
    color: "Black",
    desc: "3-in-1 MagSafe charging stand for iPhone, Apple Watch, and AirPods — charge everything in one elegant spot.",
  },
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = accessories.length - VISIBLE; // 10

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
function ProductModal({ product, onClose }) {
  const [wished, setWished] = useState(false);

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
          <img
            src={product.img}
            alt={product.name}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=85&fit=crop"; }}
          />
        </div>

        {/* Right – info */}
        <div className="modal-info-side">
          <span className="modal-badge">{product.brand}</span>
          <h2 className="modal-name">{product.name}</h2>

          <div className="modal-stars-row">
            <StarRating rating={product.rating} size={20} />
            <span className="modal-rating-text">{product.rating} / 5</span>
          </div>

          <div className="modal-price">$ {product.price.toFixed(2)}</div>

          <p style={{ fontSize: "13.5px", color: "#666", lineHeight: 1.6 }}>{product.desc}</p>

          <div className="modal-divider" />

          <div className="modal-specs">
            <div className="spec-item">
              <span className="spec-label">Type</span>
              <span className="spec-value">{product.type}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Compatibility</span>
              <span className="spec-value">{product.compatibility}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Color</span>
              <span className="spec-value">{product.color}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Warranty</span>
              <span className="spec-value">{product.warranty}</span>
            </div>
          </div>

          <div className="modal-divider" />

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

/* ── Product Card ── */
function ProductCard({ product, onOpen }) {
  const [wished, setWished] = useState(false);

  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div className="product-img-wrap">
        <img
          src={product.img}
          alt={product.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart"     title="Add to Cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button
            className="action-btn wishlist"
            title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished((w) => !w); }}
            style={{ color: wished ? "#ff4d6d" : "#555" }}
          >
            {wished ? "❤️" : "🤍"}
          </button>
          <button className="action-btn share"    title="Share"       onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="product-name">{product.name}</div>
      <StarRating rating={product.rating} />
      <div className="product-price">$ {product.price.toFixed(2)}</div>
    </div>
  );
}

/* ── Main Carousel ── */
export default function AccessoriesCarousel() {
  const [currentIndex, setCurrentIndex]   = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const pausedRef = useRef(false);

  /* Auto-scroll every 2s */
  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setCurrentIndex((i) => (i < MAX_INDEX ? i + 1 : 0));
      }
    }, 2000);
    return () => clearInterval(id);
  }, []);

  /* Pause when modal is open */
  useEffect(() => {
    pausedRef.current = !!selectedProduct;
  }, [selectedProduct]);

  const goPrev = () => setCurrentIndex((i) => (i > 0        ? i - 1   : MAX_INDEX));
  const goNext = () => setCurrentIndex((i) => (i < MAX_INDEX ? i + 1   : 0));

  const translateX = -(currentIndex * CARD_STEP);

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true;  }}
        onMouseLeave={() => { if (!selectedProduct) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Mobile Accessories</h2>
        <p className="carousel-subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?
        </p>
        <div className="carousel-line" />

        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(${translateX}px)` }}
            >
              {accessories.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} />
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
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}