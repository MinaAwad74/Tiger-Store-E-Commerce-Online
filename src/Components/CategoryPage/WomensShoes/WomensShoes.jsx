import { useState, useEffect, useRef } from "react";
import "./WomensShoes.css";

const products = [
  {
    "name": "Jimmy Choo Pumps",
    "price": 799.99,
    "rating": 5.0,
    "brand": "Jimmy Choo",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Pumps",
      "Material": "Suede",
      "Heel Height": "10 cm",
      "Size": "38"
    },
    "desc": "Iconic pointed-toe suede stiletto pumps \u2014 the ultimate evening shoe for effortless elegance.",
    "id": 1
  },
  {
    "name": "Golden Goose Superstar",
    "price": 545.0,
    "rating": 4.5,
    "brand": "Golden Goose",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sneakers",
      "Material": "Star Leather",
      "Heel Height": "Flat",
      "Size": "38"
    },
    "desc": "Perfectly distressed Italian leather low-top sneakers with the iconic side star \u2014 luxury street style.",
    "id": 2
  },
  {
    "name": "Birkenstock Arizona Sandals",
    "price": 99.99,
    "rating": 4.5,
    "brand": "Birkenstock",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sandals",
      "Material": "Suede / Cork",
      "Heel Height": "Flat",
      "Size": "38"
    },
    "desc": "The original two-strap comfort sandal with Birkenstock's legendary contoured cork footbed.",
    "id": 3
  },
  {
    "name": "Manolo Blahnik Hangisi",
    "price": 1095.0,
    "rating": 5.0,
    "brand": "Manolo Blahnik",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Satin Pumps",
      "Material": "Silk Satin",
      "Heel Height": "9 cm",
      "Size": "37"
    },
    "desc": "The iconic Carrie Bradshaw pump \u2014 royal blue satin with a crystal-embellished buckle.",
    "id": 4
  },
  {
    "name": "Veja V-10 Sneakers",
    "price": 150.0,
    "rating": 4.5,
    "brand": "Veja",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sneakers",
      "Material": "Organic Cotton / B-Mesh",
      "Heel Height": "Flat",
      "Size": "38"
    },
    "desc": "Sustainable French sneakers made with organic cotton, wild rubber, and recycled materials.",
    "id": 5
  },
  {
    "name": "Sam Edelman Circus Mules",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Sam Edelman",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mules",
      "Material": "Synthetic Leather",
      "Heel Height": "Flat",
      "Size": "38"
    },
    "desc": "Modern pointed-toe mule with a square toe and croc-embossed synthetic leather upper.",
    "id": 6
  },
  {
    "name": "Louboutin So Kate Pumps",
    "price": 795.0,
    "rating": 5.0,
    "brand": "Christian Louboutin",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Pumps",
      "Material": "Patent Leather",
      "Heel Height": "12 cm",
      "Size": "37"
    },
    "desc": "The impossibly sleek So Kate in lacquered patent leather with the iconic red sole.",
    "id": 7
  },
  {
    "name": "Dr. Martens Jadon Platform",
    "price": 179.99,
    "rating": 4.5,
    "brand": "Dr. Martens",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Platform Boots",
      "Material": "Polished Leather",
      "Heel Height": "6 cm Platform",
      "Size": "38"
    },
    "desc": "Double-stack platform Dr. Martens boots with 8 eyelets, AirWair sole, and stitched welt.",
    "id": 8
  },
  {
    "name": "Madewell Boardwalk Sandals",
    "price": 79.99,
    "rating": 4.0,
    "brand": "Madewell",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Flat Sandals",
      "Material": "Leather",
      "Heel Height": "Flat",
      "Size": "8 US"
    },
    "desc": "Woven leather strap sandals with a lug outsole and padded footbed for all-day wear.",
    "id": 9
  },
  {
    "name": "Schutz Cadey Lee Heeled Mule",
    "price": 148.0,
    "rating": 4.5,
    "brand": "Schutz",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Heeled Mules",
      "Material": "Nappa Leather",
      "Heel Height": "7 cm",
      "Size": "38"
    },
    "desc": "Pointed-toe heeled mule in buttery nappa leather \u2014 elegant and surprisingly comfortable.",
    "id": 10
  },
  {
    "name": "New Balance 550 Women's",
    "price": 109.99,
    "rating": 4.5,
    "brand": "New Balance",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sneakers",
      "Material": "Leather / Mesh",
      "Heel Height": "Flat",
      "Size": "37"
    },
    "desc": "Retro basketball-inspired sneaker with a leather upper, padded collar, and cushioned sole.",
    "id": 11
  },
  {
    "name": "Aquazzura Wild Thing Mules",
    "price": 695.0,
    "rating": 5.0,
    "brand": "Aquazzura",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Feather Mules",
      "Material": "Suede / Feathers",
      "Heel Height": "8.5 cm",
      "Size": "37"
    },
    "desc": "Dreamy suede mules adorned with fluffy ostrich feathers at the toe \u2014 a true statement heel.",
    "id": 12
  },
  {
    "name": "Hunter Wellington Boots",
    "price": 160.0,
    "rating": 4.5,
    "brand": "Hunter",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Rain Boots",
      "Material": "Natural Rubber",
      "Heel Height": "4 cm",
      "Size": "38"
    },
    "desc": "Iconic Original Tall Wellington boots in natural rubber \u2014 waterproof and timeless in any rain.",
    "id": 13
  },
  {
    "name": "Superga 2750 Cotu Classic",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Superga",
    "img": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Canvas Sneakers",
      "Material": "Cotton Canvas",
      "Heel Height": "Flat",
      "Size": "38"
    },
    "desc": "The Italian icon \u2014 vulcanized rubber sole, canvas upper, and minimal silhouette since 1911.",
    "id": 14
  },
  {
    "name": "Zara Strappy Heeled Sandals",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Zara",
    "img": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Heeled Sandals",
      "Material": "Faux Suede",
      "Heel Height": "8 cm",
      "Size": "38"
    },
    "desc": "Minimal strappy heeled sandal in a versatile nude tone \u2014 perfect for dresses and jumpsuits.",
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
              <span className="spec-label">Heel Height</span>
              <span className="spec-value">{product.specs["Heel Height"]}</span>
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

export default function WomensShoesCarousel() {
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
        <h2 className="carousel-title">Womens Shoes</h2>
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