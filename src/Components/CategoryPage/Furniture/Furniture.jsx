import { useState, useEffect, useRef } from "react";
import "./Furniture.css";

const products = [
  {
    "name": "Mid-Century Lounge Chair",
    "price": 449.99,
    "rating": 4.5,
    "brand": "Article",
    "img": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Armchair",
      "Material": "Walnut Wood / Fabric",
      "Dimensions": "72x80x90 cm",
      "Color": "Camel"
    },
    "desc": "Iconic mid-century lounge chair with solid walnut legs and premium upholstered cushions.",
    "id": 1
  },
  {
    "name": "Marble Coffee Table",
    "price": 329.99,
    "rating": 4.5,
    "brand": "CB2",
    "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Coffee Table",
      "Material": "White Marble / Steel",
      "Dimensions": "120x60x45 cm",
      "Color": "White / Gold"
    },
    "desc": "Luxurious marble-top coffee table with a slim gold steel frame for a modern living room.",
    "id": 2
  },
  {
    "name": "Boucle Sofa 3-Seater",
    "price": 1199.99,
    "rating": 5.0,
    "brand": "West Elm",
    "img": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sofa",
      "Material": "Boucle Fabric / Solid Wood",
      "Dimensions": "220x85x80 cm",
      "Color": "Cream"
    },
    "desc": "Cozy three-seater sofa upholstered in trendy boucle fabric with tapered solid wood legs.",
    "id": 3
  },
  {
    "name": "Floating Wall Shelves",
    "price": 89.99,
    "rating": 4.0,
    "brand": "IKEA",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Shelf",
      "Material": "MDF / Steel",
      "Dimensions": "80x20x4 cm",
      "Color": "White"
    },
    "desc": "Set of 3 minimalist floating wall shelves with invisible brackets for a clean, modern look.",
    "id": 4
  },
  {
    "name": "Velvet Accent Chair",
    "price": 279.99,
    "rating": 4.5,
    "brand": "Wayfair",
    "img": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Accent Chair",
      "Material": "Velvet / Metal Legs",
      "Dimensions": "70x75x85 cm",
      "Color": "Emerald Green"
    },
    "desc": "Button-tufted velvet accent chair with gold metal legs \u2014 a statement piece for any room.",
    "id": 5
  },
  {
    "name": "Solid Wood Dining Table",
    "price": 699.99,
    "rating": 4.5,
    "brand": "Crate & Barrel",
    "img": "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Dining Table",
      "Material": "Solid Oak Wood",
      "Dimensions": "180x90x76 cm",
      "Color": "Natural Oak"
    },
    "desc": "Sturdy solid oak dining table with a brushed finish that seats 6 comfortably.",
    "id": 6
  },
  {
    "name": "Platform Bed Frame",
    "price": 549.99,
    "rating": 4.0,
    "brand": "Zinus",
    "img": "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bed Frame",
      "Material": "Wood / MDF",
      "Dimensions": "Queen 160x200 cm",
      "Color": "Walnut"
    },
    "desc": "Low-profile platform bed with a wood-slat support system \u2014 no box spring needed.",
    "id": 7
  },
  {
    "name": "Rattan Floor Lamp",
    "price": 129.99,
    "rating": 4.5,
    "brand": "Urban Outfitters",
    "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Floor Lamp",
      "Material": "Rattan / Steel",
      "Dimensions": "45x45x165 cm",
      "Color": "Natural"
    },
    "desc": "Handwoven rattan floor lamp that casts warm, ambient light \u2014 perfect for cozy interiors.",
    "id": 8
  },
  {
    "name": "Sideboard Cabinet",
    "price": 449.99,
    "rating": 4.0,
    "brand": "Made.com",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Sideboard",
      "Material": "MDF / Veneer",
      "Dimensions": "160x40x75 cm",
      "Color": "Black"
    },
    "desc": "Sleek 4-door sideboard with adjustable shelves and metal handles for stylish storage.",
    "id": 9
  },
  {
    "name": "Ergonomic Office Chair",
    "price": 399.99,
    "rating": 5.0,
    "brand": "Herman Miller",
    "img": "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Office Chair",
      "Material": "Mesh / Aluminum",
      "Dimensions": "Adjustable",
      "Color": "Black"
    },
    "desc": "Award-winning ergonomic chair with PostureFit SL, adjustable arms, and 12-year warranty.",
    "id": 10
  },
  {
    "name": "Glass Bookcase",
    "price": 249.99,
    "rating": 4.0,
    "brand": "IKEA",
    "img": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bookcase",
      "Material": "Tempered Glass / Metal",
      "Dimensions": "80x35x180 cm",
      "Color": "Clear / Chrome"
    },
    "desc": "Modern 5-shelf glass bookcase with a sleek metal frame for showcasing books and d\u00e9cor.",
    "id": 11
  },
  {
    "name": "Woven Outdoor Sectional",
    "price": 1599.99,
    "rating": 4.5,
    "brand": "Pottery Barn",
    "img": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Outdoor Sofa",
      "Material": "PE Wicker / Aluminum",
      "Dimensions": "300x200x70 cm",
      "Color": "Gray"
    },
    "desc": "All-weather outdoor sectional sofa with UV-resistant cushions and rust-proof aluminum frame.",
    "id": 12
  },
  {
    "name": "Vanity Mirror with Lights",
    "price": 159.99,
    "rating": 4.5,
    "brand": "BEAUTME",
    "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vanity Mirror",
      "Material": "Glass / MDF",
      "Dimensions": "50x70 cm",
      "Color": "White"
    },
    "desc": "Hollywood vanity mirror with 12 dimmable LED bulbs and a USB charging port.",
    "id": 13
  },
  {
    "name": "Nightstand Set of 2",
    "price": 189.99,
    "rating": 4.0,
    "brand": "Wayfair",
    "img": "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Nightstand",
      "Material": "Solid Wood / MDF",
      "Dimensions": "45x40x55 cm",
      "Color": "White"
    },
    "desc": "Pair of minimalist wooden nightstands with a drawer and open shelf for bedside storage.",
    "id": 14
  },
  {
    "name": "Faux Fur Area Rug",
    "price": 119.99,
    "rating": 4.5,
    "brand": "nuLOOM",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Area Rug",
      "Material": "Faux Fur",
      "Dimensions": "120x180 cm",
      "Color": "Ivory"
    },
    "desc": "Ultra-plush faux fur area rug that adds warmth, texture, and luxury to any living space.",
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

export default function FurnitureCarousel() {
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
        <h2 className="carousel-title">Furniture</h2>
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