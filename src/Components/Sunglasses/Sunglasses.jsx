import { useState, useEffect, useRef } from "react";
import "./Sunglasses.css";

const sunglasses = [
  {
    id: 1,  name: "Black Sun Glasses", price: 29.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&q=85&fit=crop",
    brand: "Ray-Ban", style: "Clubmaster", material: "Acetate", uv: "UV400", gender: "Unisex",
    desc: "Classic clubmaster style with dark lenses and a bold black frame. Timeless design for any occasion.",
  },
  {
    id: 2,  name: "Classic Aviator Glasses", price: 24.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=85&fit=crop",
    brand: "Ray-Ban", style: "Aviator", material: "Metal", uv: "UV400", gender: "Unisex",
    desc: "Iconic aviator sunglasses with gradient lenses and a sleek silver metal frame. A forever classic.",
  },
  {
    id: 3,  name: "Green and Black Glasses", price: 34.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=85&fit=crop",
    brand: "Oakley", style: "Aviator", material: "Metal", uv: "UV400", gender: "Unisex",
    desc: "Stylish double-bridge aviator with green-tinted lenses and a matte black frame for a bold look.",
  },
  {
    id: 4,  name: "Party Glasses", price: 19.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=85&fit=crop",
    brand: "Generic", style: "Novelty", material: "Plastic", uv: "UV200", gender: "Unisex",
    desc: "Fun novelty glasses — perfect for parties, festivals, and photo shoots.",
  },
  {
    id: 5,  name: "White Shield Sunglasses", price: 22.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=600&q=85&fit=crop",
    brand: "Gucci", style: "Shield", material: "Acetate", uv: "UV400", gender: "Women",
    desc: "Futuristic wraparound shield design in white. A bold, fashion-forward statement piece.",
  },
  {
    id: 6,  name: "Tortoise Round Glasses", price: 39.99, rating: 5.0,
    img: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=85&fit=crop",
    brand: "Persol", style: "Round", material: "Acetate", uv: "UV400", gender: "Unisex",
    desc: "Vintage-inspired round tortoise shell frames with warm brown lenses. Elegant and sophisticated.",
  },
  {
    id: 7,  name: "Cat Eye Sunglasses", price: 27.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    brand: "Prada", style: "Cat Eye", material: "Acetate", uv: "UV400", gender: "Women",
    desc: "Chic retro cat-eye sunglasses with a gradient lens. Feminine, playful, and always on-trend.",
  },
  {
    id: 8,  name: "Mirrored Blue Aviators", price: 32.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=85&fit=crop",
    brand: "Carrera", style: "Aviator", material: "Metal", uv: "UV400", gender: "Unisex",
    desc: "Eye-catching blue mirrored aviator lenses with a gold metal frame — summer must-have.",
  },
  {
    id: 9,  name: "Oversized Glamour Shades", price: 44.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=85&fit=crop",
    brand: "Versace", style: "Oversized", material: "Acetate", uv: "UV400", gender: "Women",
    desc: "Large oversized frames with gradient lenses — dramatic, glamorous, and impossible to ignore.",
  },
  {
    id: 10, name: "Slim Rectangular Frames", price: 18.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1536922246289-88c42f957773?w=600&q=85&fit=crop",
    brand: "Zara", style: "Rectangular", material: "Metal", uv: "UV400", gender: "Unisex",
    desc: "Minimalist slim rectangular metal frames with flat lenses — clean, modern, and effortlessly cool.",
  },
  {
    id: 11, name: "Sport Wraparound Shades", price: 49.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=600&q=85&fit=crop",
    brand: "Oakley", style: "Wraparound", material: "Nylon", uv: "UV400", gender: "Men",
    desc: "High-performance sport sunglasses with polarized lenses and a lightweight wraparound frame.",
  },
  {
    id: 12, name: "Yellow Tinted Glasses", price: 21.99, rating: 3.0,
    img: "https://images.unsplash.com/photo-1484504545843-1a5c0edd73e4?w=600&q=85&fit=crop",
    brand: "Generic", style: "Round", material: "Plastic", uv: "UV200", gender: "Unisex",
    desc: "Retro yellow-tinted round glasses for a fun vintage look. Great for festivals and street style.",
  },
  {
    id: 13, name: "Gold Hexagon Frames", price: 37.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=85&fit=crop",
    brand: "Tom Ford", style: "Geometric", material: "Metal", uv: "UV400", gender: "Unisex",
    desc: "Unique hexagonal gold metal frames with smoke-tinted lenses. A bold geometric statement.",
  },
  {
    id: 14, name: "Polarized Sport Glasses", price: 54.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1465840317487-b489f9b42ef7?w=600&q=85&fit=crop",
    brand: "Costa", style: "Sport", material: "TR90 Nylon", uv: "UV400", gender: "Men",
    desc: "Premium polarized lenses that cut glare. Ideal for outdoor sports and active lifestyles.",
  },
  {
    id: 15, name: "Classic Wayfarer Glasses", price: 33.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1604177091072-4a7f4a7a0f40?w=600&q=85&fit=crop",
    brand: "Ray-Ban", style: "Wayfarer", material: "Acetate", uv: "UV400", gender: "Unisex",
    desc: "The most iconic sunglass style of all time — bold acetate frames with classic dark lenses.",
  },
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = sunglasses.length - VISIBLE;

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
        <div className="modal-img-side">
          <img src={product.img} alt={product.name}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&q=85&fit=crop"; }}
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
              <span className="spec-label">Style</span>
              <span className="spec-value">{product.style}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Material</span>
              <span className="spec-value">{product.material}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">UV Protection</span>
              <span className="spec-value">{product.uv}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Gender</span>
              <span className="spec-value">{product.gender}</span>
            </div>
          </div>
          <div className="modal-divider" />
          <div className="modal-actions">
            <button className="btn-cart">🛒 Add to Cart</button>
            <button className={`btn-wish ${wished ? "active" : ""}`} onClick={() => setWished((w) => !w)} title="Wishlist">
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
        <img src={product.img} alt={product.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart"     title="Add to Cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished((w) => !w); }}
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

/* ── Main Carousel ── */
export default function SunglassesCarousel() {
  const [currentIndex, setCurrentIndex]       = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) setCurrentIndex((i) => (i < MAX_INDEX ? i + 1 : 0));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => { pausedRef.current = !!selectedProduct; }, [selectedProduct]);

  const goPrev = () => setCurrentIndex((i) => (i > 0        ? i - 1  : MAX_INDEX));
  const goNext = () => setCurrentIndex((i) => (i < MAX_INDEX ? i + 1  : 0));

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { if (!selectedProduct) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Sunglasses</h2>
        <p className="carousel-subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?</p>
        <div className="carousel-line" />

        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>
          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(${-(currentIndex * CARD_STEP)}px)` }}>
              {sunglasses.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} />
              ))}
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