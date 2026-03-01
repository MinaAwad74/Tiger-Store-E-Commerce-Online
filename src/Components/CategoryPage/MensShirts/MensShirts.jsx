import { useState, useEffect, useRef } from "react";
import "./MensShirts.css";

const products = [
  {
    "name": "Oxford Button-Down Shirt",
    "price": 54.99,
    "rating": 4.5,
    "brand": "Ralph Lauren",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Casual Shirt",
      "Material": "100% Cotton",
      "Fit": "Regular Fit",
      "Size": "M"
    },
    "desc": "Classic cotton Oxford button-down shirt with a chest pocket \u2014 versatile for casual and smart looks.",
    "id": 1
  },
  {
    "name": "Slim Fit Dress Shirt White",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Calvin Klein",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shirt",
      "Material": "100% Cotton",
      "Fit": "Slim Fit",
      "Size": "L"
    },
    "desc": "Crisp white slim-fit dress shirt with a spread collar and non-iron fabric for easy care.",
    "id": 2
  },
  {
    "name": "Flannel Plaid Shirt",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Pendleton",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Casual Shirt",
      "Material": "100% Wool",
      "Fit": "Regular Fit",
      "Size": "XL"
    },
    "desc": "Classic flannel plaid shirt in vibrant colors \u2014 warm, durable, and perfect for outdoor wear.",
    "id": 3
  },
  {
    "name": "Linen Short-Sleeve Shirt",
    "price": 39.99,
    "rating": 4.5,
    "brand": "J.Crew",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Summer Shirt",
      "Material": "100% Linen",
      "Fit": "Relaxed Fit",
      "Size": "M"
    },
    "desc": "Breathable linen short-sleeve shirt with a relaxed fit \u2014 ideal for warm weather and beach days.",
    "id": 4
  },
  {
    "name": "Chambray Button-Down",
    "price": 42.99,
    "rating": 4.0,
    "brand": "Gap",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Casual Shirt",
      "Material": "100% Cotton",
      "Fit": "Standard Fit",
      "Size": "L"
    },
    "desc": "Lightweight chambray shirt with a soft denim-like appearance and vintage-washed finish.",
    "id": 5
  },
  {
    "name": "Hawaiian Print Shirt",
    "price": 34.99,
    "rating": 4.0,
    "brand": "Reyn Spooner",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Resort Shirt",
      "Material": "Cotton / Rayon Blend",
      "Fit": "Regular Fit",
      "Size": "XL"
    },
    "desc": "Classic Hawaiian Aloha shirt with vibrant tropical print and coconut button placket.",
    "id": 6
  },
  {
    "name": "Denim Western Shirt",
    "price": 59.99,
    "rating": 4.5,
    "brand": "Wrangler",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Western Shirt",
      "Material": "100% Cotton Denim",
      "Fit": "Regular Fit",
      "Size": "L"
    },
    "desc": "Classic denim western shirt with pearl snap buttons, yoke detail, and front chest pockets.",
    "id": 7
  },
  {
    "name": "Merino Wool Shirt",
    "price": 89.99,
    "rating": 5.0,
    "brand": "Wool&Prince",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shirt",
      "Material": "100% Merino Wool",
      "Fit": "Slim Fit",
      "Size": "M"
    },
    "desc": "Luxurious merino wool dress shirt that resists odor, wrinkles, and regulates temperature.",
    "id": 8
  },
  {
    "name": "Poplin Stripe Shirt",
    "price": 47.99,
    "rating": 4.5,
    "brand": "Charles Tyrwhitt",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shirt",
      "Material": "100% Poplin Cotton",
      "Fit": "Slim Fit",
      "Size": "15.5"
    },
    "desc": "Fine stripe poplin dress shirt with single cuffs and a cutaway collar for a sharp look.",
    "id": 9
  },
  {
    "name": "Casual Henley Shirt",
    "price": 28.99,
    "rating": 4.0,
    "brand": "H&M",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Henley Shirt",
      "Material": "100% Cotton",
      "Fit": "Regular Fit",
      "Size": "M"
    },
    "desc": "Comfortable cotton henley with a 3-button placket and long sleeves \u2014 easy and effortless.",
    "id": 10
  },
  {
    "name": "Seersucker Shirt",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Southern Tide",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Casual Shirt",
      "Material": "100% Cotton Seersucker",
      "Fit": "Classic Fit",
      "Size": "L"
    },
    "desc": "Lightweight crinkled seersucker shirt with a stripe pattern \u2014 breathable and summer-ready.",
    "id": 11
  },
  {
    "name": "Tech Stretch Shirt",
    "price": 64.99,
    "rating": 4.5,
    "brand": "Untuckit",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Performance Shirt",
      "Material": "Stretch Nylon Blend",
      "Fit": "Slim Fit",
      "Size": "M"
    },
    "desc": "Performance stretch shirt designed to be worn untucked with 4-way stretch and moisture-wicking.",
    "id": 12
  },
  {
    "name": "Corduroy Overshirt",
    "price": 69.99,
    "rating": 4.0,
    "brand": "Carhartt",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Overshirt",
      "Material": "100% Cotton Corduroy",
      "Fit": "Relaxed Fit",
      "Size": "XL"
    },
    "desc": "Heavy-duty cotton corduroy overshirt with chest pockets and a warm brushed interior.",
    "id": 13
  },
  {
    "name": "Mandarin Collar Shirt",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Zara",
    "img": "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shirt",
      "Material": "100% Cotton",
      "Fit": "Slim Fit",
      "Size": "M"
    },
    "desc": "Modern mandarin collar shirt with a clean, minimalist design and premium cotton fabric.",
    "id": 14
  },
  {
    "name": "Paisley Print Shirt",
    "price": 38.99,
    "rating": 4.5,
    "brand": "Etro",
    "img": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Casual Shirt",
      "Material": "Silk Blend",
      "Fit": "Regular Fit",
      "Size": "L"
    },
    "desc": "Vibrant paisley print shirt with a silk-touch fabric and relaxed Italian silhouette.",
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

export default function MensShirtsCarousel() {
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
        <h2 className="carousel-title">Mens Shirts</h2>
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