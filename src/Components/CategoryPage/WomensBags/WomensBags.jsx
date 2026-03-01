import { useState, useEffect, useRef } from "react";
import "./WomensBags.css";

const products = [
  {
    "name": "Chanel Classic Flap Bag",
    "price": 8499.99,
    "rating": 5.0,
    "brand": "Chanel",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Shoulder Bag",
      "Material": "Quilted Lambskin",
      "Dimensions": "25x15x7 cm",
      "Closure": "CC Turn-Lock"
    },
    "desc": "The most iconic handbag in fashion \u2014 quilted lambskin with gold-tone CC hardware and chain strap.",
    "id": 1
  },
  {
    "name": "Louis Vuitton Neverfull MM",
    "price": 1950.0,
    "rating": 5.0,
    "brand": "Louis Vuitton",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tote Bag",
      "Material": "Monogram Canvas",
      "Dimensions": "31x28x14 cm",
      "Closure": "Open Top"
    },
    "desc": "The versatile Neverfull tote in signature LV Monogram canvas with removable clutch.",
    "id": 2
  },
  {
    "name": "Bottega Veneta Jodie",
    "price": 2800.0,
    "rating": 4.5,
    "brand": "Bottega Veneta",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Hobo Bag",
      "Material": "Intrecciato Nappa Leather",
      "Dimensions": "22x16x10 cm",
      "Closure": "Knotted Handle"
    },
    "desc": "Instantly recognizable woven intrecciato leather hobo with a single knotted handle.",
    "id": 3
  },
  {
    "name": "Loewe Puzzle Bag",
    "price": 3250.0,
    "rating": 4.5,
    "brand": "Loewe",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Crossbody Bag",
      "Material": "Calfskin Leather",
      "Dimensions": "24x10x16 cm",
      "Closure": "Zip + Flap"
    },
    "desc": "Geometric puzzle-construction bag with three compartments and leather handles and shoulder strap.",
    "id": 4
  },
  {
    "name": "Polene Numero Un Nano",
    "price": 395.0,
    "rating": 4.5,
    "brand": "Polene",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mini Shoulder Bag",
      "Material": "Pebbled Leather",
      "Dimensions": "17x11x8 cm",
      "Closure": "Flap Clip"
    },
    "desc": "Parisian-minimalist mini bag with textured leather, top handle, and adjustable chain strap.",
    "id": 5
  },
  {
    "name": "Coach Tabby Shoulder Bag",
    "price": 450.0,
    "rating": 4.5,
    "brand": "Coach",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Shoulder Bag",
      "Material": "Refined Calf Leather",
      "Dimensions": "26x16.5x7 cm",
      "Closure": "Turnlock Flap"
    },
    "desc": "Softly structured shoulder bag with a distinctive Coach Horse & Carriage closure.",
    "id": 6
  },
  {
    "name": "Tory Burch Lee Radziwill Bag",
    "price": 748.0,
    "rating": 4.5,
    "brand": "Tory Burch",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Satchel",
      "Material": "Pebbled Leather",
      "Dimensions": "30x18x12 cm",
      "Closure": "Top Zip"
    },
    "desc": "Elegant double-gusset satchel with top handles and removable shoulder strap.",
    "id": 7
  },
  {
    "name": "Mansur Gavriel Mini Bucket",
    "price": 465.0,
    "rating": 4.5,
    "brand": "Mansur Gavriel",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bucket Bag",
      "Material": "Vegetable-Tanned Leather",
      "Dimensions": "18x16 cm",
      "Closure": "Open Top + Drawstring"
    },
    "desc": "Minimalist Italian vegetable-tanned leather bucket bag \u2014 a Mansur Gavriel icon.",
    "id": 8
  },
  {
    "name": "YSL Loulou Puffer Bag",
    "price": 1990.0,
    "rating": 5.0,
    "brand": "Saint Laurent",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Chain Bag",
      "Material": "Quilted Lambskin",
      "Dimensions": "29x17x9 cm",
      "Closure": "YSL Flap"
    },
    "desc": "Diamond-quilted lambskin chain bag with gold YSL plaque and double-chain strap.",
    "id": 9
  },
  {
    "name": "Kate Spade Sam Icon Bag",
    "price": 228.0,
    "rating": 4.0,
    "brand": "Kate Spade",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Crossbody Bag",
      "Material": "Smooth Leather",
      "Dimensions": "23x15x6 cm",
      "Closure": "Flap Snap"
    },
    "desc": "Kate Spade's signature Sam bag in smooth leather with the iconic Spade logo and chain.",
    "id": 10
  },
  {
    "name": "Strathberry East/West Mini",
    "price": 315.0,
    "rating": 4.5,
    "brand": "Strathberry",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mini Bag",
      "Material": "Full-Grain Leather",
      "Dimensions": "23x9x7 cm",
      "Closure": "Bar Closure"
    },
    "desc": "Scottish luxury mini tote with signature bar closure and crossgrain leather detail.",
    "id": 11
  },
  {
    "name": "Madewell The Zip Tote",
    "price": 108.0,
    "rating": 4.5,
    "brand": "Madewell",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tote Bag",
      "Material": "Canvas + Leather Handles",
      "Dimensions": "36x28x12 cm",
      "Closure": "Top Zip"
    },
    "desc": "Everyday zip tote in 100% recycled canvas with pebbled leather handles and interior pockets.",
    "id": 12
  },
  {
    "name": "Wandler Hortensia Bag",
    "price": 545.0,
    "rating": 4.5,
    "brand": "Wandler",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Top Handle Bag",
      "Material": "Vegetable-Tanned Leather",
      "Dimensions": "21x14x9 cm",
      "Closure": "Zip Closure"
    },
    "desc": "Dutch-designed bicolor crescent bag with structured leather body and hand-stitched details.",
    "id": 13
  },
  {
    "name": "Vasic Bond Bag",
    "price": 425.0,
    "rating": 4.0,
    "brand": "Vasic",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mini Shoulder Bag",
      "Material": "Cactus Leather",
      "Dimensions": "20x13x6 cm",
      "Closure": "Magnetic Flap"
    },
    "desc": "Sustainable cactus-leather mini bag in a sleek architectural silhouette \u2014 modern luxury.",
    "id": 14
  },
  {
    "name": "Cuyana System Tote",
    "price": 225.0,
    "rating": 4.5,
    "brand": "Cuyana",
    "img": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Modular Tote",
      "Material": "Leather / Canvas",
      "Dimensions": "35x26x10 cm",
      "Closure": "Top Zip"
    },
    "desc": "Modular tote with interchangeable inserts \u2014 organize your work, gym, and travel in one bag.",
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
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">{product.specs["Dimensions"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Closure</span>
              <span className="spec-value">{product.specs["Closure"]}</span>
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

export default function WomensBagsCarousel() {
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
        <h2 className="carousel-title">Womens Bags</h2>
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