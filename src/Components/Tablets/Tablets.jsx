import { useState, useEffect, useRef } from "react";
import "./Tablets.css";

const tablets = [
  {
    id: 1,  name: "Samsung Galaxy Tab S8 Plus", price: 599.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1632163560033-26f9c9db944a?w=600&q=85&fit=crop",
    brand: "Samsung", processor: "Snapdragon 8 Gen 1", ram: "8 GB", storage: "128 GB", display: "12.4 inch Super AMOLED",
    desc: "A large, vibrant Super AMOLED display with S Pen included, perfect for productivity and creative work.",
  },
  {
    id: 2,  name: "Samsung Galaxy Tab White", price: 349.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&q=85&fit=crop",
    brand: "Samsung", processor: "Snapdragon 720G", ram: "4 GB", storage: "64 GB", display: "10.4 inch TFT LCD",
    desc: "Slim and lightweight tablet with a large display, Dolby Atmos speakers, and long-lasting battery life.",
  },
  {
    id: 3,  name: "iPad Mini 2021 Starlight", price: 499.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=85&fit=crop",
    brand: "Apple", processor: "Apple A15 Bionic", ram: "4 GB", storage: "64 GB", display: "8.3 inch Liquid Retina",
    desc: "Compact powerhouse with the A15 Bionic chip, USB-C, and Center Stage camera — fits in one hand.",
  },
  {
    id: 4,  name: "iPad Pro 12.9 M2", price: 1099.99, rating: 5.0,
    img: "https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=600&q=85&fit=crop",
    brand: "Apple", processor: "Apple M2", ram: "8 GB", storage: "256 GB", display: "12.9 inch Liquid Retina XDR",
    desc: "The ultimate iPad with M2 chip, stunning mini-LED XDR display, ProRes video, and Thunderbolt connectivity.",
  },
  {
    id: 5,  name: "Samsung Galaxy Tab S9 Ultra", price: 1199.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&q=85&fit=crop",
    brand: "Samsung", processor: "Snapdragon 8 Gen 2", ram: "12 GB", storage: "256 GB", display: "14.6 inch Dynamic AMOLED 2X",
    desc: "Samsung's largest and most powerful tablet with an enormous AMOLED display and DeX desktop mode.",
  },
  {
    id: 6,  name: "Microsoft Surface Pro 9", price: 999.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=85&fit=crop",
    brand: "Microsoft", processor: "Intel Core i5 EVO", ram: "8 GB", storage: "256 GB", display: "13 inch PixelSense Touch",
    desc: "The best Windows tablet — doubles as a full laptop with a detachable keyboard and Surface Slim Pen 2.",
  },
  {
    id: 7,  name: "Xiaomi Pad 6 Pro", price: 449.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=85&fit=crop",
    brand: "Xiaomi", processor: "Snapdragon 8+ Gen 1", ram: "8 GB", storage: "256 GB", display: "11 inch IPS 144Hz",
    desc: "High-performance tablet with a blazing 144Hz display, Dolby Vision, quad speakers, and 67W fast charging.",
  },
  {
    id: 8,  name: "Lenovo Tab P12 Pro", price: 699.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85&fit=crop",
    brand: "Lenovo", processor: "Snapdragon 870", ram: "8 GB", storage: "256 GB", display: "12.6 inch AMOLED 2K",
    desc: "Premium AMOLED tablet with JBL-tuned quad speakers, productivity-focused Smart Paper mode, and Precision Pen 3.",
  },
  {
    id: 9,  name: "Amazon Fire HD 10", price: 149.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85&fit=crop",
    brand: "Amazon", processor: "Octa-core 2.0 GHz", ram: "3 GB", storage: "32 GB", display: "10.1 inch Full HD IPS",
    desc: "Affordable full HD tablet with Alexa built-in, USB-C, and up to 12 hours of battery life.",
  },
  {
    id: 10, name: "Huawei MatePad Pro 11", price: 549.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=85&fit=crop",
    brand: "Huawei", processor: "Kirin 9000E", ram: "8 GB", storage: "256 GB", display: "11 inch OLED 120Hz",
    desc: "Stunning OLED tablet with an M-Pencil stylus, satellite connectivity, and a sleek ultra-slim chassis.",
  },
  {
    id: 11, name: "iPad Air 5th Gen", price: 749.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=85&fit=crop",
    brand: "Apple", processor: "Apple M1", ram: "8 GB", storage: "256 GB", display: "10.9 inch Liquid Retina",
    desc: "Powerful and versatile with the M1 chip, USB-C, 5G support, and a gorgeous all-screen design.",
  },
  {
    id: 12, name: "Samsung Galaxy Tab A8", price: 229.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1632163560033-26f9c9db944a?w=600&q=85&fit=crop",
    brand: "Samsung", processor: "UNISOC T618", ram: "3 GB", storage: "32 GB", display: "10.5 inch TFT LCD",
    desc: "Budget-friendly family tablet with a large screen, quad speakers, and a sleek metallic design.",
  },
  {
    id: 13, name: "Google Pixel Tablet", price: 499.99, rating: 3.0,
    img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=85&fit=crop",
    brand: "Google", processor: "Google Tensor G2", ram: "8 GB", storage: "128 GB", display: "10.95 inch LCD",
    desc: "Google's first tablet with Tensor G2 chip, included charging speaker dock, and a pure Android experience.",
  },
  {
    id: 14, name: "Asus ROG Flow Z13", price: 1499.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=85&fit=crop",
    brand: "Asus", processor: "Intel Core i9", ram: "16 GB", storage: "512 GB SSD", display: "13.4 inch QHD+ 165Hz",
    desc: "The world's most powerful gaming tablet with an RTX 4070 GPU, 165Hz display, and detachable keyboard.",
  },
  {
    id: 15, name: "iPad 10th Generation", price: 449.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=85&fit=crop",
    brand: "Apple", processor: "Apple A14 Bionic", ram: "4 GB", storage: "64 GB", display: "10.9 inch Liquid Retina",
    desc: "All-new colorful design with an A14 Bionic chip, USB-C, Wi-Fi 6, and a landscape front camera.",
  },
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = tablets.length - VISIBLE;

/* ── Star Rating ── */
function StarRating({ rating, size = 17 }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((star) => {
        const full = rating >= star;
        const half = !full && rating >= star - 0.5;
        return (
          <span key={star} className="star-wrap" style={{ fontSize: size }}>
            ★
            {(full || half) && (
              <span className="star-fill" style={{ width: full ? "100%" : "50%" }}>★</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/* ── Product Modal ── */
function ProductModal({ product, onClose }) {
  const [wished, setWished] = useState(false);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-img-side">
          <img src={product.img} alt={product.name}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=85&fit=crop"; }}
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
              <span className="spec-label">Processor</span>
              <span className="spec-value">{product.processor}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">RAM</span>
              <span className="spec-value">{product.ram}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Storage</span>
              <span className="spec-value">{product.storage}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Display</span>
              <span className="spec-value">{product.display}</span>
            </div>
          </div>

          <div className="modal-divider" />

          <div className="modal-actions">
            <button className="btn-cart">🛒 Add to Cart</button>
            <button
              className={`btn-wish ${wished ? "active" : ""}`}
              onClick={() => setWished((w) => !w)}
              title="Wishlist"
            >
              {wished ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Product Card ── */
function ProductCard({ product, onOpen }) {
  const [wished, setWished] = useState(false);
  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart"     title="Add to Cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished((w) => !w); }}
            style={{ color: wished ? "#ff4d6d" : "#555" }}
          >
            {wished ? "❤️" : "🤍"}
          </button>
          <button className="action-btn share"    title="Share" onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="product-name">{product.name}</div>
      <StarRating rating={product.rating} />
      <div className="product-price">$ {product.price.toFixed(2)}</div>
    </div>
  );
}

/* ── Main Carousel ── */
export default function TabletsCarousel() {
  const [currentIndex, setCurrentIndex]       = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setCurrentIndex((i) => (i < MAX_INDEX ? i + 1 : 0));
      }
    }, 2000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    pausedRef.current = !!selectedProduct;
  }, [selectedProduct]);

  const goPrev = () => setCurrentIndex((i) => (i > 0        ? i - 1  : MAX_INDEX));
  const goNext = () => setCurrentIndex((i) => (i < MAX_INDEX ? i + 1  : 0));

  const translateX = -(currentIndex * CARD_STEP);

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { if (!selectedProduct) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Tablets</h2>
        <p className="carousel-subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?
        </p>
        <div className="carousel-line" />

        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>

          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(${translateX}px)` }}>
              {tablets.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} />
              ))}
            </div>
          </div>

          <button className="carousel-btn" onClick={goNext}>›</button>
        </div>

        <div className="carousel-dots">
          {Array.from({ length: MAX_INDEX + 1 }).map((_, i) => (
            <div
              key={i}
              className={`carousel-dot ${i === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}