import { useState, useEffect, useRef } from "react";
import "./Fragrances.css";

const products = [
  {
    "name": "Chanel N\u00b05 Eau de Parfum",
    "price": 149.99,
    "rating": 5.0,
    "brand": "Chanel",
    "img": "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral Aldehyde",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Women"
    },
    "desc": "The world's most iconic fragrance \u2014 a timeless floral aldehyde with notes of jasmine, rose, and sandalwood.",
    "id": 1
  },
  {
    "name": "Dior Sauvage EDT",
    "price": 109.99,
    "rating": 4.5,
    "brand": "Dior",
    "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Fresh Spicy",
      "Concentration": "EDT",
      "Volume": "100 ml",
      "Gender": "Men"
    },
    "desc": "Bold and noble fragrance with fresh top notes of Calabrian bergamot and spicy ambroxan.",
    "id": 2
  },
  {
    "name": "YSL Black Opium",
    "price": 129.99,
    "rating": 4.5,
    "brand": "YSL",
    "img": "https://images.unsplash.com/photo-1549037615-3b7f2522c1ee?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral Gourmand",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Women"
    },
    "desc": "Addictive and sensual fragrance with notes of black coffee, vanilla, and white florals.",
    "id": 3
  },
  {
    "name": "Creed Aventus",
    "price": 445.0,
    "rating": 5.0,
    "brand": "Creed",
    "img": "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Fruity Chypre",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Men"
    },
    "desc": "Prestigious masculine fragrance with notes of pineapple, birch, musk, and oakmoss.",
    "id": 4
  },
  {
    "name": "Tom Ford Black Orchid",
    "price": 189.99,
    "rating": 4.5,
    "brand": "Tom Ford",
    "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Oriental Floral",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Unisex"
    },
    "desc": "Luxurious and exotic blend of black orchid, truffle, black plum, and dark chocolate.",
    "id": 5
  },
  {
    "name": "Jo Malone Peony & Blush Suede",
    "price": 159.99,
    "rating": 4.5,
    "brand": "Jo Malone",
    "img": "https://images.unsplash.com/photo-1549037615-3b7f2522c1ee?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral",
      "Concentration": "Cologne",
      "Volume": "100 ml",
      "Gender": "Women"
    },
    "desc": "Opulent floral cologne with lush peonies, red apple, jasmine, and rose on a suede base.",
    "id": 6
  },
  {
    "name": "Acqua di Gio Profumo",
    "price": 139.99,
    "rating": 4.5,
    "brand": "Giorgio Armani",
    "img": "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Aquatic Woody",
      "Concentration": "EDP",
      "Volume": "75 ml",
      "Gender": "Men"
    },
    "desc": "Deep and intense aquatic fragrance with patchouli incense and marine notes.",
    "id": 7
  },
  {
    "name": "Maison Margiela Replica",
    "price": 175.0,
    "rating": 4.5,
    "brand": "Maison Margiela",
    "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Woody Aquatic",
      "Concentration": "EDT",
      "Volume": "100 ml",
      "Gender": "Unisex"
    },
    "desc": "A scent memory of Sailing Day with notes of bergamot, bay leaf, and cedarwood.",
    "id": 8
  },
  {
    "name": "Versace Eros EDT",
    "price": 79.99,
    "rating": 4.0,
    "brand": "Versace",
    "img": "https://images.unsplash.com/photo-1549037615-3b7f2522c1ee?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Oriental Fougere",
      "Concentration": "EDT",
      "Volume": "100 ml",
      "Gender": "Men"
    },
    "desc": "Intense and vibrant fragrance with mint, green apple, tonka bean, and vanilla.",
    "id": 9
  },
  {
    "name": "Lanc\u00f4me La Vie Est Belle",
    "price": 119.99,
    "rating": 4.5,
    "brand": "Lanc\u00f4me",
    "img": "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral Gourmand",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Women"
    },
    "desc": "A joyful iris, patchouli, and praline fragrance that embodies happiness and freedom.",
    "id": 10
  },
  {
    "name": "Prada Luna Rossa Ocean",
    "price": 129.99,
    "rating": 4.0,
    "brand": "Prada",
    "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Aquatic Fougere",
      "Concentration": "EDP",
      "Volume": "100 ml",
      "Gender": "Men"
    },
    "desc": "Fresh and modern aquatic fragrance with ambrette, iris, and woody ambers.",
    "id": 11
  },
  {
    "name": "Viktor & Rolf Flowerbomb",
    "price": 149.99,
    "rating": 5.0,
    "brand": "Viktor & Rolf",
    "img": "https://images.unsplash.com/photo-1549037615-3b7f2522c1ee?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral Oriental",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Women"
    },
    "desc": "An explosion of flowers \u2014 jasmine, rose, freesia, and orchid on a warm patchouli base.",
    "id": 12
  },
  {
    "name": "Herm\u00e8s Terre d'Herm\u00e8s",
    "price": 159.99,
    "rating": 4.5,
    "brand": "Herm\u00e8s",
    "img": "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Woody Citrus",
      "Concentration": "EDT",
      "Volume": "100 ml",
      "Gender": "Men"
    },
    "desc": "A mineral, woody, and vegetal fragrance that captures the raw energy of earth and sky.",
    "id": 13
  },
  {
    "name": "Guerlain Mon Guerlain",
    "price": 109.99,
    "rating": 4.0,
    "brand": "Guerlain",
    "img": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral Gourmand",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Women"
    },
    "desc": "A dreamy, romantic fragrance with lavender, vanilla, sandalwood, and white musk.",
    "id": 14
  },
  {
    "name": "Byredo Gypsy Water",
    "price": 215.0,
    "rating": 4.5,
    "brand": "Byredo",
    "img": "https://images.unsplash.com/photo-1549037615-3b7f2522c1ee?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Woody Floral",
      "Concentration": "EDP",
      "Volume": "50 ml",
      "Gender": "Unisex"
    },
    "desc": "Free-spirited nomadic scent with bergamot, pepper, incense, and warm sandalwood base.",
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
              <span className="spec-label">Concentration</span>
              <span className="spec-value">{product.specs["Concentration"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Volume</span>
              <span className="spec-value">{product.specs["Volume"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Gender</span>
              <span className="spec-value">{product.specs["Gender"]}</span>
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

export default function FragrancesCarousel() {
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
        <h2 className="carousel-title">Fragrances</h2>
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