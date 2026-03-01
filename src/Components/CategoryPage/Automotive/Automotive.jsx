import { useState, useEffect, useRef } from "react";
import "./Automotive.css";

const products = [
  {
    "name": "Dash Cam 4K",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Vantrue",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dash Camera",
      "Material": "ABS Plastic",
      "Compatibility": "Universal",
      "Warranty": "1 Year"
    },
    "desc": "4K ultra HD dash cam with night vision, GPS logging, and 170\u00b0 wide-angle lens.",
    "id": 1
  },
  {
    "name": "Car Phone Mount",
    "price": 24.99,
    "rating": 4.0,
    "brand": "iOttie",
    "img": "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Phone Mount",
      "Material": "ABS Plastic",
      "Compatibility": "Universal",
      "Warranty": "1 Year"
    },
    "desc": "One-touch car phone mount with telescopic arm and 360\u00b0 rotation for safe navigation.",
    "id": 2
  },
  {
    "name": "Portable Jump Starter",
    "price": 89.99,
    "rating": 5.0,
    "brand": "NOCO",
    "img": "https://images.unsplash.com/photo-1609592806382-7b33c3c7e7a4?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Jump Starter",
      "Material": "Polycarbonate",
      "Compatibility": "12V Vehicles",
      "Warranty": "3 Years"
    },
    "desc": "Ultra-safe lithium jump starter for gas and diesel engines with built-in flashlight and USB charging.",
    "id": 3
  },
  {
    "name": "Car Vacuum Cleaner",
    "price": 34.99,
    "rating": 4.0,
    "brand": "Black+Decker",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vacuum",
      "Material": "ABS Plastic",
      "Compatibility": "12V DC",
      "Warranty": "2 Years"
    },
    "desc": "Powerful 12V car vacuum with 3 attachments for deep cleaning seats, floors, and vents.",
    "id": 4
  },
  {
    "name": "Tire Inflator Pump",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Ryobi",
    "img": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Air Pump",
      "Material": "ABS Plastic",
      "Compatibility": "Universal",
      "Warranty": "1 Year"
    },
    "desc": "Cordless digital tire inflator with auto shut-off and built-in LED light for roadside emergencies.",
    "id": 5
  },
  {
    "name": "Car Seat Organizer",
    "price": 19.99,
    "rating": 3.5,
    "brand": "Lebogner",
    "img": "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Organizer",
      "Material": "Oxford Fabric",
      "Compatibility": "Universal",
      "Warranty": "6 Months"
    },
    "desc": "Multi-pocket back seat organizer with tablet holder, cup holder, and foldable tray table.",
    "id": 6
  },
  {
    "name": "OBD2 Diagnostic Scanner",
    "price": 59.99,
    "rating": 4.0,
    "brand": "LAUNCH",
    "img": "https://images.unsplash.com/photo-1625961332771-3f40b0e2bdcf?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Diagnostic Tool",
      "Material": "ABS Plastic",
      "Compatibility": "OBD2 Vehicles",
      "Warranty": "1 Year"
    },
    "desc": "Bluetooth OBD2 scanner reads and clears engine codes, monitors live data via smartphone app.",
    "id": 7
  },
  {
    "name": "Car Air Freshener",
    "price": 12.99,
    "rating": 4.0,
    "brand": "Little Trees",
    "img": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Air Freshener",
      "Material": "Gel",
      "Compatibility": "Universal",
      "Warranty": "N/A"
    },
    "desc": "Long-lasting vent clip air freshener with premium fragrance that keeps your car smelling fresh.",
    "id": 8
  },
  {
    "name": "Blind Spot Mirror",
    "price": 9.99,
    "rating": 4.5,
    "brand": "Ampper",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Safety Mirror",
      "Material": "Glass / Plastic",
      "Compatibility": "Universal",
      "Warranty": "N/A"
    },
    "desc": "Wide-angle convex blind spot mirror that attaches to side mirrors for safer lane changes.",
    "id": 9
  },
  {
    "name": "Steering Wheel Cover",
    "price": 16.99,
    "rating": 3.5,
    "brand": "Gorilla Grip",
    "img": "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wheel Cover",
      "Material": "Microfiber",
      "Compatibility": "Universal 14\u201315 inch",
      "Warranty": "1 Year"
    },
    "desc": "Soft microfiber steering wheel cover with anti-slip grip that fits 14 to 15 inch wheels.",
    "id": 10
  },
  {
    "name": "GPS Navigation System",
    "price": 149.99,
    "rating": 4.5,
    "brand": "Garmin",
    "img": "https://images.unsplash.com/photo-1563770660941-10a63607a422?w=600&q=85&fit=crop",
    "specs": {
      "Type": "GPS Device",
      "Material": "ABS Plastic",
      "Compatibility": "Universal",
      "Warranty": "1 Year"
    },
    "desc": "7-inch GPS navigator with lifetime map updates, live traffic, and voice-guided directions.",
    "id": 11
  },
  {
    "name": "Car Seat Cover Set",
    "price": 39.99,
    "rating": 4.0,
    "brand": "FH Group",
    "img": "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Seat Cover",
      "Material": "PU Leather",
      "Compatibility": "Universal",
      "Warranty": "1 Year"
    },
    "desc": "Full set of waterproof PU leather seat covers with airbag compatibility and easy installation.",
    "id": 12
  },
  {
    "name": "Wireless Car Charger",
    "price": 29.99,
    "rating": 4.0,
    "brand": "Belkin",
    "img": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Car Charger",
      "Material": "ABS Plastic",
      "Compatibility": "Qi Devices",
      "Warranty": "2 Years"
    },
    "desc": "15W fast wireless car charger with vent mount and automatic clamping for hands-free operation.",
    "id": 13
  },
  {
    "name": "Car Floor Mats",
    "price": 49.99,
    "rating": 4.5,
    "brand": "WeatherTech",
    "img": "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floor Mat",
      "Material": "Rubber / TPE",
      "Compatibility": "Universal",
      "Warranty": "Lifetime"
    },
    "desc": "All-weather rubber floor mats with raised edges to contain spills, mud, and debris.",
    "id": 14
  },
  {
    "name": "Car Battery Charger",
    "price": 69.99,
    "rating": 4.5,
    "brand": "NOCO",
    "img": "https://images.unsplash.com/photo-1609592806382-7b33c3c7e7a4?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Battery Charger",
      "Material": "ABS Plastic",
      "Compatibility": "6V/12V Batteries",
      "Warranty": "3 Years"
    },
    "desc": "Smart battery charger and maintainer with desulfation mode and reverse polarity protection.",
    "id": 15
  }
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = products.length - VISIBLE;

function StarRating({ rating, size = 17 }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map((star) => {
        const full = rating >= star;
        const half = !full && rating >= star - 0.5;
        return (
          <span key={star} className="star-wrap" style={{ fontSize: size }}>
            ★
            {(full || half) && <span className="star-fill" style={{ width: full ? "100%" : "50%" }}>★</span>}
          </span>
        );
      })}
    </div>
  );
}

function ProductModal({ product, onClose }) {
  const [wished, setWished] = useState(false);
  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-img-side">
          <img src={product.img} alt={product.name}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85&fit=crop"; }}
          />
        </div>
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
              <span className="spec-value">{product.specs["Type"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Material</span>
              <span className="spec-value">{product.specs["Material"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Compatibility</span>
              <span className="spec-value">{product.specs["Compatibility"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Warranty</span>
              <span className="spec-value">{product.specs["Warranty"]}</span>
            </div>
          </div>
          <div className="modal-divider" />
          <div className="modal-actions">
            <button className="btn-cart">🛒 Add to Cart</button>
            <button className={`btn-wish ${wished ? "active" : ""}`} onClick={() => setWished(w => !w)}>
              {wished ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onOpen }) {
  const [wished, setWished] = useState(false);
  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart" title="Add to Cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished(w => !w); }}
            style={{ color: wished ? "#ff4d6d" : "#555" }}
          >{wished ? "❤️" : "🤍"}</button>
          <button className="action-btn share" title="Share" onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="product-name">{product.name}</div>
      <StarRating rating={product.rating} />
      <div className="product-price">$ {product.price.toFixed(2)}</div>
    </div>
  );
}

export default function AutomotiveCarousel() {
  const [currentIndex, setCurrentIndex]       = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) setCurrentIndex(i => i < MAX_INDEX ? i + 1 : 0);
    }, 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { pausedRef.current = !!selectedProduct; }, [selectedProduct]);

  const goPrev = () => setCurrentIndex(i => i > 0 ? i - 1 : MAX_INDEX);
  const goNext = () => setCurrentIndex(i => i < MAX_INDEX ? i + 1 : 0);

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { if (!selectedProduct) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Automotive</h2>
        <p className="carousel-subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?</p>
        <div className="carousel-line" />
        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>
          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(${-(currentIndex * CARD_STEP)}px)` }}>
              {products.map(p => <ProductCard key={p.id} product={p} onOpen={setSelectedProduct} />)}
            </div>
          </div>
          <button className="carousel-btn" onClick={goNext}>›</button>
        </div>
        <div className="carousel-dots">
          {Array.from({ length: MAX_INDEX + 1 }).map((_, i) => (
            <div key={i} className={`carousel-dot ${i === currentIndex ? "active" : ""}`} onClick={() => setCurrentIndex(i)} />
          ))}
        </div>
      </div>
      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </>
  );
}