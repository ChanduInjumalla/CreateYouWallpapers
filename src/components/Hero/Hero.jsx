import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { NextIcon, PrevIcon } from '../Icons/Icons';
import './Hero.css';

const SLIDES = [
  {
    image: '/images/hero/hero-wallpaper-living.jpg',
    alt: 'Living room with a gold botanical wallpaper mural on a double-height wall',
    title: 'Home to beautiful wall interiors',
    ctaText: 'Book Free Consultation',
    consult: true,
  },
  {
    image: '/images/hero/hero-fluted-living.jpg',
    alt: 'Living room with vertical fluted panels and a marble entertainment wall',
    title: 'Want to know how much your wall interiors will cost?',
    ctaText: 'Calculate Now',
    ctaUrl: '/price-calculator',
  },
  {
    image: '/images/hero/hero-geometric-living.jpg',
    alt: 'Dining and living space with textured wall panels',
    title: "Introducing India's first lifetime warranty on wall styling*",
    ctaText: 'Book Free Consultation',
    consult: true,
  },
];

const INTERVAL = 6000;

export default function Hero({ onOpenConsultation }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);

  const move = useCallback((step) => {
    setCurrent((prev) => (prev + step + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => move(1), INTERVAL);
    return () => clearInterval(timer);
  }, [paused, move, current]);

  const onTouchEnd = (e) => {
    const distance = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(distance) > 50) move(distance > 0 ? 1 : -1);
  };

  const slide = SLIDES[current];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Wallpaper and wall panel showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero__images">
        {SLIDES.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.alt}
            className={i === current ? 'is-active' : ''}
            aria-hidden={i !== current}
            fetchPriority={i === 0 ? 'high' : 'low'}
          />
        ))}
      </div>

      <div className="hero__panel">
        <h1 className="hero__title">{slide.title}</h1>
        <div className="hero__row">
          {slide.consult ? (
            <button type="button" className="btn btn--primary" onClick={onOpenConsultation}>{slide.ctaText}</button>
          ) : (
            <Link to={slide.ctaUrl} className="btn btn--primary">{slide.ctaText}</Link>
          )}
          <div className="hero__controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous slide"><PrevIcon /></button>
            <span aria-hidden="true">{current + 1} / {SLIDES.length}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next slide"><NextIcon /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
