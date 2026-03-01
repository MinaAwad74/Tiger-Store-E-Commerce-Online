import { useState, useEffect } from "react";
import "./Bannar.css";

import hero1 from "../../assets/img/banner_Hero1.jpg";
import hero2 from "../../assets/img/banner_Hero2.jpg";
import hero3 from "../../assets/img/banner_Hero3.jpg";

const SLIDES = [
  {
    id: 1,
    badge: "INTRODUCING THE NEW",
    title: "Microsoft Xbox\n360 Controller",
    subtitle: "Windows Xp/10/7/8 Ps3, Tv Box",
    btnText: "Shop Now",
    btnLink: "/shop",
    image: hero1,
    imageAlt: "Xbox 360 Controller",
  },
  {
    id: 2,
    badge: "BEST SELLER 2024",
    title: "Smart Wireless\nSpeaker",
    subtitle: "360° Sound · Bluetooth 5.0 · Voice Control",
    btnText: "Shop Now",
    btnLink: "/shop",
    image: hero2,
    imageAlt: "Smart Wireless Speaker",
  },
  {
    id: 3,
    badge: "LIMITED OFFER",
    title: "Digital Music\nPlayer Pro",
    subtitle: "FM Radio · HD Audio · 128GB Storage",
    btnText: "Shop Now",
    btnLink: "/shop",
    image: hero3,
    imageAlt: "Digital Music Player",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 300);
  };

  const slide = SLIDES[current];

  return (
    <section className="banner">

      {/* ── Background Image (full width, covers whole banner) ── */}
      <img
        key={slide.id}
        src={slide.image}
        alt={slide.imageAlt}
        className={`banner__bg-img ${animating ? "banner__bg-img--exit" : "banner__bg-img--enter"}`}
      />

      {/* ── Left: Text Content (sits on top of image) ── */}
      <div className={`banner__content ${animating ? "banner__content--exit" : "banner__content--enter"}`}>
        <span className="banner__badge">{slide.badge}</span>
        <h1 className="banner__title">
          {slide.title.split("\n").map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
        <p className="banner__subtitle">{slide.subtitle}</p>
        <a href={slide.btnLink} className="banner__btn">{slide.btnText}</a>
      </div>

      {/* ── Dots ── */}
      <div className="banner__dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`banner__dot ${i === current ? "banner__dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

    </section>
  );
}