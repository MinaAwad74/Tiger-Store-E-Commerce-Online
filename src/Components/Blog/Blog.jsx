import { useState, useEffect, useRef } from "react";
import "./Blog.css";

const categories = ["All", "Tech", "Smartphones", "Laptops", "Accessories", "Lifestyle", "Tips & Tricks"];

const posts = [
  {
    id: 1,
    title: "Top 10 Smartphones of 2025 You Should Know About",
    excerpt: "We break down the best smartphones released this year — from flagship killers to ultra-premium powerhouses that redefine what's possible.",
    category: "Smartphones",
    date: "Feb 20, 2025",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=85&fit=crop",
    author: { name: "James Carter", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop" },
    featured: true,
  },
  {
    id: 2,
    title: "MacBook vs Windows Laptops: Which Should You Buy in 2025?",
    excerpt: "A deep-dive comparison of Apple Silicon MacBooks versus the best Windows ultrabooks to help you make the right call.",
    category: "Laptops",
    date: "Feb 15, 2025",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=85&fit=crop",
    author: { name: "Sarah Mitchell", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 3,
    title: "5 Must-Have Phone Accessories for Everyday Use",
    excerpt: "From MagSafe chargers to power banks and camera lenses — these accessories will upgrade your mobile experience.",
    category: "Accessories",
    date: "Feb 10, 2025",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=85&fit=crop",
    author: { name: "Amara Osei", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 4,
    title: "How to Choose the Right Tablet for Work and Study",
    excerpt: "iPad Pro, Samsung Tab S9, or Surface Pro? We help you decide which tablet fits your workflow and budget.",
    category: "Tech",
    date: "Feb 5, 2025",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=85&fit=crop",
    author: { name: "David Nguyen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 5,
    title: "The Best Budget Smartphones Under $300 Right Now",
    excerpt: "You don't need to spend a fortune for a great phone. Here are the top picks that deliver exceptional value.",
    category: "Smartphones",
    date: "Jan 28, 2025",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=85&fit=crop",
    author: { name: "James Carter", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 6,
    title: "Gaming Laptops in 2025: Power Meets Portability",
    excerpt: "The latest gaming laptops from Asus ROG, Razer, and MSI are thinner and more powerful than ever before.",
    category: "Laptops",
    date: "Jan 22, 2025",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=85&fit=crop",
    author: { name: "David Nguyen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 7,
    title: "10 Tech Tips to Get More From Your Smartphone",
    excerpt: "Hidden features, productivity hacks, and settings you never knew existed — unlock your phone's full potential.",
    category: "Tips & Tricks",
    date: "Jan 18, 2025",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=85&fit=crop",
    author: { name: "Sarah Mitchell", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 8,
    title: "How to Build a Minimal and Stylish Tech Setup at Home",
    excerpt: "A clean desk setup doesn't have to cost a fortune. Here's how to create a workspace that's both productive and aesthetic.",
    category: "Lifestyle",
    date: "Jan 12, 2025",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=85&fit=crop",
    author: { name: "Amara Osei", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80&fit=crop" },
    featured: false,
  },
  {
    id: 9,
    title: "Wireless Charging in 2025: Everything You Need to Know",
    excerpt: "MagSafe, Qi2, 100W wireless — the future of charging is here and it's faster than you think.",
    category: "Accessories",
    date: "Jan 7, 2025",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=85&fit=crop",
    author: { name: "James Carter", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop" },
    featured: false,
  },
];

const categoryColors = {
  Tech:            { bg: "#ede9fe", text: "#6366f1" },
  Smartphones:     { bg: "#dbeafe", text: "#1a8cff" },
  Laptops:         { bg: "#d1fae5", text: "#10b981" },
  Accessories:     { bg: "#fef3c7", text: "#d97706" },
  Lifestyle:       { bg: "#fce7f3", text: "#ec4899" },
  "Tips & Tricks": { bg: "#ede9fe", text: "#8b5cf6" },
};

/* ── Animate on scroll ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function CategoryBadge({ category }) {
  const c = categoryColors[category] || { bg: "#dbeafe", text: "#1a8cff" };
  return (
    <span className="cat-badge" style={{ background: c.bg, color: c.text }}>
      {category}
    </span>
  );
}

/* ── Featured Card ── */
function FeaturedCard({ post }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`featured-card ${visible ? "revealed" : ""}`}>
      <div className="featured-img-side">
        <img src={post.img} alt={post.title} />
        <div className="featured-img-gradient" />
        <div className="featured-img-badge">⭐ Featured</div>
      </div>
      <div className="featured-info-side">
        <CategoryBadge category={post.category} />
        <h2 className="featured-title">{post.title}</h2>
        <p className="featured-excerpt">{post.excerpt}</p>
        <div className="featured-meta">
          <img src={post.author.avatar} alt={post.author.name} className="av-lg" />
          <div>
            <div className="av-name">{post.author.name}</div>
            <div className="av-sub">{post.date} &nbsp;·&nbsp; ⏱ {post.readTime}</div>
          </div>
        </div>
        <button className="btn-featured">
          Read Full Article
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </div>
  );
}

/* ── Post Card ── */
function PostCard({ post, index }) {
  const [ref, visible] = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      className={`post-card ${visible ? "revealed" : ""}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="post-img-wrap">
        <img
          src={post.img} alt={post.title}
          className={hovered ? "zoomed" : ""}
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=85"; }}
        />
        <div className="post-img-overlay" />
        <div className="post-cat-float">
          <CategoryBadge category={post.category} />
        </div>
        <div className="post-read-overlay">
          <span className="read-icon">→</span>
        </div>
      </div>

      <div className="post-body">
        <h3 className="post-title">{post.title}</h3>
        <p className="post-excerpt">{post.excerpt}</p>
        <div className="post-footer">
          <div className="post-author">
            <img src={post.author.avatar} alt={post.author.name} className="av-sm" />
            <div>
              <div className="av-name-sm">{post.author.name}</div>
              <div className="av-info">{post.date} · {post.readTime}</div>
            </div>
          </div>
          <button className="btn-sm">Read →</button>
        </div>
      </div>

      {/* Shine effect */}
      <div className="card-shine" />
    </div>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [headerRef, headerVisible] = useReveal();

  const featured = posts.find((p) => p.featured);
  const rest     = posts.filter((p) => !p.featured);

  const filtered = rest.filter((p) => {
    const matchCat    = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="blog-page">

      {/* ══ HERO ══ */}
      <header className="blog-hero">
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />

        <div ref={headerRef} className={`blog-container hero-inner ${headerVisible ? "revealed" : ""}`}>
          <span className="hero-eyebrow">📰 Our Blog</span>
          <h1 className="hero-title">
            News, Tips &<br />
            <span className="hero-accent">Insights</span>
          </h1>
          <p className="hero-subtitle">
            Stay up to date with the latest tech trends, product reviews, and shopping guides.
          </p>

          {/* Search Bar */}
          <div className="search-wrap">
            <span className="search-ico">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setActiveCategory("All"); }}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch("")}>✕</button>
            )}
          </div>
        </div>

        <div className="hero-wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f8fbff" />
          </svg>
        </div>
      </header>

      <div className="blog-container blog-body">

        {/* ══ FEATURED ══ */}
        {!search && activeCategory === "All" && featured && (
          <section className="blog-featured-section">
            <FeaturedCard post={featured} />
          </section>
        )}

        {/* ══ CATEGORY PILLS ══ */}
        <div className="cats-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ══ POSTS GRID ══ */}
        {filtered.length > 0 ? (
          <div className="posts-grid">
            {filtered.map((post, i) => (
              <PostCard key={post.id} post={post} index={i} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">📭</div>
            <h3>No articles found</h3>
            <p>Try a different search term or browse all categories.</p>
            <button className="cat-pill active" onClick={() => { setSearch(""); setActiveCategory("All"); }}>
              Show All
            </button>
          </div>
        )}

        {/* ══ LOAD MORE ══ */}
        {filtered.length > 0 && (
          <div className="load-more-row">
            <button className="btn-load-more">
              <span>Load More Articles</span>
              <span className="lm-arrow">↓</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}