import { useState, useEffect, useRef } from "react";
import "./MensShoes.css";

const products = [
  {
    "name": "Nike Air Max 90",
    "price": 119.99,
    "rating": 4.5,
    "brand": "Nike",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sneakers",
      "Material": "Mesh / Leather",
      "Sole": "Rubber",
      "Size": "42"
    },
    "desc": "Iconic Air Max 90 with visible Air cushioning, a mesh upper, and timeless retro styling.",
    "id": 1
  },
  {
    "name": "Adidas Ultraboost 23",
    "price": 179.99,
    "rating": 5.0,
    "brand": "Adidas",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Running Shoes",
      "Material": "Primeknit+",
      "Sole": "Boost Foam",
      "Size": "43"
    },
    "desc": "Premium running shoes with Boost energy return, Primeknit upper, and LEP2 carbon plate.",
    "id": 2
  },
  {
    "name": "Timberland 6-inch Boots",
    "price": 199.99,
    "rating": 4.5,
    "brand": "Timberland",
    "img": "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Boots",
      "Material": "Nubuck Leather",
      "Sole": "Rubber Lug",
      "Size": "43"
    },
    "desc": "Iconic waterproof nubuck leather boot with a padded collar, insulated lining, and lug sole.",
    "id": 3
  },
  {
    "name": "Common Projects Achilles Low",
    "price": 449.99,
    "rating": 5.0,
    "brand": "Common Projects",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Leather Sneakers",
      "Material": "Full-Grain Leather",
      "Sole": "Rubber",
      "Size": "42"
    },
    "desc": "Minimalist luxury leather sneakers with gold serial number and clean white rubber sole.",
    "id": 4
  },
  {
    "name": "New Balance 574",
    "price": 89.99,
    "rating": 4.0,
    "brand": "New Balance",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Lifestyle Sneakers",
      "Material": "Suede / Mesh",
      "Sole": "ENCAP",
      "Size": "44"
    },
    "desc": "Classic New Balance 574 with ENCAP midsole technology and premium suede-mesh upper.",
    "id": 5
  },
  {
    "name": "Clarks Desert Boots",
    "price": 139.99,
    "rating": 4.5,
    "brand": "Clarks",
    "img": "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Chukka Boots",
      "Material": "Suede",
      "Sole": "Crepe",
      "Size": "42"
    },
    "desc": "Original two-eyelet chukka boot with a natural crepe sole \u2014 a style icon since 1950.",
    "id": 6
  },
  {
    "name": "Vans Old Skool",
    "price": 74.99,
    "rating": 4.5,
    "brand": "Vans",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Skate Shoes",
      "Material": "Canvas / Suede",
      "Sole": "Vulcanized",
      "Size": "43"
    },
    "desc": "Classic Vans skate shoe with the iconic side stripe, waffle outsole, and low-top silhouette.",
    "id": 7
  },
  {
    "name": "Church's Custom Grade Oxford",
    "price": 549.99,
    "rating": 5.0,
    "brand": "Church's",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Oxford Shoes",
      "Material": "Polished Calf Leather",
      "Sole": "Leather",
      "Size": "42"
    },
    "desc": "Handcrafted English Oxford shoes with a Goodyear welt construction and polished calf finish.",
    "id": 8
  },
  {
    "name": "Salomon XT-6 Trail",
    "price": 169.99,
    "rating": 4.5,
    "brand": "Salomon",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Trail Runners",
      "Material": "Synthetic Mesh",
      "Sole": "Contagrip",
      "Size": "43"
    },
    "desc": "Technical trail runner with Contagrip outsole, chassis frame, and cushioned Ortholite insole.",
    "id": 9
  },
  {
    "name": "Dr. Martens 1460 Boots",
    "price": 179.99,
    "rating": 4.5,
    "brand": "Dr. Martens",
    "img": "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Boots",
      "Material": "Smooth Leather",
      "Sole": "AirWair",
      "Size": "42"
    },
    "desc": "Iconic 8-eyelet Dr. Martens boots with air-cushioned AirWair sole and Goodyear welt.",
    "id": 10
  },
  {
    "name": "Birkenstock Boston Clogs",
    "price": 129.99,
    "rating": 4.0,
    "brand": "Birkenstock",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Clogs / Sandals",
      "Material": "Suede / Cork",
      "Sole": "EVA",
      "Size": "43"
    },
    "desc": "Classic closed-toe Birkenstock clog with anatomical cork footbed and suede upper.",
    "id": 11
  },
  {
    "name": "Merrell Moab 3 Hiking",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Merrell",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Hiking Shoes",
      "Material": "Suede / Mesh",
      "Sole": "Vibram",
      "Size": "44"
    },
    "desc": "Legendary hiking shoe with Vibram outsole, Kinetic Fit Base insole, and air cushion heel.",
    "id": 12
  },
  {
    "name": "On Cloud 5 Running",
    "price": 149.99,
    "rating": 5.0,
    "brand": "On Running",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Running Shoes",
      "Material": "Engineered Mesh",
      "Sole": "CloudTec",
      "Size": "43"
    },
    "desc": "Lightweight everyday running shoe with patented CloudTec\u00ae cushioning and Speedboard.",
    "id": 13
  },
  {
    "name": "Converse Chuck Taylor All Star",
    "price": 59.99,
    "rating": 4.5,
    "brand": "Converse",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "High-Top Sneakers",
      "Material": "Canvas",
      "Sole": "Rubber",
      "Size": "43"
    },
    "desc": "The original high-top canvas sneaker that defined a generation \u2014 an all-time icon.",
    "id": 14
  },
  {
    "name": "Allen Edmonds Park Avenue",
    "price": 399.99,
    "rating": 4.5,
    "brand": "Allen Edmonds",
    "img": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dress Shoes",
      "Material": "Calf Leather",
      "Sole": "Leather / Rubber",
      "Size": "42"
    },
    "desc": "American-crafted cap-toe Oxford with full-leather sole and Recraftable Goodyear welt.",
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
              <span className="spec-label">Sole</span>
              <span className="spec-value">{product.specs["Sole"]}</span>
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

export default function MensShoesCarousel() {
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
        <h2 className="carousel-title">Mens Shoes</h2>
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