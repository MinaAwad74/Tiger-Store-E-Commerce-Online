import { useState, useEffect, useRef } from "react";
import "./WomensJewellery.css";

const products = [
  {
    "name": "Diamond Solitaire Ring",
    "price": 1499.99,
    "rating": 5.0,
    "brand": "Tiffany & Co.",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ring",
      "Material": "Platinum",
      "Stone": "Diamond 0.5ct",
      "Occasion": "Engagement / Formal"
    },
    "desc": "Classic Tiffany solitaire with a round brilliant diamond in a six-prong platinum setting.",
    "id": 1
  },
  {
    "name": "Gold Huggie Hoop Earrings",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Mejuri",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Earrings",
      "Material": "14k Solid Gold",
      "Stone": "None",
      "Occasion": "Everyday"
    },
    "desc": "Petite 14k solid gold huggie hoops with a seamless closure \u2014 the perfect everyday earring.",
    "id": 2
  },
  {
    "name": "Pearl Strand Necklace",
    "price": 299.99,
    "rating": 4.5,
    "brand": "Mikimoto",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Necklace",
      "Material": "Sterling Silver",
      "Stone": "Akoya Pearl",
      "Occasion": "Formal"
    },
    "desc": "Classic 7-7.5mm Akoya pearl strand necklace with an 18k white gold clasp.",
    "id": 3
  },
  {
    "name": "Emerald Gold Bracelet",
    "price": 349.99,
    "rating": 4.5,
    "brand": "Monica Vinader",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bracelet",
      "Material": "18k Gold Vermeil",
      "Stone": "Emerald",
      "Occasion": "Special Occasion"
    },
    "desc": "Delicate 18k gold-vermeil tennis bracelet set with faceted natural emerald stones.",
    "id": 4
  },
  {
    "name": "Layered Chain Necklace",
    "price": 49.99,
    "rating": 4.5,
    "brand": "BaubleBar",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Necklace",
      "Material": "Gold-Plated Brass",
      "Stone": "None",
      "Occasion": "Everyday"
    },
    "desc": "Three-strand layered chain necklace with mixed textures \u2014 cable, paperclip, and curb.",
    "id": 5
  },
  {
    "name": "Sapphire Stud Earrings",
    "price": 199.99,
    "rating": 4.5,
    "brand": "Pandora",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Earrings",
      "Material": "Sterling Silver",
      "Stone": "Lab Sapphire",
      "Occasion": "Everyday / Formal"
    },
    "desc": "Prong-set lab-grown sapphire studs in a sterling silver four-claw setting.",
    "id": 6
  },
  {
    "name": "Rose Gold Signet Ring",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Missoma",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ring",
      "Material": "18k Rose Gold Vermeil",
      "Stone": "None",
      "Occasion": "Everyday"
    },
    "desc": "Classic beveled-edge signet ring in 18k rose gold vermeil \u2014 timeless and personalizable.",
    "id": 7
  },
  {
    "name": "Charm Bracelet Silver",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Pandora",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Charm Bracelet",
      "Material": "Sterling Silver",
      "Stone": "Various",
      "Occasion": "Everyday"
    },
    "desc": "Classic Pandora snake chain charm bracelet with a barrel clasp for adding moments.",
    "id": 8
  },
  {
    "name": "Freshwater Pearl Earrings",
    "price": 49.99,
    "rating": 4.5,
    "brand": "Cultured",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Earrings",
      "Material": "Sterling Silver",
      "Stone": "Freshwater Pearl",
      "Occasion": "Everyday"
    },
    "desc": "Dangling freshwater pearl drop earrings with sterling silver hooks \u2014 effortlessly elegant.",
    "id": 9
  },
  {
    "name": "Turquoise Cuff Bracelet",
    "price": 89.99,
    "rating": 4.0,
    "brand": "Alex and Ani",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cuff Bracelet",
      "Material": "Gold-Plated Brass",
      "Stone": "Turquoise",
      "Occasion": "Casual"
    },
    "desc": "Semi-precious turquoise cuff in a hammered gold-plated brass setting with boho charm.",
    "id": 10
  },
  {
    "name": "Diamond Tennis Bracelet",
    "price": 1999.99,
    "rating": 5.0,
    "brand": "Cartier",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tennis Bracelet",
      "Material": "18k White Gold",
      "Stone": "Diamond 3ct Total",
      "Occasion": "Formal"
    },
    "desc": "Timeless Cartier diamond tennis bracelet with prong-set round brilliants in white gold.",
    "id": 11
  },
  {
    "name": "Gold Ear Cuff Set",
    "price": 39.99,
    "rating": 4.0,
    "brand": "Mejuri",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ear Cuff",
      "Material": "14k Gold Fill",
      "Stone": "None",
      "Occasion": "Everyday"
    },
    "desc": "Non-piercing ear cuff set in 14k gold fill \u2014 stack them for an edgy-chic look.",
    "id": 12
  },
  {
    "name": "Ruby Heart Pendant Necklace",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Kay Jewelers",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Pendant Necklace",
      "Material": "Sterling Silver",
      "Stone": "Lab Ruby",
      "Occasion": "Gift / Special Occasion"
    },
    "desc": "Heart-shaped lab-created ruby pendant on a dainty sterling silver chain \u2014 romantic and vibrant.",
    "id": 13
  },
  {
    "name": "Hoop Earrings Large Gold",
    "price": 69.99,
    "rating": 4.5,
    "brand": "Gorjana",
    "img": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Hoop Earrings",
      "Material": "18k Gold Plated",
      "Stone": "None",
      "Occasion": "Everyday"
    },
    "desc": "Large 50mm lightweight gold hoop earrings \u2014 a wardrobe staple that elevates any look.",
    "id": 14
  },
  {
    "name": "Moonstone Ring",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Catbird",
    "img": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Ring",
      "Material": "14k Yellow Gold",
      "Stone": "Rainbow Moonstone",
      "Occasion": "Everyday / Gift"
    },
    "desc": "Delicate 14k yellow gold ring with a glowing oval rainbow moonstone \u2014 ethereal and unique.",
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
              <span className="spec-label">Stone</span>
              <span className="spec-value">{product.specs["Stone"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Occasion</span>
              <span className="spec-value">{product.specs["Occasion"]}</span>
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

export default function WomensJewelleryCarousel() {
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
        <h2 className="carousel-title">Womens Jewellery</h2>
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