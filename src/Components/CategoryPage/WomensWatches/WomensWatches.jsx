import { useState, useEffect, useRef } from "react";
import "./WomensWatches.css";

const products = [
  {
    "name": "Cartier Tank Solo",
    "price": 3250.0,
    "rating": 5.0,
    "brand": "Cartier",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz 690",
      "Case Material": "Stainless Steel",
      "Strap": "Leather",
      "Case Size": "27.4mm"
    },
    "desc": "Timeless rectangular Cartier Tank with a Roman numeral dial and cabochon crown sapphire.",
    "id": 1
  },
  {
    "name": "Rolex Datejust 31",
    "price": 9999.99,
    "rating": 5.0,
    "brand": "Rolex",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic 2236",
      "Case Material": "Oystersteel",
      "Strap": "Oyster Bracelet",
      "Case Size": "31mm"
    },
    "desc": "The quintessential Rolex for women \u2014 date window, fluted bezel, and perpetual movement.",
    "id": 2
  },
  {
    "name": "Apple Watch Ultra 2",
    "price": 799.99,
    "rating": 4.5,
    "brand": "Apple",
    "img": "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Digital S9 Chip",
      "Case Material": "Titanium",
      "Strap": "Alpine Loop",
      "Case Size": "49mm"
    },
    "desc": "Adventure smartwatch with 60-hour battery, precision dual GPS, and titanium case.",
    "id": 3
  },
  {
    "name": "Omega De Ville Prestige",
    "price": 4299.99,
    "rating": 4.5,
    "brand": "Omega",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz 1376",
      "Case Material": "Stainless Steel",
      "Strap": "Leather",
      "Case Size": "27.4mm"
    },
    "desc": "Elegant dress watch with a domed sapphire crystal, wave-pattern dial, and Roman numerals.",
    "id": 4
  },
  {
    "name": "Daniel Wellington Petite",
    "price": 229.99,
    "rating": 4.5,
    "brand": "Daniel Wellington",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz Miyota",
      "Case Material": "Stainless Steel",
      "Strap": "Mesh Bracelet",
      "Case Size": "28mm"
    },
    "desc": "Minimalist 28mm watch with a sunray dial, mesh bracelet, and interchangeable strap system.",
    "id": 5
  },
  {
    "name": "Fossil Carlie Mini Watch",
    "price": 119.99,
    "rating": 4.0,
    "brand": "Fossil",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz PC32",
      "Case Material": "Stainless Steel",
      "Strap": "Genuine Leather",
      "Case Size": "28mm"
    },
    "desc": "Slim profile mini watch with a feminine three-hand dial and genuine leather strap.",
    "id": 6
  },
  {
    "name": "Michele Deco Diamond Watch",
    "price": 1295.0,
    "rating": 4.5,
    "brand": "Michele",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz MWF18",
      "Case Material": "Stainless Steel",
      "Strap": "Satin",
      "Case Size": "36mm"
    },
    "desc": "Sparkling diamond-set case watch with a mother-of-pearl dial and interchangeable straps.",
    "id": 7
  },
  {
    "name": "Kate Spade Gramercy Watch",
    "price": 199.99,
    "rating": 4.5,
    "brand": "Kate Spade",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz",
      "Case Material": "Stainless Steel",
      "Strap": "Mesh Bracelet",
      "Case Size": "34mm"
    },
    "desc": "Playful Kate Spade watch with a spade logo at 12 o'clock and shimmery holographic dial.",
    "id": 8
  },
  {
    "name": "Longines Dolcevita Watch",
    "price": 1199.99,
    "rating": 4.5,
    "brand": "Longines",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz L229.2",
      "Case Material": "Stainless Steel",
      "Strap": "Leather",
      "Case Size": "29x21.5mm"
    },
    "desc": "Elegant rectangular 'sweet life' watch with Roman numerals and a sunray silver dial.",
    "id": 9
  },
  {
    "name": "MVMT Blush Gold Watch",
    "price": 95.0,
    "rating": 4.0,
    "brand": "MVMT",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz Miyota",
      "Case Material": "Stainless Steel",
      "Strap": "Genuine Leather",
      "Case Size": "32mm"
    },
    "desc": "Modern minimalist watch with a blush pink dial, rose gold indices, and slim profile.",
    "id": 10
  },
  {
    "name": "Seiko Prospex Speedtimer",
    "price": 399.99,
    "rating": 4.5,
    "brand": "Seiko",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Solar V192",
      "Case Material": "Stainless Steel",
      "Strap": "Stainless Steel",
      "Case Size": "38mm"
    },
    "desc": "Solar-powered chronograph with a tachymeter bezel \u2014 sporty, precise, and never needs a battery.",
    "id": 11
  },
  {
    "name": "Gucci G-Timeless Watch",
    "price": 875.0,
    "rating": 4.5,
    "brand": "Gucci",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz YA126401",
      "Case Material": "Stainless Steel",
      "Strap": "Bracelet",
      "Case Size": "27mm"
    },
    "desc": "Iconic Gucci bee motif watch with a silver-tone bracelet and contemporary design.",
    "id": 12
  },
  {
    "name": "Hamilton Jazzmaster Lady",
    "price": 749.99,
    "rating": 4.5,
    "brand": "Hamilton",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic H-10",
      "Case Material": "Stainless Steel",
      "Strap": "Leather",
      "Case Size": "34mm"
    },
    "desc": "Swiss automatic ladies watch with an 80-hour power reserve and open-caseback display.",
    "id": 13
  },
  {
    "name": "Bulova Curv Chronograph",
    "price": 449.99,
    "rating": 4.0,
    "brand": "Bulova",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz 262kHz",
      "Case Material": "Stainless Steel",
      "Strap": "Rubber",
      "Case Size": "44mm"
    },
    "desc": "First curved chronograph movement that follows the curve of the wrist \u2014 innovative and sporty.",
    "id": 14
  },
  {
    "name": "Tissot T-My Lady Watch",
    "price": 349.99,
    "rating": 4.5,
    "brand": "Tissot",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz ETA 956.032",
      "Case Material": "Stainless Steel",
      "Strap": "Satin",
      "Case Size": "29mm"
    },
    "desc": "Elegant ladies watch with a diamond-set bezel, mother-of-pearl dial, and satin strap.",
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
              <span className="spec-label">Movement</span>
              <span className="spec-value">{product.specs["Movement"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Case Material</span>
              <span className="spec-value">{product.specs["Case Material"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Strap</span>
              <span className="spec-value">{product.specs["Strap"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Case Size</span>
              <span className="spec-value">{product.specs["Case Size"]}</span>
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

export default function WomensWatchesCarousel() {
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
        <h2 className="carousel-title">Womens Watches</h2>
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