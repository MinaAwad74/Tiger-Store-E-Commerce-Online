import { useState, useEffect, useRef } from "react";
import "./Laptops.css";

const laptops = [
  {
    id: 1,  name: "Apple MacBook Pro 14 Inch", price: 1999.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=85&fit=crop",
    brand: "Apple", processor: "M3 Pro", ram: "18 GB", storage: "512 GB SSD", display: "14.2 inch Liquid Retina XDR",
    desc: "The most powerful MacBook Pro ever with M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery life.",
  },
  {
    id: 2,  name: "Asus Zenbook Pro Dual Screen", price: 1799.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85&fit=crop",
    brand: "Asus", processor: "Intel Core i9", ram: "32 GB", storage: "1 TB SSD", display: "14.5 inch OLED + ScreenPad",
    desc: "Innovative dual-screen laptop with a stunning OLED main display and a secondary ScreenPad for multitasking.",
  },
  {
    id: 3,  name: "Huawei Matebook X Pro", price: 1399.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=85&fit=crop",
    brand: "Huawei", processor: "Intel Core i7", ram: "16 GB", storage: "1 TB SSD", display: "13.9 inch LTPS Touch",
    desc: "Ultra-slim premium laptop with a gorgeous 3K touch display, exceptional build quality, and long battery life.",
  },
  {
    id: 4,  name: "Lenovo Yoga 920", price: 1099.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=85&fit=crop",
    brand: "Lenovo", processor: "Intel Core i7", ram: "16 GB", storage: "512 GB SSD", display: "13.9 inch 4K IPS Touch",
    desc: "Flexible 2-in-1 convertible laptop with a stunning 4K touchscreen, slim aluminum build, and Active Pen support.",
  },
  {
    id: 5,  name: "New DELL XPS 13 9300", price: 1499.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=85&fit=crop",
    brand: "Dell", processor: "Intel Core i7", ram: "16 GB", storage: "512 GB SSD", display: "13.4 inch FHD+ Touch",
    desc: "Dell's flagship ultrabook with an InfinityEdge display, compact design, and powerful 10th Gen Intel performance.",
  },
  {
    id: 6,  name: "HP Spectre x360 14", price: 1599.99, rating: 5.0,
    img: "https://images.unsplash.com/photo-1544099858-75f3e8e09f04?w=600&q=85&fit=crop",
    brand: "HP", processor: "Intel Core i7 EVO", ram: "16 GB", storage: "1 TB SSD", display: "13.5 inch OLED Touch",
    desc: "Premium 2-in-1 convertible with an OLED display, gem-cut design, and Intel Evo platform performance.",
  },
  {
    id: 7,  name: "Microsoft Surface Laptop 5", price: 1299.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&q=85&fit=crop",
    brand: "Microsoft", processor: "Intel Core i5", ram: "16 GB", storage: "512 GB SSD", display: "13.5 inch PixelSense Touch",
    desc: "Elegant and portable laptop with a vibrant PixelSense touchscreen, Dolby Vision, and all-day battery life.",
  },
  {
    id: 8,  name: "Razer Blade 15", price: 2499.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=85&fit=crop",
    brand: "Razer", processor: "Intel Core i9", ram: "32 GB", storage: "1 TB SSD", display: '15.6" QHD 240Hz',
    desc: "The world's thinnest gaming laptop with RTX 4080, 240Hz QHD display, and CNC aluminum chassis.",
  },
  {
    id: 9,  name: "LG Gram 16", price: 1349.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=85&fit=crop",
    brand: "LG", processor: "Intel Core i7 EVO", ram: "16 GB", storage: "512 GB SSD", display: "16 inch WQXGA IPS",
    desc: "Featherlight 16-inch laptop weighing only 1.19kg with MIL-STD-810G durability and a massive battery.",
  },
  {
    id: 10, name: "Samsung Galaxy Book3 Pro", price: 1449.99, rating: 3.5,
    img: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=600&q=85&fit=crop",
    brand: "Samsung", processor: "Intel Core i7 EVO", ram: "16 GB", storage: "512 GB SSD", display: "14 inch Dynamic AMOLED 2X",
    desc: "Ultra-thin laptop with a breathtaking AMOLED display, seamless Galaxy ecosystem integration, and fast charging.",
  },
  {
    id: 11, name: "Acer Swift 5", price: 999.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1542393545-10f5cde2c810?w=600&q=85&fit=crop",
    brand: "Acer", processor: "Intel Core i7", ram: "16 GB", storage: "512 GB SSD", display: "14 inch FHD IPS Touch",
    desc: "Ultra-lightweight laptop under 1kg with a large touchscreen, all-day battery, and sleek magnesium-aluminum build.",
  },
  {
    id: 12, name: "Asus ROG Zephyrus G14", price: 1699.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?w=600&q=85&fit=crop",
    brand: "Asus", processor: "AMD Ryzen 9", ram: "32 GB", storage: "1 TB SSD", display: "14 inch QHD+ 165Hz",
    desc: "Compact powerhouse gaming laptop with Ryzen 9 and RTX 4060, AniMe Matrix LED lid, and 165Hz display.",
  },
  {
    id: 13, name: "Lenovo ThinkPad X1 Carbon", price: 1799.99, rating: 3.0,
    img: "https://images.unsplash.com/photo-1504707748692-419802cf939d?w=600&q=85&fit=crop",
    brand: "Lenovo", processor: "Intel Core i7 vPro", ram: "16 GB", storage: "512 GB SSD", display: "14 inch IPS Anti-Glare",
    desc: "The iconic business ultrabook — military-grade durability, legendary keyboard, and enterprise-level security.",
  },
  {
    id: 14, name: "MSI Creator Z16", price: 2199.99, rating: 4.0,
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85&fit=crop",
    brand: "MSI", processor: "Intel Core i9", ram: "64 GB", storage: "2 TB SSD", display: "16 inch QHD+ 165Hz",
    desc: "Professional creator laptop with RTX 4070, color-accurate QHD+ display, and Thunderbolt 4 connectivity.",
  },
  {
    id: 15, name: "Apple MacBook Air M3", price: 1299.99, rating: 4.5,
    img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&q=85&fit=crop",
    brand: "Apple", processor: "Apple M3", ram: "16 GB", storage: "512 GB SSD", display: "15.3 inch Liquid Retina",
    desc: "Remarkably thin and light with the M3 chip, 18-hour battery life, and a stunning Liquid Retina display.",
  },
];

const CARD_WIDTH = 200;
const CARD_GAP   = 14;
const CARD_STEP  = CARD_WIDTH + CARD_GAP;
const VISIBLE    = 5;
const MAX_INDEX  = laptops.length - VISIBLE;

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
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=85&fit=crop"; }}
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
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=85&fit=crop"; }}
        />
        <div className="card-actions">
          <button className="action-btn cart"    title="Add to Cart" onClick={(e) => e.stopPropagation()}>🛒</button>
          <button className="action-btn wishlist" title="Wishlist"
            onClick={(e) => { e.stopPropagation(); setWished((w) => !w); }}
            style={{ color: wished ? "#ff4d6d" : "#555" }}
          >
            {wished ? "❤️" : "🤍"}
          </button>
          <button className="action-btn share"   title="Share" onClick={(e) => e.stopPropagation()}>🔗</button>
        </div>
      </div>
      <div className="product-name">{product.name}</div>
      <StarRating rating={product.rating} />
      <div className="product-price">$ {product.price.toFixed(2)}</div>
    </div>
  );
}

/* ── Main Carousel ── */
export default function LaptopsCarousel() {
  const [currentIndex, setCurrentIndex]     = useState(0);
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

  const goPrev = () => setCurrentIndex((i) => (i > 0        ? i - 1   : MAX_INDEX));
  const goNext = () => setCurrentIndex((i) => (i < MAX_INDEX ? i + 1   : 0));

  const translateX = -(currentIndex * CARD_STEP);

  return (
    <>
      <div
        className="carousel-wrapper"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { if (!selectedProduct) pausedRef.current = false; }}
      >
        <h2 className="carousel-title">Laptops</h2>
        <p className="carousel-subtitle">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, voluptates?
        </p>
        <div className="carousel-line" />

        <div className="carousel-body">
          <button className="carousel-btn" onClick={goPrev}>‹</button>

          <div className="carousel-viewport">
            <div className="carousel-track" style={{ transform: `translateX(${translateX}px)` }}>
              {laptops.map((product) => (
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