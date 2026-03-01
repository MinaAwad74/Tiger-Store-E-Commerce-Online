import { useState, useEffect, useRef } from "react";
import "./Beauty.css";

const products = [
  {
    "name": "Maybelline Fit Me Foundation",
    "price": 12.99,
    "rating": 4.5,
    "brand": "Maybelline",
    "img": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Foundation",
      "Brand": "Maybelline",
      "Skin Type": "All Types",
      "Size": "30 ml"
    },
    "desc": "Lightweight foundation with SPF 18 that blends naturally for a seamless, skin-like finish.",
    "id": 1
  },
  {
    "name": "NYX Butter Gloss",
    "price": 8.99,
    "rating": 4.5,
    "brand": "NYX",
    "img": "https://images.unsplash.com/photo-1586495777744-4e6232bf5411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Lip Gloss",
      "Brand": "NYX",
      "Skin Type": "All Types",
      "Size": "8 ml"
    },
    "desc": "Non-sticky, high-shine lip gloss with a creamy, buttery texture in dozens of gorgeous shades.",
    "id": 2
  },
  {
    "name": "L'Oreal Mascara",
    "price": 14.99,
    "rating": 4.0,
    "brand": "L'Oreal",
    "img": "https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mascara",
      "Brand": "L'Oreal",
      "Skin Type": "All Types",
      "Size": "9.2 ml"
    },
    "desc": "Volumizing and lengthening mascara with a unique hourglass brush for dramatic lash definition.",
    "id": 3
  },
  {
    "name": "Fenty Beauty Highlighter",
    "price": 38.0,
    "rating": 5.0,
    "brand": "Fenty Beauty",
    "img": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Highlighter",
      "Brand": "Fenty Beauty",
      "Skin Type": "All Types",
      "Size": "10 g"
    },
    "desc": "Buildable powder highlighter with diamond-dust particles for an intense, blinding glow.",
    "id": 4
  },
  {
    "name": "Urban Decay Eyeshadow Palette",
    "price": 54.0,
    "rating": 4.5,
    "brand": "Urban Decay",
    "img": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Eyeshadow Palette",
      "Brand": "Urban Decay",
      "Skin Type": "All Types",
      "Size": "12 Shades"
    },
    "desc": "12 highly pigmented matte and shimmer eyeshadow shades with long-lasting staying power.",
    "id": 5
  },
  {
    "name": "MAC Ruby Woo Lipstick",
    "price": 21.0,
    "rating": 4.5,
    "brand": "MAC",
    "img": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Lipstick",
      "Brand": "MAC",
      "Skin Type": "All Types",
      "Size": "3 g"
    },
    "desc": "Iconic retro matte ruby red lipstick with full-coverage pigment and comfortable wear.",
    "id": 6
  },
  {
    "name": "Benefit Brow Pencil",
    "price": 24.0,
    "rating": 4.0,
    "brand": "Benefit",
    "img": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Brow Pencil",
      "Brand": "Benefit",
      "Skin Type": "All Types",
      "Size": "0.08 g"
    },
    "desc": "Ultra-precise micro eyebrow pencil with a spoolie brush for defined, natural-looking brows.",
    "id": 7
  },
  {
    "name": "Charlotte Tilbury Blush",
    "price": 46.0,
    "rating": 5.0,
    "brand": "Charlotte Tilbury",
    "img": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blush",
      "Brand": "Charlotte Tilbury",
      "Skin Type": "All Types",
      "Size": "8 g"
    },
    "desc": "Silky-soft powder blush with skin-enhancing pearls for a naturally flushed, radiant cheek.",
    "id": 8
  },
  {
    "name": "NARS Concealer",
    "price": 32.0,
    "rating": 4.5,
    "brand": "NARS",
    "img": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Concealer",
      "Brand": "NARS",
      "Skin Type": "All Types",
      "Size": "6 ml"
    },
    "desc": "Radiant creamy concealer that provides medium-to-full coverage while hydrating the skin.",
    "id": 9
  },
  {
    "name": "Too Faced Setting Spray",
    "price": 29.0,
    "rating": 4.0,
    "brand": "Too Faced",
    "img": "https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Setting Spray",
      "Brand": "Too Faced",
      "Skin Type": "All Types",
      "Size": "120 ml"
    },
    "desc": "Coconut water-infused makeup setting spray that keeps your look fresh for up to 16 hours.",
    "id": 10
  },
  {
    "name": "Anastasia Lip Liner",
    "price": 20.0,
    "rating": 4.5,
    "brand": "Anastasia Beverly Hills",
    "img": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Lip Liner",
      "Brand": "Anastasia",
      "Skin Type": "All Types",
      "Size": "0.43 g"
    },
    "desc": "Long-wearing lip liner with a retractable design for precise, effortless application.",
    "id": 11
  },
  {
    "name": "Huda Beauty Primer",
    "price": 34.0,
    "rating": 4.0,
    "brand": "Huda Beauty",
    "img": "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Face Primer",
      "Brand": "Huda Beauty",
      "Skin Type": "All Types",
      "Size": "28 ml"
    },
    "desc": "Pore-blurring face primer that creates a smooth, matte canvas for flawless makeup application.",
    "id": 12
  },
  {
    "name": "Rare Beauty Blush",
    "price": 23.0,
    "rating": 5.0,
    "brand": "Rare Beauty",
    "img": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Liquid Blush",
      "Brand": "Rare Beauty",
      "Skin Type": "All Types",
      "Size": "7.5 ml"
    },
    "desc": "Ultra-blendable liquid blush that delivers a natural, dewy flush with just one small dot.",
    "id": 13
  },
  {
    "name": "Milk Makeup Bronzer",
    "price": 30.0,
    "rating": 4.0,
    "brand": "Milk Makeup",
    "img": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bronzer Stick",
      "Brand": "Milk Makeup",
      "Skin Type": "All Types",
      "Size": "9 g"
    },
    "desc": "Creamy bronzer stick that glides on smoothly for a sun-kissed glow with no brush needed.",
    "id": 14
  },
  {
    "name": "e.l.f. Setting Powder",
    "price": 10.0,
    "rating": 4.0,
    "brand": "e.l.f. Cosmetics",
    "img": "https://images.unsplash.com/photo-1583241475880-083f84372725?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Setting Powder",
      "Brand": "e.l.f.",
      "Skin Type": "All Types",
      "Size": "8 g"
    },
    "desc": "Lightweight translucent setting powder that reduces shine and sets makeup for all-day wear.",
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
              <span className="spec-label">Brand</span>
              <span className="spec-value">{product.specs["Brand"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Skin Type</span>
              <span className="spec-value">{product.specs["Skin Type"]}</span>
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

export default function BeautyCarousel() {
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
        <h2 className="carousel-title">Beauty</h2>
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