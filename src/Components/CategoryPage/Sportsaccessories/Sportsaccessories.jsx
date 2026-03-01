import { useState, useEffect, useRef } from "react";
import "./SportsAccessories.css";

const products = [
  {
    "id": 1,
    "name": "Feather Shuttlecock Set",
    "price": 12.99,
    "rating": 4.5,
    "brand": "Yonex",
    "img": "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Badminton",
      "Material": "Feather / Cork",
      "Quantity": "12 pieces",
      "Warranty": "N/A"
    },
    "desc": "Professional feather shuttlecocks for tournament play with consistent speed and flight."
  },
  {
    "id": 2,
    "name": "Official FIFA Football",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Adidas",
    "img": "https://images.unsplash.com/photo-1614632537190-23e4e3815d4b?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Football",
      "Material": "Polyurethane",
      "Quantity": "1 ball",
      "Warranty": "1 Year"
    },
    "desc": "FIFA Quality Pro football with thermally bonded seams and flight-stable design."
  },
  {
    "id": 3,
    "name": "Pro Golf Balls 12-pack",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Titleist",
    "img": "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Golf",
      "Material": "Urethane Cover",
      "Quantity": "12 balls",
      "Warranty": "N/A"
    },
    "desc": "Pro V1 golf balls with a 352-dimple pattern for consistent flight and maximum distance."
  },
  {
    "id": 4,
    "name": "7-Iron Golf Club",
    "price": 159.99,
    "rating": 4.5,
    "brand": "Callaway",
    "img": "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Golf",
      "Material": "Stainless Steel",
      "Quantity": "Single Club",
      "Warranty": "2 Years"
    },
    "desc": "Callaway Rogue ST 7-iron with Tungsten Speed Cartridge for higher launch and longer carry."
  },
  {
    "id": 5,
    "name": "Aluminum Baseball Bat",
    "price": 79.99,
    "rating": 4.0,
    "brand": "Louisville Slugger",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Baseball",
      "Material": "7050 Alloy",
      "Quantity": "1 bat",
      "Warranty": "1 Year"
    },
    "desc": "One-piece alloy bat with a 2-5/8 inch barrel diameter for strong, consistent contact."
  },
  {
    "id": 6,
    "name": "NBA Replica Basketball",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Spalding",
    "img": "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Basketball",
      "Material": "Rubber",
      "Quantity": "1 ball",
      "Warranty": "1 Year"
    },
    "desc": "NBA replica outdoor basketball with deep channel design for excellent grip and control."
  },
  {
    "id": 7,
    "name": "Wilson Tennis Racket",
    "price": 69.99,
    "rating": 4.5,
    "brand": "Wilson",
    "img": "https://images.unsplash.com/photo-1617083934551-ac1f3a900d47?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Tennis",
      "Material": "Graphite Composite",
      "Quantity": "1 racket",
      "Warranty": "1 Year"
    },
    "desc": "Beginner-to-intermediate tennis racket with a 103 sq in head for a large sweet spot."
  },
  {
    "id": 8,
    "name": "Boxing Gloves 14oz",
    "price": 54.99,
    "rating": 4.5,
    "brand": "Everlast",
    "img": "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Boxing",
      "Material": "Synthetic Leather",
      "Quantity": "1 pair",
      "Warranty": "1 Year"
    },
    "desc": "Training boxing gloves with C3 Foam technology and EverCool moisture management lining."
  },
  {
    "id": 9,
    "name": "Anti-Fog Swim Goggles",
    "price": 19.99,
    "rating": 4.5,
    "brand": "Speedo",
    "img": "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Swimming",
      "Material": "Polycarbonate / Silicone",
      "Quantity": "1 pair",
      "Warranty": "6 Months"
    },
    "desc": "Anti-fog UV-protected swim goggles with a wide panoramic view and adjustable nose bridge."
  },
  {
    "id": 10,
    "name": "Yoga Mat 6mm TPE",
    "price": 29.99,
    "rating": 4.5,
    "brand": "Manduka",
    "img": "https://images.unsplash.com/photo-1601925228154-76b0e4762b6c?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Yoga",
      "Material": "Eco-Friendly TPE",
      "Quantity": "1 mat",
      "Warranty": "1 Year"
    },
    "desc": "Eco-friendly 6mm TPE yoga mat with double-layer construction and non-slip surface."
  },
  {
    "id": 11,
    "name": "Cycling Helmet MIPS",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Bell",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Cycling",
      "Material": "EPS / ABS Shell",
      "Quantity": "1 helmet",
      "Warranty": "3 Years"
    },
    "desc": "MIPS-equipped road helmet with 20 vents, integrated camera mount, and adjustable fit dial."
  },
  {
    "id": 12,
    "name": "Adjustable Dumbbell 10kg",
    "price": 49.99,
    "rating": 4.5,
    "brand": "PowerBlock",
    "img": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Fitness",
      "Material": "Steel / Rubber",
      "Quantity": "1 dumbbell",
      "Warranty": "1 Year"
    },
    "desc": "Space-saving adjustable dumbbell with 5 weight settings from 2 to 10 kg."
  },
  {
    "id": 13,
    "name": "Speed Jump Rope",
    "price": 14.99,
    "rating": 4.5,
    "brand": "RX Smart Gear",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Fitness",
      "Material": "Steel Wire / ABS",
      "Quantity": "1 rope",
      "Warranty": "1 Year"
    },
    "desc": "Bearing-based speed jump rope with adjustable cable and ergonomic foam handles."
  },
  {
    "id": 14,
    "name": "Slam Ball 10kg",
    "price": 39.99,
    "rating": 4.5,
    "brand": "Reebok",
    "img": "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Fitness",
      "Material": "Rubber / Sand Filled",
      "Quantity": "1 ball",
      "Warranty": "1 Year"
    },
    "desc": "Thick rubber slam ball that absorbs impact without bouncing for explosive fitness training."
  },
  {
    "id": 15,
    "name": "Trail Running Shoes",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Brooks",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Sport": "Running / Trail",
      "Material": "Mesh / Rubber",
      "Quantity": "1 pair",
      "Warranty": "1 Year"
    },
    "desc": "Cascadia 17 trail running shoes with aggressive lug outsole and DNA Loft cushioning."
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
          <img src={product.img} alt={product.name} />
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
              <span className="spec-label">Sport</span>
              <span className="spec-value">{product.specs["Sport"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Material</span>
              <span className="spec-value">{product.specs["Material"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Quantity</span>
              <span className="spec-value">{product.specs["Quantity"]}</span>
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
        <img src={product.img} alt={product.name} />
        <div className="card-actions">
          <button className="action-btn cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" onClick={(e) => { e.stopPropagation(); setWished(w => !w); }} style={{ color: wished ? "#ff4d6d" : "#555" }}>{wished ? "❤️" : "🤍"}</button>
          <button className="action-btn share" onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="product-name">{product.name}</div>
      <StarRating rating={product.rating} />
      <div className="product-price">$ {product.price.toFixed(2)}</div>
    </div>
  );
}

export default function SportsAccessoriesCarousel() {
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
        <h2 className="carousel-title">Sports Accessories</h2>
        <p className="carousel-subtitle">Top gear for every sport and fitness goal</p>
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