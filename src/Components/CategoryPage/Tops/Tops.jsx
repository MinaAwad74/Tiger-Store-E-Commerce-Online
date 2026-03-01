import { useState, useEffect, useRef } from "react";
import "./Tops.css";

const products = [
  {
    "name": "Classic White T-Shirt",
    "price": 24.99,
    "rating": 4.5,
    "brand": "Everlane",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "T-Shirt",
      "Material": "100% Organic Cotton",
      "Fit": "Relaxed",
      "Size": "M"
    },
    "desc": "The perfect white tee \u2014 heavyweight organic cotton, relaxed fit, and a clean crew neck.",
    "id": 1
  },
  {
    "name": "Off-Shoulder Blouse",
    "price": 34.99,
    "rating": 4.0,
    "brand": "Zara",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blouse",
      "Material": "100% Viscose",
      "Fit": "Relaxed",
      "Size": "S"
    },
    "desc": "Flowy off-shoulder blouse with smocked detail and adjustable ruched sleeves.",
    "id": 2
  },
  {
    "name": "Striped Breton Top",
    "price": 42.99,
    "rating": 4.5,
    "brand": "Saint James",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Striped Top",
      "Material": "100% Cotton",
      "Fit": "Regular",
      "Size": "M"
    },
    "desc": "Classic French sailor-stripe mariniere top with a boat neck and long sleeves.",
    "id": 3
  },
  {
    "name": "Peplum Wrap Top",
    "price": 38.99,
    "rating": 4.5,
    "brand": "Reformation",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wrap Top",
      "Material": "Tencel",
      "Fit": "Fitted",
      "Size": "XS"
    },
    "desc": "Tie-front peplum top in sustainable Tencel with a V-neckline and feminine silhouette.",
    "id": 4
  },
  {
    "name": "Linen Button-Front Top",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Arket",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Button-Front Top",
      "Material": "100% Linen",
      "Fit": "Relaxed",
      "Size": "S"
    },
    "desc": "Breathable relaxed linen shirt with a half-button placket and patch pocket.",
    "id": 5
  },
  {
    "name": "Crop Hoodie",
    "price": 49.99,
    "rating": 4.5,
    "brand": "Free People",
    "img": "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Crop Hoodie",
      "Material": "French Terry",
      "Fit": "Cropped",
      "Size": "M"
    },
    "desc": "Cozy cropped French terry hoodie with a knotted hem and oversized soft-wash feel.",
    "id": 6
  },
  {
    "name": "Bodysuit Ribbed",
    "price": 28.99,
    "rating": 4.5,
    "brand": "Skims",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bodysuit",
      "Material": "Ribbed Modal",
      "Fit": "Form-Fitting",
      "Size": "S"
    },
    "desc": "Second-skin ribbed bodysuit with a scoop neck, snap closure, and ultra-smooth modal fabric.",
    "id": 7
  },
  {
    "name": "Peasant Blouse",
    "price": 36.99,
    "rating": 4.0,
    "brand": "H&M",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blouse",
      "Material": "100% Cotton",
      "Fit": "Relaxed",
      "Size": "M"
    },
    "desc": "Romantic cotton peasant blouse with embroidered neckline and long billowy sleeves.",
    "id": 8
  },
  {
    "name": "Muscle Tank Top",
    "price": 19.99,
    "rating": 4.0,
    "brand": "Gymshark",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Muscle Tank",
      "Material": "Polyester Blend",
      "Fit": "Regular",
      "Size": "L"
    },
    "desc": "Lightweight performance muscle tank with moisture-wicking fabric and dropped armholes.",
    "id": 9
  },
  {
    "name": "Cashmere Turtleneck",
    "price": 149.99,
    "rating": 5.0,
    "brand": "Quince",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Turtleneck",
      "Material": "100% Mongolian Cashmere",
      "Fit": "Slim",
      "Size": "S"
    },
    "desc": "Ultra-soft Grade-A Mongolian cashmere turtleneck that's warm, lightweight, and pill-resistant.",
    "id": 10
  },
  {
    "name": "Smocked Cami Top",
    "price": 29.99,
    "rating": 4.5,
    "brand": "ASOS",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cami Top",
      "Material": "Rayon",
      "Fit": "Fitted",
      "Size": "XS"
    },
    "desc": "Adjustable-strap smocked cami with a square neck and ruched bodice \u2014 effortless summer style.",
    "id": 11
  },
  {
    "name": "Long Sleeve Thermal Top",
    "price": 32.99,
    "rating": 4.0,
    "brand": "Patagonia",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Thermal Top",
      "Material": "Organic Cotton Blend",
      "Fit": "Slim",
      "Size": "M"
    },
    "desc": "Capilene Cool Merino base layer with a slim fit for layering on cold-weather adventures.",
    "id": 12
  },
  {
    "name": "Tied Ruched Top",
    "price": 27.99,
    "rating": 4.0,
    "brand": "Mango",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ruched Top",
      "Material": "Satin",
      "Fit": "Fitted",
      "Size": "M"
    },
    "desc": "Front-tie ruched satin top with a square neck \u2014 elegant and versatile from day to night.",
    "id": 13
  },
  {
    "name": "Cropped Blazer Top",
    "price": 79.99,
    "rating": 4.5,
    "brand": "& Other Stories",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cropped Blazer",
      "Material": "Ponte Knit",
      "Fit": "Slim",
      "Size": "36"
    },
    "desc": "Tailored cropped blazer in stretch ponte knit \u2014 structured, polished, and ultra-wearable.",
    "id": 14
  },
  {
    "name": "Graphic Crop Tee",
    "price": 22.99,
    "rating": 4.5,
    "brand": "Urban Outfitters",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Crop T-Shirt",
      "Material": "100% Cotton",
      "Fit": "Cropped",
      "Size": "M"
    },
    "desc": "Vintage-washed graphic crop tee with bold retro print and raw-edge hem.",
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
              <span className="spec-label">Fit</span>
              <span className="spec-value">{product.specs["Fit"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Size</span>
              <span className="spec-value">{product.specs["Size"]}</span>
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

export default function TopsCarousel() {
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
        <h2 className="carousel-title">Tops</h2>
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