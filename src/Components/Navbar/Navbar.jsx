import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import Blog from "../Blog/Blog";
import About from "../About/About";

// ============================================================
// ICONS
// ============================================================
const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    width={18}
    height={18}
  >
    <circle cx={11} cy={11} r={8} />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const HeartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={22}
    height={22}
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const CartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={22}
    height={22}
  >
    <circle cx={9} cy={21} r={1} />
    <circle cx={20} cy={21} r={1} />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const LoginIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={20}
    height={20}
  >
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1={15} y1={12} x2={3} y2={12} />
  </svg>
);

const RegisterIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={20}
    height={20}
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx={12} cy={7} r={4} />
    <line x1={19} y1={8} x2={19} y2={14} />
    <line x1={22} y1={11} x2={16} y2={11} />
  </svg>
);

const MenuIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={22}
    height={22}
  >
    <line x1={3} y1={6} x2={21} y2={6} />
    <line x1={3} y1={12} x2={21} y2={12} />
    <line x1={3} y1={18} x2={21} y2={18} />
  </svg>
);

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    width={22}
    height={22}
  >
    <line x1={18} y1={6} x2={6} y2={18} />
    <line x1={6} y1={6} x2={18} y2={18} />
  </svg>
);

const BrowseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={18}
    height={18}
  >
    <line x1={3} y1={6} x2={21} y2={6} />
    <line x1={3} y1={12} x2={21} y2={12} />
    <line x1={3} y1={18} x2={21} y2={18} />
  </svg>
);

const ChevronDown = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    width={13}
    height={13}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

// ============================================================
// CONFIG
// ============================================================
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Accessories", href: "/accessories" },
  { label: "Contact", href: "/contact" },
];
const CATEGORIES = [
  "Accessories",
  "Automotive",
  "Beauty",
  "Clothing",
  "Electronics",
  "Fragrances",
  "Furniture",
  "Groceries",
  "Home & Garden",
  "Home Decoration",
  "Kitchen Accessories",
  "Laptops",
  "Mens Shirts",
  "Mens Shoes",
  "Mens Watches",
  "Mobile Accessories",
  "Skin Care",
  "Smartphones",
  "Sports Accessories",
  "Sunglasses",
  "Tops",
  "Toys",
  "Womens Bags",
  "Womens Dresses",
  "Womens Jewellery",
  "Womens Shoes",
  "Womens Watches",
];

// ============================================================
// SUB-COMPONENTS
// ============================================================
const Logo = () => (
  <a href="/" className="navbar__logo">
    <div className="navbar__logo-icon">
      <svg viewBox="0 0 40 40" width={32} height={32} fill="none">
        <rect
          x={6}
          y={14}
          width={28}
          height={22}
          rx={4}
          fill="white"
          opacity={0.95}
        />
        <path
          d="M14 14 C14 8 26 8 26 14"
          stroke="white"
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M14 24 l4 4 8-8"
          stroke="#1a8fe3"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="navbar__logo-text">
      <span className="navbar__logo-name">Tiger</span>
      <span className="navbar__logo-sub">
        <span>Online</span> Store
      </span>
    </div>
  </a>
);

const Badge = ({ count }) =>
  count > 0 ? <span className="navbar__badge">{count}</span> : null;

// ============================================================
// MAIN NAVBAR
// ============================================================
export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLink, setActiveLink] = useState("Home");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistCount] = useState(0);
  const [cartCount] = useState(0);

  const handleSearch = () => {
    if (searchQuery.trim()) alert(`Searching: ${searchQuery}`);
  };

  const handleNavClick = (label) => {
    setActiveLink(label);
    setMobileOpen(false);
  };

  const closeAll = () => {
    setCategoryOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        {/* ════ TOP BAR ════ */}
        <div className="navbar__top">
          <Logo />

          <div className="navbar__search">
            <div className="navbar__search-wrap">
              <input
                type="text"
                className="navbar__search-input"
                placeholder="Search For Products"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button className="navbar__search-btn" onClick={handleSearch}>
                <SearchIcon />
              </button>
            </div>
          </div>

          <div className="navbar__icons">
            <button className="navbar__icon-btn" aria-label="Wishlist">
              <HeartIcon />
              <Badge count={wishlistCount} />
            </button>
          <Link to="/cart" className="navbar__icon-btn">
  <CartIcon />
  <Badge count={cartCount} />
</Link>
          </div>
        </div>

        {/* ════ BOTTOM NAV BAR ════ */}
        <div className="navbar__bottom">
          {/* Browse Category */}
          <div className="navbar__category">
            <button
              className="navbar__category-btn"
              onClick={() => {
                setCategoryOpen((p) => !p);
                setMobileOpen(false);
              }}
              aria-expanded={categoryOpen}
            >
              <BrowseIcon />
              <span className="navbar__category-label">Browse Category</span>
              <ChevronDown />
            </button>

            {categoryOpen && (
              <div className="navbar__dropdown">
                {CATEGORIES.map((cat) => (
                  <Link
                      key={cat}
                      to={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                      className="navbar__dropdown-item"
                      onClick={() => setCategoryOpen(false)}
                    >
                      {cat}
                    </Link>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Nav Links */}
          <div className="navbar__links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`navbar__link ${activeLink === link.label ? "navbar__link--active" : ""}`}
                onClick={() => handleNavClick(link.label)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="navbar__auth">
            <a href="/login" className="navbar__auth-link" aria-label="Login">
              {" "}
              <LoginIcon />{" "}
            </a>
            <a
              href="/register"
              className="navbar__auth-link"
              aria-label="Register"
            >
              {" "}
              <RegisterIcon />{" "}
            </a>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            className="navbar__hamburger"
            onClick={() => {
              setMobileOpen((p) => !p);
              setCategoryOpen(false);
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* ════ MOBILE DRAWER ════ */}
        <div className={`navbar__mobile-menu ${mobileOpen ? "open" : ""}`}>
          {/* Nav Links */}
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`navbar__mobile-link ${activeLink === link.label ? "navbar__mobile-link--active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.label);
              }}
            >
              {link.label}
            </a>
          ))}

          {/* Categories */}
          <div className="navbar__mobile-cat-title">Categories</div>
          {CATEGORIES.map((cat) => (
            <a
              key={cat}
              href={`/category/${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className="navbar__mobile-cat-link"
              onClick={() => setMobileOpen(false)}
            >
              {cat}
            </a>
          ))}

          {/* Auth */}
          <div className="navbar__mobile-auth">
            <a href="/login" className="navbar__mobile-auth-link">
              {" "}
              <LoginIcon /> Login{" "}
            </a>
            <a href="/register" className="navbar__mobile-auth-link">
              {" "}
              <RegisterIcon /> Register{" "}
            </a>
          </div>
        </div>
      </nav>

      {/* Overlay — closes any open panel */}
      {(categoryOpen || mobileOpen) && (
        <div className="navbar__overlay" onClick={closeAll} />
      )}
    </>
  );
}
