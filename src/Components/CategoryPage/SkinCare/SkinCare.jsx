import { useState, useEffect, useRef } from "react";
import "./SkinCare.css";

const products = [
  {
    "name": "CeraVe Moisturizing Cream",
    "price": 17.99,
    "rating": 5.0,
    "brand": "CeraVe",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Moisturizer",
      "Skin Type": "Dry / Normal",
      "Key Ingredient": "Ceramides + Hyaluronic Acid",
      "Size": "454 g"
    },
    "desc": "Dermatologist-developed moisturizing cream with 3 essential ceramides and 24-hour hydration.",
    "id": 1
  },
  {
    "name": "La Roche-Posay SPF 50+",
    "price": 28.99,
    "rating": 4.5,
    "brand": "La Roche-Posay",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sunscreen",
      "Skin Type": "All Types",
      "Key Ingredient": "Mexoryl SX + XL",
      "Size": "50 ml"
    },
    "desc": "Invisible fluid sunscreen SPF 50+ with ultra-light texture \u2014 no white cast, water-resistant.",
    "id": 2
  },
  {
    "name": "The Ordinary Niacinamide 10%",
    "price": 9.99,
    "rating": 4.5,
    "brand": "The Ordinary",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Serum",
      "Skin Type": "Oily / Combination",
      "Key Ingredient": "Niacinamide + Zinc",
      "Size": "30 ml"
    },
    "desc": "High-strength 10% niacinamide serum that reduces pores, blemishes, and uneven skin tone.",
    "id": 3
  },
  {
    "name": "Glow Recipe Watermelon Toner",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Glow Recipe",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Toner",
      "Skin Type": "All Types",
      "Key Ingredient": "Watermelon Extract + AHA/BHA",
      "Size": "150 ml"
    },
    "desc": "Pore-refining toner with gentle AHA/BHA exfoliation and watermelon extract for a glass-skin finish.",
    "id": 4
  },
  {
    "name": "Paula's Choice BHA Exfoliant",
    "price": 32.99,
    "rating": 5.0,
    "brand": "Paula's Choice",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Exfoliant",
      "Skin Type": "Oily / Combination",
      "Key Ingredient": "2% Salicylic Acid",
      "Size": "118 ml"
    },
    "desc": "Legendary 2% BHA liquid exfoliant that unclogs pores, smoothes skin, and reduces blackheads.",
    "id": 5
  },
  {
    "name": "Tatcha The Water Cream",
    "price": 68.0,
    "rating": 4.5,
    "brand": "Tatcha",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Moisturizer",
      "Skin Type": "Oily / Combination",
      "Key Ingredient": "Hadasei-3 Complex",
      "Size": "50 ml"
    },
    "desc": "Lightweight oil-free water gel with Japanese botanicals that melts into a dewy, hydrated finish.",
    "id": 6
  },
  {
    "name": "Sunday Riley Good Genes",
    "price": 85.0,
    "rating": 4.5,
    "brand": "Sunday Riley",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Treatment",
      "Skin Type": "All Types",
      "Key Ingredient": "Lactic Acid",
      "Size": "15 ml"
    },
    "desc": "Cult-favorite lactic acid treatment that resurfaces, brightens, and plumps skin overnight.",
    "id": 7
  },
  {
    "name": "Drunk Elephant C-Firma Serum",
    "price": 78.0,
    "rating": 4.5,
    "brand": "Drunk Elephant",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vitamin C Serum",
      "Skin Type": "All Types",
      "Key Ingredient": "15% L-Ascorbic Acid",
      "Size": "30 ml"
    },
    "desc": "Potent vitamin C serum with ferulic acid and pumpkin ferment that brightens and firms skin.",
    "id": 8
  },
  {
    "name": "Klairs Gentle Black Foam",
    "price": 19.99,
    "rating": 4.5,
    "brand": "Klairs",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cleanser",
      "Skin Type": "All Types",
      "Key Ingredient": "Charcoal + Beta-Glucan",
      "Size": "120 ml"
    },
    "desc": "Low-pH gentle foam cleanser with activated charcoal that purifies without stripping moisture.",
    "id": 9
  },
  {
    "name": "First Aid Beauty Ultra Repair",
    "price": 38.0,
    "rating": 4.5,
    "brand": "First Aid Beauty",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Moisturizer",
      "Skin Type": "Dry / Sensitive",
      "Key Ingredient": "Oatmeal + Shea Butter",
      "Size": "170 g"
    },
    "desc": "Intensive moisturizing cream for dry and sensitive skin with colloidal oatmeal and shea butter.",
    "id": 10
  },
  {
    "name": "Belif True Cream Aqua Bomb",
    "price": 42.0,
    "rating": 4.5,
    "brand": "Belif",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Gel Cream",
      "Skin Type": "Oily / Normal",
      "Key Ingredient": "Lady's Mantle + Hyaluronic Acid",
      "Size": "50 ml"
    },
    "desc": "Lightweight gel-cream that delivers an intense burst of hydration with Korean herbal ingredients.",
    "id": 11
  },
  {
    "name": "Peach & Lily Glass Skin Serum",
    "price": 39.99,
    "rating": 4.0,
    "brand": "Peach & Lily",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Serum",
      "Skin Type": "All Types",
      "Key Ingredient": "Niacinamide + Peach Extract",
      "Size": "45 ml"
    },
    "desc": "Viral glass-skin serum with peach extract, niacinamide, and 77 skin-loving ingredients.",
    "id": 12
  },
  {
    "name": "COSRX Snail Mucin Essence",
    "price": 24.99,
    "rating": 5.0,
    "brand": "COSRX",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Essence",
      "Skin Type": "All Types",
      "Key Ingredient": "96% Snail Secretion",
      "Size": "100 ml"
    },
    "desc": "96% snail mucin essence that repairs damaged skin, fades marks, and intensely hydrates.",
    "id": 13
  },
  {
    "name": "Biossance Squalane + Vitamin C",
    "price": 72.0,
    "rating": 4.5,
    "brand": "Biossance",
    "img": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Eye Cream",
      "Skin Type": "All Types",
      "Key Ingredient": "Squalane + Vitamin C",
      "Size": "15 ml"
    },
    "desc": "Clean beauty eye cream that brightens dark circles, smoothes fine lines, and deeply hydrates.",
    "id": 14
  },
  {
    "name": "Youth To The People Superfood Cleanser",
    "price": 36.0,
    "rating": 4.5,
    "brand": "Youth To The People",
    "img": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cleanser",
      "Skin Type": "All Types",
      "Key Ingredient": "Kale + Green Tea + Spinach",
      "Size": "237 ml"
    },
    "desc": "Amino acid gel cleanser packed with antioxidant-rich superfoods that balance and cleanse.",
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
              <span className="spec-label">Skin Type</span>
              <span className="spec-value">{product.specs["Skin Type"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Key Ingredient</span>
              <span className="spec-value">{product.specs["Key Ingredient"]}</span>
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

export default function SkinCareCarousel() {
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
        <h2 className="carousel-title">Skin Care</h2>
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