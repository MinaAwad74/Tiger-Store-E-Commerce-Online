import { useState, useEffect, useRef } from "react";
import "./MensWatches.css";

const products = [
  {
    "name": "Rolex Submariner",
    "price": 9999.99,
    "rating": 5.0,
    "brand": "Rolex",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic Cal. 3235",
      "Case Material": "Oystersteel",
      "Water Resistance": "300m",
      "Case Size": "41mm"
    },
    "desc": "The definitive dive watch \u2014 waterproof to 300m, rotating bezel, and iconic Cyclops lens.",
    "id": 1
  },
  {
    "name": "Omega Seamaster 300M",
    "price": 5299.99,
    "rating": 5.0,
    "brand": "Omega",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic Co-Axial",
      "Case Material": "Stainless Steel",
      "Water Resistance": "300m",
      "Case Size": "42mm"
    },
    "desc": "James Bond's choice \u2014 co-axial master chronometer certified to METAS standards.",
    "id": 2
  },
  {
    "name": "TAG Heuer Carrera Chronograph",
    "price": 3299.99,
    "rating": 4.5,
    "brand": "TAG Heuer",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic Calibre 16",
      "Case Material": "Stainless Steel",
      "Water Resistance": "100m",
      "Case Size": "41mm"
    },
    "desc": "Racing-inspired chronograph with tachymeter bezel and automatic in-house movement.",
    "id": 3
  },
  {
    "name": "Seiko Presage Cocktail",
    "price": 349.99,
    "rating": 4.5,
    "brand": "Seiko",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic 4R35",
      "Case Material": "Stainless Steel",
      "Water Resistance": "50m",
      "Case Size": "40.5mm"
    },
    "desc": "Beautiful enamel dial inspired by cocktails \u2014 elegant Japanese craftsmanship at an accessible price.",
    "id": 4
  },
  {
    "name": "IWC Portugieser Automatic",
    "price": 6999.99,
    "rating": 5.0,
    "brand": "IWC",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic 52010",
      "Case Material": "Stainless Steel",
      "Water Resistance": "30m",
      "Case Size": "42mm"
    },
    "desc": "Classic large-dial dress watch with a 7-day power reserve and see-through caseback.",
    "id": 5
  },
  {
    "name": "Casio G-Shock GA-2100",
    "price": 99.99,
    "rating": 4.5,
    "brand": "Casio",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Quartz",
      "Case Material": "Resin / Carbon",
      "Water Resistance": "200m",
      "Case Size": "45.4mm"
    },
    "desc": "CasiOak \u2014 ultra-slim G-Shock with carbon core guard structure and iconic octagonal bezel.",
    "id": 6
  },
  {
    "name": "Breitling Navitimer B01",
    "price": 8299.99,
    "rating": 4.5,
    "brand": "Breitling",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic B01",
      "Case Material": "Stainless Steel",
      "Water Resistance": "30m",
      "Case Size": "43mm"
    },
    "desc": "The pilot's chronograph with a slide rule bezel and COSC-certified in-house movement.",
    "id": 7
  },
  {
    "name": "Orient Bambino Automatic",
    "price": 149.99,
    "rating": 4.5,
    "brand": "Orient",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic F6724",
      "Case Material": "Stainless Steel",
      "Water Resistance": "30m",
      "Case Size": "40.5mm"
    },
    "desc": "Elegant dress watch with a domed crystal, sunray dial, and Japanese automatic movement.",
    "id": 8
  },
  {
    "name": "Patek Philippe Calatrava",
    "price": 24999.99,
    "rating": 5.0,
    "brand": "Patek Philippe",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Manual Cal. 215 PS",
      "Case Material": "18k White Gold",
      "Water Resistance": "30m",
      "Case Size": "38mm"
    },
    "desc": "The ultimate dress watch \u2014 a timeless round case, Calatrava cross, and ultra-thin movement.",
    "id": 9
  },
  {
    "name": "Longines HydroConquest",
    "price": 1199.99,
    "rating": 4.5,
    "brand": "Longines",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic L888.4",
      "Case Material": "Steel / Ceramic",
      "Water Resistance": "300m",
      "Case Size": "41mm"
    },
    "desc": "Swiss sports dive watch with ceramic bezel, helium escape valve, and COSC chronometer.",
    "id": 10
  },
  {
    "name": "Tudor Black Bay 58",
    "price": 3499.99,
    "rating": 5.0,
    "brand": "Tudor",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic MT5402",
      "Case Material": "Stainless Steel",
      "Water Resistance": "200m",
      "Case Size": "39mm"
    },
    "desc": "Compact vintage-inspired dive watch with in-house movement and 70-hour power reserve.",
    "id": 11
  },
  {
    "name": "Tissot PRX Powermatic 80",
    "price": 549.99,
    "rating": 4.5,
    "brand": "Tissot",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Automatic Powermatic 80",
      "Case Material": "Stainless Steel",
      "Water Resistance": "100m",
      "Case Size": "40mm"
    },
    "desc": "Integrated bracelet sports-dress watch with 80-hour power reserve at an exceptional value.",
    "id": 12
  },
  {
    "name": "Nomos Glash\u00fctte Tangente",
    "price": 1899.99,
    "rating": 4.5,
    "brand": "Nomos",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Manual DUW 1001",
      "Case Material": "Stainless Steel",
      "Water Resistance": "30m",
      "Case Size": "35mm"
    },
    "desc": "Bauhaus-inspired slim dress watch made in Glash\u00fctte, Germany with in-house calibre.",
    "id": 13
  },
  {
    "name": "Hamilton Khaki Field Mechanical",
    "price": 449.99,
    "rating": 4.5,
    "brand": "Hamilton",
    "img": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "Manual H-50",
      "Case Material": "Stainless Steel",
      "Water Resistance": "100m",
      "Case Size": "38mm"
    },
    "desc": "Military-inspired field watch with 80-hour power reserve and direct seconds hand.",
    "id": 14
  },
  {
    "name": "Garmin Fenix 7X Solar",
    "price": 999.99,
    "rating": 4.5,
    "brand": "Garmin",
    "img": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=85&fit=crop",
    "specs": {
      "Movement": "GPS Smartwatch",
      "Case Material": "Titanium",
      "Water Resistance": "100m",
      "Case Size": "51mm"
    },
    "desc": "Multisport GPS smartwatch with solar charging, topographic maps, and 37-day battery.",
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
              <span className="spec-label">Movement</span>
              <span className="spec-value">{product.specs["Movement"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Case Material</span>
              <span className="spec-value">{product.specs["Case Material"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Water Resistance</span>
              <span className="spec-value">{product.specs["Water Resistance"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Case Size</span>
              <span className="spec-value">{product.specs["Case Size"]}</span>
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

export default function MensWatchesCarousel() {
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
        <h2 className="carousel-title">Mens Watches</h2>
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