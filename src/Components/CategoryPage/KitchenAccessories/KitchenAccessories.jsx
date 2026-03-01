import { useState, useEffect, useRef } from "react";
import "./KitchenAccessories.css";

const products = [
  {
    "name": "Cast Iron Dutch Oven",
    "price": 149.99,
    "rating": 5.0,
    "brand": "Le Creuset",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cookware",
      "Material": "Enameled Cast Iron",
      "Capacity": "5.3 L",
      "Dishwasher Safe": "Yes"
    },
    "desc": "Iconic enameled cast iron Dutch oven \u2014 perfect for braising, soups, and baking bread.",
    "id": 1
  },
  {
    "name": "Chef's Knife 8-inch",
    "price": 89.99,
    "rating": 4.5,
    "brand": "W\u00fcsthof",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Chef's Knife",
      "Material": "High-Carbon Steel",
      "Capacity": "N/A",
      "Dishwasher Safe": "No"
    },
    "desc": "Professional-grade 8-inch chef's knife with a forged high-carbon blade and ergonomic handle.",
    "id": 2
  },
  {
    "name": "Stand Mixer 5 Qt",
    "price": 449.99,
    "rating": 5.0,
    "brand": "KitchenAid",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Stand Mixer",
      "Material": "Die-Cast Metal",
      "Capacity": "5 Qt",
      "Dishwasher Safe": "Attachments Yes"
    },
    "desc": "Iconic tilt-head stand mixer with 10 speeds, 5-quart bowl, and dough hook, whisk, and paddle.",
    "id": 3
  },
  {
    "name": "Nonstick Frying Pan Set",
    "price": 79.99,
    "rating": 4.5,
    "brand": "GreenPan",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Pan Set",
      "Material": "Ceramic Nonstick",
      "Capacity": "20 / 24 / 28 cm",
      "Dishwasher Safe": "Yes"
    },
    "desc": "Healthy ceramic nonstick pan set \u2014 PFAS-free, Thermolon coating, and oven safe to 420\u00b0F.",
    "id": 4
  },
  {
    "name": "Bamboo Cutting Board",
    "price": 34.99,
    "rating": 4.5,
    "brand": "Teakhaus",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Cutting Board",
      "Material": "Organic Bamboo",
      "Capacity": "45x30 cm",
      "Dishwasher Safe": "No"
    },
    "desc": "Extra-large edge-grain bamboo cutting board with juice groove and finger grips.",
    "id": 5
  },
  {
    "name": "French Press 1L",
    "price": 39.99,
    "rating": 4.5,
    "brand": "Bodum",
    "img": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Coffee Press",
      "Material": "Borosilicate Glass",
      "Capacity": "1 L (8 cups)",
      "Dishwasher Safe": "Yes"
    },
    "desc": "Classic stainless steel and glass French press that brews rich, full-bodied coffee in 4 minutes.",
    "id": 6
  },
  {
    "name": "Spice Rack Organizer",
    "price": 27.99,
    "rating": 4.0,
    "brand": "Kamenstein",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Spice Rack",
      "Material": "Stainless Steel",
      "Capacity": "20 Jars",
      "Dishwasher Safe": "Jars Yes"
    },
    "desc": "20-jar rotating stainless steel spice rack with pre-labeled jars and alphabetical spice refills.",
    "id": 7
  },
  {
    "name": "Digital Kitchen Scale",
    "price": 24.99,
    "rating": 4.5,
    "brand": "OXO",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Kitchen Scale",
      "Material": "ABS Plastic / Steel",
      "Capacity": "5 kg",
      "Dishwasher Safe": "No"
    },
    "desc": "Precise digital kitchen scale with pull-out display, tare function, and 5kg capacity.",
    "id": 8
  },
  {
    "name": "Instant-Read Thermometer",
    "price": 29.99,
    "rating": 5.0,
    "brand": "ThermoWorks",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Thermometer",
      "Material": "ABS / Steel Probe",
      "Capacity": "N/A",
      "Dishwasher Safe": "No"
    },
    "desc": "Ultra-fast 2-second read digital meat thermometer with foldable probe and backlit display.",
    "id": 9
  },
  {
    "name": "Glass Food Storage Set",
    "price": 49.99,
    "rating": 4.5,
    "brand": "Pyrex",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Storage Containers",
      "Material": "Borosilicate Glass",
      "Capacity": "10-Piece Set",
      "Dishwasher Safe": "Yes"
    },
    "desc": "10-piece borosilicate glass food storage set with airtight lids \u2014 microwave and freezer safe.",
    "id": 10
  },
  {
    "name": "Herb Garden Kit",
    "price": 34.99,
    "rating": 4.5,
    "brand": "AeroGarden",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Herb Garden",
      "Material": "ABS Plastic",
      "Capacity": "6 Pods",
      "Dishwasher Safe": "Partial"
    },
    "desc": "Indoor hydroponic herb garden that grows basil, parsley, and mint 5x faster than soil.",
    "id": 11
  },
  {
    "name": "Mortar and Pestle Set",
    "price": 32.99,
    "rating": 4.5,
    "brand": "HiCoup",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Mortar & Pestle",
      "Material": "Granite",
      "Capacity": "2 cups",
      "Dishwasher Safe": "No"
    },
    "desc": "Heavy-duty granite mortar and pestle \u2014 ideal for grinding spices, herbs, and making guacamole.",
    "id": 12
  },
  {
    "name": "Silicone Spatula Set",
    "price": 18.99,
    "rating": 4.5,
    "brand": "GIR",
    "img": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Spatula Set",
      "Material": "Platinum Silicone",
      "Capacity": "6 Pieces",
      "Dishwasher Safe": "Yes"
    },
    "desc": "6-piece professional-grade silicone spatula set \u2014 heat resistant to 232\u00b0C and dishwasher safe.",
    "id": 13
  },
  {
    "name": "Mandoline Slicer",
    "price": 44.99,
    "rating": 4.0,
    "brand": "Benriner",
    "img": "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Slicer",
      "Material": "ABS Plastic / Steel Blades",
      "Capacity": "N/A",
      "Dishwasher Safe": "Partial"
    },
    "desc": "Japanese mandoline slicer with adjustable thickness settings and 3 interchangeable blades.",
    "id": 14
  },
  {
    "name": "Copper Measuring Cup Set",
    "price": 39.99,
    "rating": 4.5,
    "brand": "Mauviel",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Measuring Cups",
      "Material": "Hammered Copper",
      "Capacity": "1/4 to 1 cup",
      "Dishwasher Safe": "No"
    },
    "desc": "Set of 5 hammered copper measuring cups with stainless steel interior \u2014 beautiful and functional.",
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
              <span className="spec-label">Capacity</span>
              <span className="spec-value">{product.specs["Capacity"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Dishwasher Safe</span>
              <span className="spec-value">{product.specs["Dishwasher Safe"]}</span>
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

export default function KitchenAccessoriesCarousel() {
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
        <h2 className="carousel-title">Kitchen Accessories</h2>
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