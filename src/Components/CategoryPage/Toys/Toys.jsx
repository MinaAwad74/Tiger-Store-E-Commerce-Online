import { useState, useEffect, useRef } from "react";
import "./Toys.css";

const products = [
  {
    "name": "LEGO Technic Bugatti Chiron",
    "price": 349.99,
    "rating": 5.0,
    "brand": "LEGO",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Building Set",
      "Age Range": "18+",
      "Material": "ABS Plastic",
      "Battery": "No"
    },
    "desc": "3,599-piece replica of the Bugatti Chiron with W16 engine, 8-speed gearbox, and operable spoiler.",
    "id": 1
  },
  {
    "name": "Barbie Dreamhouse 2024",
    "price": 199.99,
    "rating": 4.5,
    "brand": "Mattel",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Doll Playset",
      "Age Range": "3+",
      "Material": "Plastic",
      "Battery": "No"
    },
    "desc": "3-story, 9-room dollhouse with slide, elevator, and 75+ accessories including furniture and pool.",
    "id": 2
  },
  {
    "name": "Hot Wheels Track Builder",
    "price": 49.99,
    "rating": 4.5,
    "brand": "Hot Wheels",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Track Set",
      "Age Range": "6+",
      "Material": "Plastic / Die-Cast",
      "Battery": "No"
    },
    "desc": "360-piece modular track system with loops, curves, and jumps for custom car-racing layouts.",
    "id": 3
  },
  {
    "name": "DJI Mini 4 Pro Drone",
    "price": 759.99,
    "rating": 5.0,
    "brand": "DJI",
    "img": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Drone",
      "Age Range": "14+",
      "Material": "ABS / Carbon Fiber",
      "Battery": "34 min Flight"
    },
    "desc": "Sub-250g 4K 60fps drone with omnidirectional obstacle sensing and ActiveTrack 360.",
    "id": 4
  },
  {
    "name": "Nerf Ultra Pharaoh",
    "price": 59.99,
    "rating": 4.5,
    "brand": "Nerf",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blaster",
      "Age Range": "8+",
      "Material": "ABS Plastic",
      "Battery": "No"
    },
    "desc": "Premium gold-accented Nerf blaster with AccuStrike Ultra darts that fly 25 meters.",
    "id": 5
  },
  {
    "name": "Monopoly Board Game",
    "price": 29.99,
    "rating": 4.5,
    "brand": "Hasbro",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Board Game",
      "Age Range": "8+",
      "Material": "Cardboard / Plastic",
      "Battery": "No"
    },
    "desc": "Classic property-trading board game for 2\u20138 players with updated tokens and speed die.",
    "id": 6
  },
  {
    "name": "Mega Bloks Halo Warthog",
    "price": 44.99,
    "rating": 4.0,
    "brand": "Mega Bloks",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Building Set",
      "Age Range": "8+",
      "Material": "ABS Plastic",
      "Battery": "No"
    },
    "desc": "320-piece Halo Warthog buildable set with UNSC Marine micro-action figures and weapons.",
    "id": 7
  },
  {
    "name": "Furby Purple Interactive",
    "price": 69.99,
    "rating": 4.0,
    "brand": "Hasbro",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Interactive Toy",
      "Age Range": "6+",
      "Material": "ABS Plastic / Plush",
      "Battery": "4 AA"
    },
    "desc": "The original AI-powered interactive friend with 600+ responses that learns from you.",
    "id": 8
  },
  {
    "name": "Ravensburger 2000-pc Puzzle",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Ravensburger",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Jigsaw Puzzle",
      "Age Range": "12+",
      "Material": "Cardboard",
      "Battery": "No"
    },
    "desc": "2,000-piece precision-cut puzzle with Softclick technology for a perfect, seamless fit.",
    "id": 9
  },
  {
    "name": "Magna-Tiles 100-Piece Set",
    "price": 109.99,
    "rating": 5.0,
    "brand": "Magna-Tiles",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Magnetic Building Tiles",
      "Age Range": "3+",
      "Material": "Transparent ABS Plastic",
      "Battery": "No"
    },
    "desc": "100 colorful transparent magnetic building tiles \u2014 inspire creativity and STEM learning.",
    "id": 10
  },
  {
    "name": "Jenga Giant Hardwood",
    "price": 69.99,
    "rating": 4.5,
    "brand": "Jenga",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Stacking Game",
      "Age Range": "8+",
      "Material": "Hardwood",
      "Battery": "No"
    },
    "desc": "Giant hardwood Jenga set that stacks up to 5 feet high \u2014 the ultimate party game.",
    "id": 11
  },
  {
    "name": "Tamagotchi Smart Watch",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Bandai",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Digital Pet",
      "Age Range": "6+",
      "Material": "ABS Plastic",
      "Battery": "CR2032"
    },
    "desc": "Virtual pet watch with touch sensor, microphone, and built-in voice recognition for your Tama.",
    "id": 12
  },
  {
    "name": "Power Wheels Jeep Wrangler",
    "price": 349.99,
    "rating": 4.5,
    "brand": "Fisher-Price",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ride-On",
      "Age Range": "3\u20137",
      "Material": "ABS Plastic",
      "Battery": "12V"
    },
    "desc": "Kid-sized electric Jeep with 2-speed settings, FM radio, and pretend wrangler features.",
    "id": 13
  },
  {
    "name": "Osmo Genius Starter Kit",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Osmo",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Educational Toy",
      "Age Range": "6\u201310",
      "Material": "Plastic / Reflector",
      "Battery": "iPad Required"
    },
    "desc": "Award-winning STEM game system that merges physical tiles with digital iPad learning games.",
    "id": 14
  },
  {
    "name": "Soft Foam Puzzle Mat",
    "price": 24.99,
    "rating": 4.5,
    "brand": "Skip Hop",
    "img": "https://images.unsplash.com/photo-1558679908-541bcf1249ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Play Mat",
      "Age Range": "0+",
      "Material": "EVA Foam",
      "Battery": "No"
    },
    "desc": "36-piece interlocking foam floor mat with alphabet and number tiles \u2014 cushioned and non-toxic.",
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
              <span className="spec-label">Age Range</span>
              <span className="spec-value">{product.specs["Age Range"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Material</span>
              <span className="spec-value">{product.specs["Material"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Battery</span>
              <span className="spec-value">{product.specs["Battery"]}</span>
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

export default function ToysCarousel() {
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
        <h2 className="carousel-title">Toys</h2>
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