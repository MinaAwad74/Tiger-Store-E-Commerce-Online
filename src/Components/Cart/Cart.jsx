import { useState } from "react";
import "./Cart.css";

const initialItems = [
  {
    id: 1,
    name: "iPhone 13 Pro",
    brand: "Apple",
    price: 1099.99,
    qty: 1,
    img: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&q=85&fit=crop",
    specs: "256 GB · Sierra Blue",
  },
  {
    id: 2,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    price: 349.99,
    qty: 2,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=85&fit=crop",
    specs: "Noise Cancelling · Black",
  },
  {
    id: 3,
    name: "MacBook Pro 14\"",
    brand: "Apple",
    price: 1999.99,
    qty: 1,
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=85&fit=crop",
    specs: "M2 Pro · Space Gray · 16 GB",
  },
  {
    id: 4,
    name: "Lululemon Yoga Mat",
    brand: "Lululemon",
    price: 88.00,
    qty: 1,
    img: "https://images.unsplash.com/photo-1601925228154-76b0e4762b6c?w=400&q=85&fit=crop",
    specs: "5mm · Natural Rubber · Black",
  },
];

const SHIPPING_THRESHOLD = 200;
const SHIPPING_COST = 14.99;

function CartItem({ item, onQty, onRemove }) {
  const [removing, setRemoving] = useState(false);

  const handleRemove = () => {
    setRemoving(true);
    setTimeout(() => onRemove(item.id), 350);
  };

  return (
    <div className={`cart-item ${removing ? "removing" : ""}`}>
      <div className="item-img-wrap">
        <img src={item.img} alt={item.name}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=85"; }}
        />
      </div>

      <div className="item-info">
        <span className="item-brand">{item.brand}</span>
        <h3 className="item-name">{item.name}</h3>
        <p className="item-specs">{item.specs}</p>

        <div className="item-bottom">
          <div className="qty-control">
            <button className="qty-btn" onClick={() => onQty(item.id, -1)} disabled={item.qty <= 1}>−</button>
            <span className="qty-val">{item.qty}</span>
            <button className="qty-btn" onClick={() => onQty(item.id, 1)}>+</button>
          </div>
          <div className="item-price-line">
            <span className="item-unit">$ {item.price.toFixed(2)} each</span>
            <span className="item-total">$ {(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button className="remove-btn" title="Remove" onClick={handleRemove}>✕</button>
    </div>
  );
}

export default function Cart() {
  const [items, setItems] = useState(initialItems);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState(null);
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  const subtotal  = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping  = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const discountAmt = subtotal * discount;
  const total     = subtotal - discountAmt + shipping;

  const handleQty = (id, delta) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };

  const handleRemove = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const applyCoupon = () => {
    if (couponApplied) return;
    const code = coupon.trim().toUpperCase();
    if (code === "REDA10") {
      setDiscount(0.10); setCouponMsg({ type: "success", text: "🎉 10% discount applied!" }); setCouponApplied(true);
    } else if (code === "SAVE20") {
      setDiscount(0.20); setCouponMsg({ type: "success", text: "🎉 20% discount applied!" }); setCouponApplied(true);
    } else {
      setCouponMsg({ type: "error", text: "❌ Invalid coupon code." });
    }
  };

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => { setCheckingOut(false); setCheckedOut(true); }, 2000);
  };

  if (checkedOut) {
    return (
      <div className="cart-page">
        <div className="cart-orb o1" /><div className="cart-orb o2" />
        <div className="checkout-success">
          <div className="success-icon-ring">
            <span>✓</span>
          </div>
          <h1>Order Placed! 🎉</h1>
          <p>Thank you for your purchase. You'll receive a confirmation email shortly with your order details and tracking info.</p>
          <div className="success-order-num">Order #RD-{Math.floor(100000 + Math.random() * 900000)}</div>
          <div className="success-actions">
            <a href="/" className="btn-primary">Continue Shopping</a>
            <a href="/orders" className="btn-outline">Track My Order</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-orb o1" /><div className="cart-orb o2" />

      {/* ── Header ── */}
      <div className="cart-hero">
        <div className="cart-container">
          <div className="cart-hero-inner">
            <div>
              <h1 className="cart-hero-title">Your Cart</h1>
              <p className="cart-hero-sub">{items.length} {items.length === 1 ? "item" : "items"} in your cart</p>
            </div>
            <a href="/" className="btn-continue">← Continue Shopping</a>
          </div>
        </div>
      </div>

      <div className="cart-container cart-body">
        {items.length === 0 ? (
          /* ── Empty State ── */
          <div className="cart-empty">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet. Browse our store and find something you love!</p>
            <a href="/" className="btn-primary">Start Shopping</a>
          </div>
        ) : (
          <div className="cart-grid">

            {/* ── Items List ── */}
            <div className="cart-items-col">
              {/* Free shipping bar */}
              {shipping > 0 && (
                <div className="shipping-bar-wrap">
                  <div className="shipping-bar-text">
                    🚚 Add <strong>$ {(SHIPPING_THRESHOLD - subtotal).toFixed(2)}</strong> more for free shipping!
                  </div>
                  <div className="shipping-progress-track">
                    <div className="shipping-progress-fill" style={{ width: `${Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100)}%` }} />
                  </div>
                </div>
              )}
              {shipping === 0 && (
                <div className="shipping-bar-wrap free">
                  <div className="shipping-bar-text">🎉 You've unlocked <strong>Free Shipping!</strong></div>
                </div>
              )}

              <div className="items-list">
                {items.map(item => (
                  <CartItem key={item.id} item={item} onQty={handleQty} onRemove={handleRemove} />
                ))}
              </div>

              {/* Coupon */}
              <div className="coupon-section">
                <h3 className="coupon-title">🏷️ Have a coupon?</h3>
                <div className="coupon-row">
                  <input
                    className={`coupon-input ${couponMsg?.type === "error" ? "err" : couponApplied ? "ok" : ""}`}
                    type="text"
                    placeholder="Enter coupon code (try REDA10)"
                    value={coupon}
                    onChange={(e) => { setCoupon(e.target.value); setCouponMsg(null); }}
                    disabled={couponApplied}
                  />
                  <button className="coupon-btn" onClick={applyCoupon} disabled={couponApplied || !coupon.trim()}>
                    {couponApplied ? "Applied ✓" : "Apply"}
                  </button>
                </div>
                {couponMsg && (
                  <p className={`coupon-msg ${couponMsg.type}`}>{couponMsg.text}</p>
                )}
              </div>
            </div>

            {/* ── Order Summary ── */}
            <div className="cart-summary-col">
              <div className="summary-card">
                <h2 className="summary-title">Order Summary</h2>

                <div className="summary-lines">
                  <div className="summary-line">
                    <span>Subtotal ({items.reduce((s, i) => s + i.qty, 0)} items)</span>
                    <span>$ {subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="summary-line discount">
                      <span>Coupon Discount ({(discount * 100).toFixed(0)}%)</span>
                      <span>− $ {discountAmt.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="summary-line">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "free-tag" : ""}>{shipping === 0 ? "FREE" : `$ ${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="summary-divider" />
                  <div className="summary-line total">
                    <span>Total</span>
                    <span>$ {total.toFixed(2)}</span>
                  </div>
                </div>

                <button className="btn-checkout" onClick={handleCheckout} disabled={checkingOut}>
                  {checkingOut
                    ? <><span className="spin" /> Processing…</>
                    : <>🔒 Checkout — $ {total.toFixed(2)}</>}
                </button>

                <div className="payment-badges">
                  {["💳 Visa", "💳 Mastercard", "🅿️ PayPal", "🍎 Apple Pay"].map(b => (
                    <span key={b} className="pay-badge">{b}</span>
                  ))}
                </div>

                <div className="trust-rows">
                  <div className="trust-row"><span>🔒</span> SSL Secure Checkout</div>
                  <div className="trust-row"><span>↩️</span> 30-Day Free Returns</div>
                  <div className="trust-row"><span>📦</span> Fast & Reliable Delivery</div>
                </div>
              </div>

              {/* You may also like */}
              <div className="also-like">
                <h3 className="also-title">You may also like</h3>
                <div className="also-grid">
                  {[
                    { name: "AirPods Pro 2", price: 249.99, img: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=300&q=80" },
                    { name: "iPad Pro M2", price: 1099.99, img: "https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=300&q=80" },
                  ].map(p => (
                    <div className="also-card" key={p.name}>
                      <img src={p.img} alt={p.name} onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80"; }} />
                      <div className="also-info">
                        <span className="also-name">{p.name}</span>
                        <span className="also-price">$ {p.price.toFixed(2)}</span>
                      </div>
                      <button className="also-btn">+</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}