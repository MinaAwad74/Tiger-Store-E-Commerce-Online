import { useState, useEffect, useRef } from "react";
import "./Groceries.css";

const products = [
  {
    "name": "Organic Extra Virgin Olive Oil",
    "price": 18.99,
    "rating": 5.0,
    "brand": "California Olive Ranch",
    "img": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cooking Oil",
      "Weight": "750 ml",
      "Origin": "California, USA",
      "Organic": "Yes"
    },
    "desc": "Cold-pressed, certified organic extra virgin olive oil with a fresh, fruity flavor profile.",
    "id": 1
  },
  {
    "name": "Manuka Honey MGO 400+",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Comvita",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Honey",
      "Weight": "250 g",
      "Origin": "New Zealand",
      "Organic": "No"
    },
    "desc": "Premium New Zealand Manuka honey with certified MGO 400+ potency and authentic UMF rating.",
    "id": 2
  },
  {
    "name": "Parmigiano Reggiano DOP",
    "price": 22.99,
    "rating": 4.5,
    "brand": "Zanetti",
    "img": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cheese",
      "Weight": "200 g",
      "Origin": "Italy",
      "Organic": "No"
    },
    "desc": "Authentic 24-month aged Parmigiano Reggiano DOP \u2014 sharp, nutty, and crumbly perfection.",
    "id": 3
  },
  {
    "name": "Himalayan Pink Salt",
    "price": 8.99,
    "rating": 4.5,
    "brand": "SaltWorks",
    "img": "https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Salt",
      "Weight": "1 kg",
      "Origin": "Pakistan",
      "Organic": "Yes"
    },
    "desc": "Pure Himalayan pink salt crystals, unrefined and mineral-rich, perfect for cooking and seasoning.",
    "id": 4
  },
  {
    "name": "Matcha Green Tea Powder",
    "price": 24.99,
    "rating": 4.5,
    "brand": "Ippodo",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tea Powder",
      "Weight": "40 g",
      "Origin": "Japan",
      "Organic": "Yes"
    },
    "desc": "Ceremonial-grade Uji matcha powder with a vibrant green color and smooth, umami-rich taste.",
    "id": 5
  },
  {
    "name": "Cold Brew Coffee Bags",
    "price": 16.99,
    "rating": 4.5,
    "brand": "Chameleon",
    "img": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Coffee",
      "Weight": "280 g",
      "Origin": "Colombia",
      "Organic": "Yes"
    },
    "desc": "Organic single-origin coffee bags designed for cold brew \u2014 smooth, low-acid, and delicious.",
    "id": 6
  },
  {
    "name": "Almond Butter Crunchy",
    "price": 12.99,
    "rating": 4.5,
    "brand": "Justin's",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Nut Butter",
      "Weight": "454 g",
      "Origin": "USA",
      "Organic": "No"
    },
    "desc": "Crunchy almond butter made with dry-roasted almonds and just a touch of palm fruit oil.",
    "id": 7
  },
  {
    "name": "Basmati Rice Premium",
    "price": 9.99,
    "rating": 4.0,
    "brand": "Daawat",
    "img": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Rice",
      "Weight": "2 kg",
      "Origin": "India",
      "Organic": "No"
    },
    "desc": "Aged extra-long grain basmati rice with a distinctive aroma and fluffy, non-sticky texture.",
    "id": 8
  },
  {
    "name": "Arborio Risotto Rice",
    "price": 7.99,
    "rating": 4.5,
    "brand": "Riso Gallo",
    "img": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Rice",
      "Weight": "1 kg",
      "Origin": "Italy",
      "Organic": "No"
    },
    "desc": "Premium Italian arborio rice \u2014 the classic choice for a creamy, perfectly textured risotto.",
    "id": 9
  },
  {
    "name": "Dark Chocolate 85%",
    "price": 6.99,
    "rating": 5.0,
    "brand": "Lindt",
    "img": "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Chocolate",
      "Weight": "100 g",
      "Origin": "Switzerland",
      "Organic": "No"
    },
    "desc": "Intense and smooth 85% dark chocolate with complex cocoa notes and a rich, lingering finish.",
    "id": 10
  },
  {
    "name": "Tahini Sesame Paste",
    "price": 11.99,
    "rating": 4.5,
    "brand": "Soom Foods",
    "img": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Paste",
      "Weight": "340 g",
      "Origin": "Ethiopia",
      "Organic": "Yes"
    },
    "desc": "Premium single-origin Ethiopian white sesame tahini \u2014 smooth, nutty, and versatile.",
    "id": 11
  },
  {
    "name": "Quinoa Tri-Color Blend",
    "price": 9.99,
    "rating": 4.0,
    "brand": "Ancient Harvest",
    "img": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Grain",
      "Weight": "680 g",
      "Origin": "Peru / Bolivia",
      "Organic": "Yes"
    },
    "desc": "Organic tri-color quinoa blend \u2014 a complete protein source with all nine essential amino acids.",
    "id": 12
  },
  {
    "name": "Greek Kalamata Olives",
    "price": 8.49,
    "rating": 4.5,
    "brand": "Divina",
    "img": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Olives",
      "Weight": "340 g",
      "Origin": "Greece",
      "Organic": "No"
    },
    "desc": "Authentic Kalamata olives from Greece, marinated in extra virgin olive oil and herbs.",
    "id": 13
  },
  {
    "name": "Organic Apple Cider Vinegar",
    "price": 10.99,
    "rating": 4.5,
    "brand": "Bragg",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vinegar",
      "Weight": "946 ml",
      "Origin": "USA",
      "Organic": "Yes"
    },
    "desc": "Raw, unfiltered organic apple cider vinegar with the mother \u2014 naturally cloudy and nutrient-rich.",
    "id": 14
  },
  {
    "name": "Truffle Sea Salt",
    "price": 19.99,
    "rating": 4.5,
    "brand": "Urbani Truffles",
    "img": "https://images.unsplash.com/photo-1571748982800-fa51082c2224?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Salt",
      "Weight": "90 g",
      "Origin": "Italy",
      "Organic": "No"
    },
    "desc": "Gourmet sea salt infused with aromatic Italian black truffle \u2014 a finishing touch for any dish.",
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
              <span className="spec-label">Weight</span>
              <span className="spec-value">{product.specs["Weight"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Origin</span>
              <span className="spec-value">{product.specs["Origin"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Organic</span>
              <span className="spec-value">{product.specs["Organic"]}</span>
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

export default function GroceriesCarousel() {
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
        <h2 className="carousel-title">Groceries</h2>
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