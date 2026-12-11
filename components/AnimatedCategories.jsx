'use client';

import { useEffect, useRef } from 'react';

const categories = [
  ['Sneaker Shoes', 'Everyday essentials', '#f2e3df'],
  ['Running Shoes', 'Find your stride', '#e0edf5'],
  ['Casual Shoes', 'Effortless everyday style', '#e2e7ef'],
  ['Sports Shoes', 'Made for active days', '#fae4d8'],
  ['Formal Shoes', 'A refined finishing touch', '#e9e0da'],
  ['Canvas Shoes', 'Classic casual looks', '#dfedeb'],
];


const audiences = [
  ['For Men', 'Step into comfort & style with men shoes designed for confidence.', '#e9e7e3'],
  ['For Women', "Step into elegance with women's shoes designed for every style", '#e8eef3'],
  ['For Kids', 'Keep little feet happy with kids shoes designed for comfort, fun.', '#f2e8e3'],
];

const promotions = [
  ['Premium Collection', 'Elegant Sandals For Every Occasion', 'On Orders $149 & Above', 'SANDAL20', '#f3dfd5'],
  ['Best Seller', 'Comfort Meets Everyday Premium Style', 'Buy Any Two & Save 25%', 'STYLE25', '#dcebea'],
  ['Limited Offer', 'Stay Warm With Premium kids Boots', 'Flat 30% Off Winter Collection', 'BOOT30', '#f4dfe5'],
];

function CategoryArrow() {
  return <span className="shoexo-category-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg></span>;
}

export default function AnimatedCategories() {
  const section = useRef(null);

  useEffect(() => {
    const root = section.current;
    if (!root || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const animations = new Set();
    const elements = [...root.querySelectorAll('[data-category-reveal]')];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (motion.matches || !entry.target.animate) return;
        const delay = Number(entry.target.dataset.categoryReveal) * 85;
        const animation = entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(30px) scale(.975)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' },
          ],
          { duration: 780, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }
        );
        animations.add(animation);
        animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      });
    }, { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
    const onPreference = () => {
      if (motion.matches) {
        observer.disconnect();
        animations.forEach(animation => animation.cancel());
      }
    };
    motion.addEventListener('change', onPreference);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onPreference);
      animations.forEach(animation => animation.cancel());
    };
  }, []);

  return (
    <div ref={section} className="shoexo-category-stack">
      <section className="shoexo-category" aria-labelledby="shoexo-category-title">
      <div className="section-title section-title-center shoexo-category-heading" data-category-reveal="0">
        <span className="section-sub-title">Shop By Category</span>
        <h2 id="shoexo-category-title">Shop Shoes By Category Today</h2>
      </div>
      <div className="shoexo-category-grid">
        {categories.map(([name, subtitle, color], index) => (
          <div key={name} className="shoexo-category-reveal" data-category-reveal={index % 3}>
            <a className="shoexo-category-card" href="/products.html" style={{ '--category-tint': color }} aria-label={`Shop ${name}`}>
              <div className="shoexo-category-content">
                <span className="shoexo-category-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{name}</h3>
                <p>{subtitle}</p>
                <CategoryArrow />
              </div>
              <figure className="shoexo-category-image">
                <img src={`/images/category-item-image-${index + 1}.jpg`} alt="" loading="lazy" decoding="async" />
              </figure>
            </a>
          </div>
        ))}
      </div>

      </section>
      <section className="shoexo-audience" aria-labelledby="shoexo-audience-title">
        <div className="shoexo-collection-heading" data-category-reveal="0">
          <div><span className="shoexo-collection-kicker">Find your fit</span><h2 id="shoexo-audience-title">Style for every step</h2></div>
          <a className="shoexo-collection-link" href="/products.html">Explore Collection <CategoryArrow /></a>
        </div>
        <div className="shoexo-collection-grid">
          {audiences.map(([name, description, tint], index) => (
            <div className="shoexo-category-reveal" data-category-reveal={index} key={name}>
              <a href="/products.html" className="shoexo-collection-card shoexo-audience-card" style={{ '--category-tint': tint }}>
                <figure className="shoexo-collection-image">
                  <img src={`/images/featured-category-item-image-${index + 1}.jpg`} alt="" loading="lazy" decoding="async" />
                </figure>
                <div className="shoexo-collection-body">
                  <div className="shoexo-collection-copy">
                    <h3>{name}</h3>
                    <p>{description}</p>
                  </div>
                  <CategoryArrow />
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
      <section className="shoexo-promotions" aria-labelledby="shoexo-promotions-title">
        <div className="shoexo-collection-heading" data-category-reveal="0">
          <div><span className="shoexo-collection-kicker">Offers to explore</span><h2 id="shoexo-promotions-title">Discover our collections</h2></div>
        </div>
        <div className="shoexo-collection-grid">
          {promotions.map(([label, name, offer, code, tint], index) => (
            <div className="shoexo-category-reveal" data-category-reveal={index} key={code}>
              <a href="/products.html" className="shoexo-collection-card shoexo-promo-card" style={{ '--category-tint': tint }}>
                <figure className="shoexo-collection-image">
                  <img src={`/images/promo-code-item-image-${index + 1}.jpg`} alt="" loading="lazy" decoding="async" />
                  <span className="shoexo-promo-label">{label}</span>
                </figure>
                <div className="shoexo-collection-body">
                  <h3>{name}</h3>
                  <p>{offer}</p>
                  <div className="shoexo-promo-footer">
                    <span className="shoexo-promo-code">Use Code: <strong>{code}</strong></span>
                    <span className="shoexo-promo-action">Shop Now <CategoryArrow /></span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
