import { useState, useEffect, useRef } from "react";
import "./Electronics.css";

const products = [
  {
    "name": "Sony WH-1000XM5 Headphones",
    "price": 349.99,
    "rating": 5.0,
    "brand": "Sony",
    "img": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Headphones",
      "Brand": "Sony",
      "Power": "30h Battery",
      "Warranty": "1 Year"
    },
    "desc": "Industry-leading noise cancellation with crystal-clear audio, 30-hour battery, and multipoint connection.",
    "id": 1
  },
  {
    "name": "iPad Pro 12.9 M2",
    "price": 1099.99,
    "rating": 4.5,
    "brand": "Apple",
    "img": "https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Tablet",
      "Brand": "Apple",
      "Power": "M2 Chip",
      "Warranty": "1 Year"
    },
    "desc": "The ultimate iPad with M2 chip, XDR mini-LED display, ProRes video, and Thunderbolt connectivity.",
    "id": 2
  },
  {
    "name": "Samsung 65 QLED TV",
    "price": 1299.99,
    "rating": 4.5,
    "brand": "Samsung",
    "img": "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Smart TV",
      "Brand": "Samsung",
      "Power": "120Hz 4K",
      "Warranty": "2 Years"
    },
    "desc": "65-inch 4K QLED TV with Quantum HDR, 120Hz refresh rate, and Alexa / Google Assistant built-in.",
    "id": 3
  },
  {
    "name": "Canon EOS R50 Camera",
    "price": 699.99,
    "rating": 4.5,
    "brand": "Canon",
    "img": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Camera",
      "Brand": "Canon",
      "Power": "Mirrorless",
      "Warranty": "1 Year"
    },
    "desc": "Compact mirrorless camera with 24MP sensor, 4K video, and dual pixel autofocus for beginners and enthusiasts.",
    "id": 4
  },
  {
    "name": "Apple AirPods Pro 2",
    "price": 249.99,
    "rating": 5.0,
    "brand": "Apple",
    "img": "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Earbuds",
      "Brand": "Apple",
      "Power": "6h Battery",
      "Warranty": "1 Year"
    },
    "desc": "ANC earbuds with Adaptive Transparency, Personalized Spatial Audio, and H2 chip.",
    "id": 5
  },
  {
    "name": "Dyson V15 Vacuum",
    "price": 699.99,
    "rating": 4.5,
    "brand": "Dyson",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Vacuum Cleaner",
      "Brand": "Dyson",
      "Power": "60 min Runtime",
      "Warranty": "2 Years"
    },
    "desc": "Laser dust detection vacuum with up to 240 AW suction and intelligent auto power adjustment.",
    "id": 6
  },
  {
    "name": "Kindle Paperwhite",
    "price": 139.99,
    "rating": 4.5,
    "brand": "Amazon",
    "img": "https://images.unsplash.com/photo-1519682577862-22b62b24e493?w=600&q=85&fit=crop",
    "specs": {
      "Type": "E-Reader",
      "Brand": "Amazon",
      "Power": "10 weeks Battery",
      "Warranty": "1 Year"
    },
    "desc": "6.8-inch glare-free display with adjustable warm light, 8GB storage, and waterproof design.",
    "id": 7
  },
  {
    "name": "Nest Learning Thermostat",
    "price": 249.99,
    "rating": 4.0,
    "brand": "Google",
    "img": "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Smart Thermostat",
      "Brand": "Google",
      "Power": "Wi-Fi Connected",
      "Warranty": "2 Years"
    },
    "desc": "Self-programming thermostat that learns your schedule, saves energy, and works with Alexa and Google.",
    "id": 8
  },
  {
    "name": "Ring Video Doorbell",
    "price": 99.99,
    "rating": 4.0,
    "brand": "Ring",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Smart Doorbell",
      "Brand": "Ring",
      "Power": "Battery / Wired",
      "Warranty": "1 Year"
    },
    "desc": "1080p HD video doorbell with motion detection, two-way audio, and night vision.",
    "id": 9
  },
  {
    "name": "Instant Pot Duo 7-in-1",
    "price": 89.99,
    "rating": 4.5,
    "brand": "Instant Pot",
    "img": "https://images.unsplash.com/photo-1585664811087-47f65abbad64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Multi-Cooker",
      "Brand": "Instant Pot",
      "Power": "1000W",
      "Warranty": "3 Years"
    },
    "desc": "7-in-1 programmable pressure cooker, slow cooker, rice cooker, steamer, saut\u00e9, and warmer.",
    "id": 10
  },
  {
    "name": "GoPro Hero 12",
    "price": 399.99,
    "rating": 4.5,
    "brand": "GoPro",
    "img": "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Action Camera",
      "Brand": "GoPro",
      "Power": "5.3K Video",
      "Warranty": "1 Year"
    },
    "desc": "Waterproof action camera with 5.3K video, HyperSmooth 6.0 stabilization, and unlimited cloud backup.",
    "id": 11
  },
  {
    "name": "Bose SoundLink Speaker",
    "price": 179.99,
    "rating": 4.5,
    "brand": "Bose",
    "img": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Bluetooth Speaker",
      "Brand": "Bose",
      "Power": "12h Battery",
      "Warranty": "1 Year"
    },
    "desc": "Portable Bluetooth speaker with 360\u00b0 immersive sound, IP67 waterproofing, and 12-hour battery.",
    "id": 12
  },
  {
    "name": "Nintendo Switch OLED",
    "price": 349.99,
    "rating": 5.0,
    "brand": "Nintendo",
    "img": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Gaming Console",
      "Brand": "Nintendo",
      "Power": "4.5h Battery",
      "Warranty": "1 Year"
    },
    "desc": "Hybrid gaming console with vibrant 7-inch OLED screen, enhanced audio, and wide adjustable stand.",
    "id": 13
  },
  {
    "name": "Meta Quest 3",
    "price": 499.99,
    "rating": 4.5,
    "brand": "Meta",
    "img": "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=600&q=85&fit=crop",
    "specs": {
      "Type": "VR Headset",
      "Brand": "Meta",
      "Power": "2.2h Battery",
      "Warranty": "1 Year"
    },
    "desc": "Mixed reality headset with full color passthrough, Snapdragon XR2 Gen 2, and 128GB storage.",
    "id": 14
  },
  {
    "name": "Philips Hue Starter Kit",
    "price": 199.99,
    "rating": 4.0,
    "brand": "Philips",
    "img": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=85&fit=crop",
    "specs": {
      "Type": "Smart Lighting",
      "Brand": "Philips",
      "Power": "Wi-Fi / Zigbee",
      "Warranty": "2 Years"
    },
    "desc": "4-bulb smart lighting starter kit with 16 million colors, voice control, and Hue app.",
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
              <span className="spec-label">Brand</span>
              <span className="spec-value">{product.specs["Brand"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Power</span>
              <span className="spec-value">{product.specs["Power"]}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Warranty</span>
              <span className="spec-value">{product.specs["Warranty"]}</span>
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

export default function ElectronicsCarousel() {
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
        <h2 className="carousel-title">Electronics</h2>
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