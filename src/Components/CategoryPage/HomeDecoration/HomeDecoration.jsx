import { useState, useEffect, useRef } from "react";
import "./HomeDecoration.css";

const products = [
  {
    "name": "Abstract Canvas Wall Art",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Oliver Gal",
    "img": "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wall Art",
      "Material": "Canvas / Wood Frame",
      "Dimensions": "60x80 cm",
      "Color": "Multicolor"
    },
    "desc": "Large abstract canvas print with vibrant colors and a gallery-wrapped wooden frame \u2014 ready to hang.",
    "id": 1
  },
  {
    "name": "Linen Throw Pillow Set",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Crate & Barrel",
    "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Throw Pillows",
      "Material": "100% Linen",
      "Dimensions": "45x45 cm",
      "Color": "Sand Beige"
    },
    "desc": "Set of 2 pure linen cushion covers with invisible zipper \u2014 minimalist, textured, and elegant.",
    "id": 2
  },
  {
    "name": "Scented Soy Wax Candle",
    "price": 34.99,
    "rating": 5.0,
    "brand": "Voluspa",
    "img": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Candle",
      "Material": "Coconut / Soy Wax",
      "Dimensions": "9 cm height",
      "Color": "Cream"
    },
    "desc": "Luxury scented candle with a coconut-soy wax blend, 80-hour burn time, and exotic fragrance.",
    "id": 3
  },
  {
    "name": "Woven Jute Area Rug",
    "price": 119.99,
    "rating": 4.0,
    "brand": "nuLOOM",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Rug",
      "Material": "Natural Jute",
      "Dimensions": "120x180 cm",
      "Color": "Natural / Ivory"
    },
    "desc": "Handwoven flatweave jute rug with a natural earthy texture \u2014 perfect for boho or coastal d\u00e9cor.",
    "id": 4
  },
  {
    "name": "Brass Table Lamp",
    "price": 129.99,
    "rating": 4.5,
    "brand": "West Elm",
    "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Table Lamp",
      "Material": "Brass / Linen Shade",
      "Dimensions": "H 55 cm",
      "Color": "Antique Brass"
    },
    "desc": "Antique brass table lamp with a linen drum shade \u2014 warm, elegant, and versatile.",
    "id": 5
  },
  {
    "name": "Macrame Wall Hanging",
    "price": 49.99,
    "rating": 4.5,
    "brand": "Mkono",
    "img": "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wall Hanging",
      "Material": "Cotton Rope",
      "Dimensions": "40x80 cm",
      "Color": "Natural White"
    },
    "desc": "Handcrafted boho macrame wall hanging with fringe and wooden dowel \u2014 unique and textural.",
    "id": 6
  },
  {
    "name": "Terracotta Vase Set",
    "price": 39.99,
    "rating": 4.5,
    "brand": "H&M Home",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vase",
      "Material": "Terracotta",
      "Dimensions": "Set of 3",
      "Color": "Terracotta"
    },
    "desc": "Set of 3 handcrafted terracotta vases in varying heights \u2014 earthy, organic, and warm.",
    "id": 7
  },
  {
    "name": "Geometric Mirror",
    "price": 89.99,
    "rating": 4.0,
    "brand": "Umbra",
    "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Wall Mirror",
      "Material": "Brass / Glass",
      "Dimensions": "\u00d8 60 cm",
      "Color": "Gold"
    },
    "desc": "Round wall mirror with a brushed gold geometric frame \u2014 adds light and dimension to any room.",
    "id": 8
  },
  {
    "name": "Faux Fur Throw Blanket",
    "price": 54.99,
    "rating": 5.0,
    "brand": "Pottery Barn",
    "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Throw Blanket",
      "Material": "Faux Fur",
      "Dimensions": "130x170 cm",
      "Color": "Ivory"
    },
    "desc": "Ultra-plush oversized faux fur throw \u2014 soft, warm, and a cozy addition to any sofa or bed.",
    "id": 9
  },
  {
    "name": "Dried Pampas Grass Bouquet",
    "price": 28.99,
    "rating": 4.5,
    "brand": "Terrain",
    "img": "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floral D\u00e9cor",
      "Material": "Natural Dried Grass",
      "Dimensions": "80 cm height",
      "Color": "Blush"
    },
    "desc": "Boho dried pampas grass bunch \u2014 low-maintenance, long-lasting, and endlessly chic.",
    "id": 10
  },
  {
    "name": "Wooden Candle Holders",
    "price": 29.99,
    "rating": 4.0,
    "brand": "Bloomingville",
    "img": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Candle Holder",
      "Material": "Mango Wood",
      "Dimensions": "Set of 3",
      "Color": "Natural Wood"
    },
    "desc": "Set of 3 turned mango wood candle holders in varying heights for a warm, natural tablescape.",
    "id": 11
  },
  {
    "name": "Gallery Wall Frame Set",
    "price": 69.99,
    "rating": 4.5,
    "brand": "Umbra",
    "img": "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Photo Frames",
      "Material": "MDF / Glass",
      "Dimensions": "Set of 9",
      "Color": "Black"
    },
    "desc": "9-piece gallery wall frame set in assorted sizes for a curated, salon-style photo display.",
    "id": 12
  },
  {
    "name": "Hammered Copper Planter",
    "price": 44.99,
    "rating": 4.5,
    "brand": "Serene Spaces",
    "img": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Planter Pot",
      "Material": "Hammered Copper",
      "Dimensions": "\u00d8 20 cm",
      "Color": "Copper"
    },
    "desc": "Hand-hammered copper planter with a rustic, textured finish that ages beautifully over time.",
    "id": 13
  },
  {
    "name": "Linen Curtains Set",
    "price": 79.99,
    "rating": 4.0,
    "brand": "IKEA",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Curtains",
      "Material": "100% Linen",
      "Dimensions": "140x260 cm",
      "Color": "Natural White"
    },
    "desc": "Light, airy linen curtains with tab tops \u2014 softly filters natural light for a relaxed atmosphere.",
    "id": 14
  },
  {
    "name": "Resin Art Trinket Dish",
    "price": 22.99,
    "rating": 4.5,
    "brand": "Anthropologie",
    "img": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Trinket Dish",
      "Material": "Resin",
      "Dimensions": "\u00d8 15 cm",
      "Color": "Marble Effect"
    },
    "desc": "Handmade resin trinket dish with a stunning marble swirl effect \u2014 functional art for your dresser.",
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
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">{product.specs["Dimensions"]}</span>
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

export default function HomeDecorationCarousel() {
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
        <h2 className="carousel-title">Home Decoration</h2>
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