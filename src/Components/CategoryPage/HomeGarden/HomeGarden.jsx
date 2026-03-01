import { useState, useEffect, useRef } from "react";
import "./HomeGarden.css";

const products = [
  {
    "name": "Monstera Deliciosa Plant",
    "price": 29.99,
    "rating": 4.5,
    "brand": "Bloomscape",
    "img": "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Indoor Plant",
      "Material": "Live Plant",
      "Size": "Medium (60 cm)",
      "Color": "Green"
    },
    "desc": "The iconic Swiss cheese plant \u2014 a statement indoor plant that thrives in indirect light.",
    "id": 1
  },
  {
    "name": "Ceramic Planter Set",
    "price": 44.99,
    "rating": 4.5,
    "brand": "The Sill",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Planter",
      "Material": "Glazed Ceramic",
      "Size": "Set of 3",
      "Color": "White"
    },
    "desc": "Set of 3 minimalist glazed ceramic planters with drainage holes and matching trays.",
    "id": 2
  },
  {
    "name": "Garden Hose 30m",
    "price": 49.99,
    "rating": 4.0,
    "brand": "Gardena",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Garden Hose",
      "Material": "Reinforced Rubber",
      "Size": "30 m",
      "Color": "Green"
    },
    "desc": "Heavy-duty rubber garden hose with brass fittings, kink-resistant design, and 8 spray patterns.",
    "id": 3
  },
  {
    "name": "Raised Garden Bed Kit",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Vego Garden",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Garden Bed",
      "Material": "Galvanized Steel",
      "Size": "120x60x30 cm",
      "Color": "Sage Green"
    },
    "desc": "Modular metal raised garden bed kit \u2014 easy to assemble, durable, and rust-resistant.",
    "id": 4
  },
  {
    "name": "Outdoor Solar Lights Set",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Litom",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Solar Lights",
      "Material": "ABS Plastic",
      "Size": "Set of 8",
      "Color": "Warm White"
    },
    "desc": "Waterproof solar-powered garden path lights with auto on/off sensor and 8-hour illumination.",
    "id": 5
  },
  {
    "name": "Pruning Shears Professional",
    "price": 24.99,
    "rating": 4.5,
    "brand": "Felco",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Pruning Tool",
      "Material": "Hardened Steel",
      "Size": "21 cm",
      "Color": "Red / Silver"
    },
    "desc": "Swiss-made professional bypass pruning shears with hardened steel blades and ergonomic grip.",
    "id": 6
  },
  {
    "name": "Compost Bin 200L",
    "price": 59.99,
    "rating": 4.0,
    "brand": "Lifetime",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Compost Bin",
      "Material": "Recycled HDPE",
      "Size": "200 L",
      "Color": "Black"
    },
    "desc": "Large 200-liter compost bin made from UV-stabilized recycled plastic with secure locking lid.",
    "id": 7
  },
  {
    "name": "Hanging Macrame Planter",
    "price": 22.99,
    "rating": 4.5,
    "brand": "Mkono",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Hanging Planter",
      "Material": "Cotton Rope",
      "Size": "Set of 3",
      "Color": "Natural"
    },
    "desc": "Hand-knotted macrame wall hanging planters in 3 sizes \u2014 perfect for trailing plants.",
    "id": 8
  },
  {
    "name": "Garden Kneeler & Seat",
    "price": 39.99,
    "rating": 4.5,
    "brand": "Ohuhu",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Garden Kneeler",
      "Material": "Steel / EVA Foam",
      "Size": "60x30 cm",
      "Color": "Green"
    },
    "desc": "Foldable garden kneeler that converts into a seat with storage pockets on the sides.",
    "id": 9
  },
  {
    "name": "Water Can 10L",
    "price": 29.99,
    "rating": 4.0,
    "brand": "Haws",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Watering Can",
      "Material": "Galvanized Steel",
      "Size": "10 L",
      "Color": "Sage Green"
    },
    "desc": "Classic British galvanized steel watering can with a long spout for precise plant watering.",
    "id": 10
  },
  {
    "name": "Birdfeeder Station",
    "price": 54.99,
    "rating": 4.5,
    "brand": "Perky-Pet",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bird Feeder",
      "Material": "Powder-Coated Steel",
      "Size": "200 cm tall",
      "Color": "Black"
    },
    "desc": "Multi-feeder bird feeding station with 5 hooks, seed tray, and weather-vane topper.",
    "id": 11
  },
  {
    "name": "Succulent Arrangement Box",
    "price": 49.99,
    "rating": 5.0,
    "brand": "Succulent Studios",
    "img": "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Succulent Box",
      "Material": "Live Plants",
      "Size": "6-pack",
      "Color": "Assorted"
    },
    "desc": "Curated box of 6 hand-picked, rare succulents in 2-inch pots \u2014 perfect for home or gifting.",
    "id": 12
  },
  {
    "name": "Wind Spinner Garden Art",
    "price": 38.99,
    "rating": 4.0,
    "brand": "Regal Art & Gift",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Garden Ornament",
      "Material": "Stainless Steel",
      "Size": "120 cm",
      "Color": "Rainbow"
    },
    "desc": "Iridescent stainless steel wind spinner that creates mesmerizing rainbow patterns in the breeze.",
    "id": 13
  },
  {
    "name": "Greenhouse Mini Indoor",
    "price": 79.99,
    "rating": 4.5,
    "brand": "Nature's Hangout",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mini Greenhouse",
      "Material": "Steel / PVC Cover",
      "Size": "70x50x110 cm",
      "Color": "Green / Clear"
    },
    "desc": "4-tier indoor mini greenhouse with clear PVC cover and roll-up zipper for easy access.",
    "id": 14
  },
  {
    "name": "Garden Tool Set 5-Piece",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Radius Garden",
    "img": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tool Set",
      "Material": "Carbon Steel",
      "Size": "5 Pieces",
      "Color": "Teal"
    },
    "desc": "5-piece ergonomic garden tool set including trowel, cultivator, transplanter, weeder, and fork.",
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
              <span className="spec-label">Color</span>
              <span className="spec-value">{product.specs["Color"]}</span>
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

export default function HomeGardenCarousel() {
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
        <h2 className="carousel-title">Home & Garden</h2>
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