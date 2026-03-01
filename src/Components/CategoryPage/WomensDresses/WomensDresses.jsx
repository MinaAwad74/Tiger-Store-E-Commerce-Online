import { useState, useEffect, useRef } from "react";
import "./WomensDresses.css";

const products = [
  {
    "name": "Floral Midi Wrap Dress",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Reformation",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wrap Dress",
      "Material": "Tencel",
      "Length": "Midi",
      "Size": "XS"
    },
    "desc": "Flowy floral wrap dress in sustainable Tencel with adjustable belt and deep V-neckline.",
    "id": 1
  },
  {
    "name": "Little Black Dress",
    "price": 119.99,
    "rating": 5.0,
    "brand": "Toteme",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sheath Dress",
      "Material": "Viscose Crepe",
      "Length": "Midi",
      "Size": "XS"
    },
    "desc": "The timeless LBD \u2014 sleeveless crepe sheath with a clean silhouette and invisible zip.",
    "id": 2
  },
  {
    "name": "Cotton Sundress",
    "price": 54.99,
    "rating": 4.0,
    "brand": "Madewell",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sundress",
      "Material": "100% Cotton",
      "Length": "Mini",
      "Size": "S"
    },
    "desc": "Breezy smocked-bodice sundress in soft cotton with adjustable spaghetti straps.",
    "id": 3
  },
  {
    "name": "Satin Slip Dress",
    "price": 69.99,
    "rating": 4.5,
    "brand": "Vince",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Slip Dress",
      "Material": "100% Satin",
      "Length": "Midi",
      "Size": "XS"
    },
    "desc": "Effortless bias-cut satin slip dress with a deep V-neckline and adjustable thin straps.",
    "id": 4
  },
  {
    "name": "Linen Shirt Dress",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Everlane",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Shirt Dress",
      "Material": "100% Linen",
      "Length": "Midi",
      "Size": "M"
    },
    "desc": "Relaxed-fit linen shirt dress with a belted waist and button-front placket.",
    "id": 5
  },
  {
    "name": "Flowy Boho Maxi Dress",
    "price": 64.99,
    "rating": 4.5,
    "brand": "Free People",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Maxi Dress",
      "Material": "Chiffon",
      "Length": "Maxi",
      "Size": "XS"
    },
    "desc": "Free-spirited chiffon maxi with tiered ruffles, smocked bodice, and adjustable straps.",
    "id": 6
  },
  {
    "name": "Sweater Knit Midi Dress",
    "price": 94.99,
    "rating": 4.5,
    "brand": "COS",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Knit Dress",
      "Material": "Merino Wool Blend",
      "Length": "Midi",
      "Size": "S"
    },
    "desc": "Turtleneck sweater dress with a ribbed merino wool-blend fabric and relaxed silhouette.",
    "id": 7
  },
  {
    "name": "Sequin Cocktail Dress",
    "price": 149.99,
    "rating": 4.5,
    "brand": "ASOS",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cocktail Dress",
      "Material": "Sequin on Mesh",
      "Length": "Mini",
      "Size": "XS"
    },
    "desc": "All-over iridescent sequin mini dress with a cowl neckline and side ruching.",
    "id": 8
  },
  {
    "name": "Ditsy Floral Tea Dress",
    "price": 49.99,
    "rating": 4.0,
    "brand": "& Other Stories",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tea Dress",
      "Material": "Viscose",
      "Length": "Midi",
      "Size": "36"
    },
    "desc": "Vintage-style ditsy floral tea dress with a square neck and short puff sleeves.",
    "id": 9
  },
  {
    "name": "Power Suit Dress",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Theory",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blazer Dress",
      "Material": "Ponte Knit",
      "Length": "Mini",
      "Size": "2"
    },
    "desc": "Boss-babe blazer dress in stretch ponte with notch lapels and faux-front pockets.",
    "id": 10
  },
  {
    "name": "Off-Shoulder Ruffle Dress",
    "price": 74.99,
    "rating": 4.0,
    "brand": "Anthropologie",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mini Dress",
      "Material": "Cotton Voile",
      "Length": "Mini",
      "Size": "XS"
    },
    "desc": "Cotton voile mini with a draped off-shoulder ruffle and tiered hem for a romantic look.",
    "id": 11
  },
  {
    "name": "Velvet Slip Dress",
    "price": 84.99,
    "rating": 4.5,
    "brand": "Topshop",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Slip Dress",
      "Material": "Velvet",
      "Length": "Midi",
      "Size": "8"
    },
    "desc": "Luxuriously soft velvet midi slip dress with a V-neck and adjustable spaghetti straps.",
    "id": 12
  },
  {
    "name": "Broderie Anglaise Dress",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Mango",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Summer Dress",
      "Material": "Cotton Broderie Anglaise",
      "Length": "Midi",
      "Size": "XS"
    },
    "desc": "Romantic white broderie anglaise midi dress with flutter sleeves and a shirred back.",
    "id": 13
  },
  {
    "name": "Bodycon Bandage Dress",
    "price": 129.99,
    "rating": 4.0,
    "brand": "Herv\u00e9 L\u00e9ger",
    "img": "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bodycon Dress",
      "Material": "Bandage Knit",
      "Length": "Mini",
      "Size": "XS"
    },
    "desc": "Iconic bandage bodycon in signature HerveKnit \u2014 sculpting, stretchy, and unforgettable.",
    "id": 14
  },
  {
    "name": "Smock Midi Dress",
    "price": 44.99,
    "rating": 4.0,
    "brand": "H&M",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Smock Dress",
      "Material": "100% Viscose",
      "Length": "Midi",
      "Size": "S"
    },
    "desc": "Everyday smocked midi dress with a square neck and subtle floral print \u2014 easy summer style.",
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
              <span className="spec-label">Length</span>
              <span className="spec-value">{product.specs["Length"]}</span>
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

export default function WomensDressesCarousel() {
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
        <h2 className="carousel-title">Womens Dresses</h2>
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