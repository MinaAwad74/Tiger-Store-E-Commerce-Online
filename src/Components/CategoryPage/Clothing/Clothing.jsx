import { useState, useEffect, useRef } from "react";
import "./Clothing.css";

const products = [
  {
    "name": "Classic White Oxford Shirt",
    "price": 39.99,
    "rating": 4.5,
    "brand": "Ralph Lauren",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shirt",
      "Material": "100% Cotton",
      "Size": "M",
      "Gender": "Men"
    },
    "desc": "Timeless oxford button-down shirt with a relaxed fit, perfect for business casual or weekend wear.",
    "id": 1
  },
  {
    "name": "Slim Fit Chino Trousers",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Zara",
    "img": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Trousers",
      "Material": "98% Cotton 2% Elastane",
      "Size": "32x32",
      "Gender": "Men"
    },
    "desc": "Slim-fit chino trousers with a clean silhouette and stretch fabric for all-day comfort.",
    "id": 2
  },
  {
    "name": "Floral Wrap Midi Dress",
    "price": 54.99,
    "rating": 4.5,
    "brand": "Anthropologie",
    "img": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress",
      "Material": "100% Viscose",
      "Size": "S",
      "Gender": "Women"
    },
    "desc": "Flowy floral wrap dress with a V-neckline and adjustable belt \u2014 perfect for any occasion.",
    "id": 3
  },
  {
    "name": "Graphic Print T-Shirt",
    "price": 22.99,
    "rating": 4.0,
    "brand": "H&M",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "T-Shirt",
      "Material": "100% Cotton",
      "Size": "L",
      "Gender": "Unisex"
    },
    "desc": "Relaxed-fit graphic tee with premium cotton fabric that keeps its shape wash after wash.",
    "id": 4
  },
  {
    "name": "High-Rise Skinny Jeans",
    "price": 59.99,
    "rating": 4.5,
    "brand": "Levi's",
    "img": "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Jeans",
      "Material": "99% Cotton 1% Elastane",
      "Size": "28x30",
      "Gender": "Women"
    },
    "desc": "Classic high-rise skinny jeans with a figure-flattering fit and authentic denim feel.",
    "id": 5
  },
  {
    "name": "Merino Wool Crewneck Sweater",
    "price": 79.99,
    "rating": 5.0,
    "brand": "J.Crew",
    "img": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sweater",
      "Material": "100% Merino Wool",
      "Size": "M",
      "Gender": "Men"
    },
    "desc": "Ultra-soft merino wool crewneck sweater that's lightweight, warm, and naturally odor-resistant.",
    "id": 6
  },
  {
    "name": "Satin Slip Skirt",
    "price": 44.99,
    "rating": 4.0,
    "brand": "Mango",
    "img": "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Skirt",
      "Material": "100% Satin",
      "Size": "XS",
      "Gender": "Women"
    },
    "desc": "Elegant bias-cut satin slip skirt with a midi length and smooth, luxurious drape.",
    "id": 7
  },
  {
    "name": "Bomber Jacket",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Nike",
    "img": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Jacket",
      "Material": "Polyester Shell",
      "Size": "L",
      "Gender": "Men"
    },
    "desc": "Lightweight bomber jacket with ribbed cuffs, a zip closure, and multiple utility pockets.",
    "id": 8
  },
  {
    "name": "Linen Blazer",
    "price": 99.99,
    "rating": 4.0,
    "brand": "Massimo Dutti",
    "img": "https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Blazer",
      "Material": "100% Linen",
      "Size": "40",
      "Gender": "Men"
    },
    "desc": "Structured linen blazer with a single-button closure \u2014 smart, breathable, and versatile.",
    "id": 9
  },
  {
    "name": "Ribbed Tank Top",
    "price": 18.99,
    "rating": 4.5,
    "brand": "Zara",
    "img": "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tank Top",
      "Material": "95% Cotton 5% Elastane",
      "Size": "S",
      "Gender": "Women"
    },
    "desc": "Fitted ribbed tank top with a scoop neck \u2014 a wardrobe staple that pairs with everything.",
    "id": 10
  },
  {
    "name": "Cargo Shorts",
    "price": 34.99,
    "rating": 3.5,
    "brand": "Gap",
    "img": "https://images.unsplash.com/photo-1562183241-b937e9d4cfa3?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Shorts",
      "Material": "100% Cotton",
      "Size": "32",
      "Gender": "Men"
    },
    "desc": "Relaxed-fit cargo shorts with multiple pockets and a drawstring waist for casual comfort.",
    "id": 11
  },
  {
    "name": "Oversized Hoodie",
    "price": 55.99,
    "rating": 4.5,
    "brand": "Adidas",
    "img": "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Hoodie",
      "Material": "80% Cotton 20% Polyester",
      "Size": "L",
      "Gender": "Unisex"
    },
    "desc": "Oversized fleece hoodie with a kangaroo pocket and adjustable drawstring for cozy everyday wear.",
    "id": 12
  },
  {
    "name": "Turtleneck Knit Top",
    "price": 42.99,
    "rating": 4.0,
    "brand": "COS",
    "img": "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Knit Top",
      "Material": "100% Cotton",
      "Size": "M",
      "Gender": "Women"
    },
    "desc": "Fine-knit turtleneck top with a relaxed silhouette \u2014 minimal, elegant, and timeless.",
    "id": 13
  },
  {
    "name": "Denim Jacket",
    "price": 64.99,
    "rating": 4.5,
    "brand": "Levi's",
    "img": "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Jacket",
      "Material": "100% Cotton Denim",
      "Size": "M",
      "Gender": "Unisex"
    },
    "desc": "Classic denim trucker jacket with chest pockets and adjustable button cuffs \u2014 a forever wardrobe piece.",
    "id": 14
  },
  {
    "name": "Wide-Leg Palazzo Trousers",
    "price": 48.99,
    "rating": 4.0,
    "brand": "Arket",
    "img": "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Trousers",
      "Material": "100% Linen",
      "Size": "S",
      "Gender": "Women"
    },
    "desc": "Flowy wide-leg palazzo trousers in breathable linen \u2014 effortlessly chic for any setting.",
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
              <span className="spec-label">Size</span>
              <span className="spec-value">{product.specs["Size"]}</span>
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

export default function ClothingCarousel() {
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
        <h2 className="carousel-title">Clothing</h2>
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