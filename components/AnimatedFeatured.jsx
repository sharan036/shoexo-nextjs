'use client';

import { useEffect, useRef } from 'react';
import ProductGrid from './ProductGrid';

const collections = [
  { id: 1, name: 'Sports Shoes', tint: '#e0edf2', ink: '#24536a' },
  { id: 2, name: 'Formal Shoes', tint: '#e9e0da', ink: '#493733' },
  { id: 3, name: 'Casual Shoes', tint: '#e1eee7', ink: '#2c6252' },
];
function Arrow() {
  return <span className="shoexo-feature-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
}
export default function AnimatedFeatured() {
  const root = useRef(null);

  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced.matches || !entry.target.animate) continue;
        const animation = entry.target.animate([
          { opacity: 0, transform: 'translateY(30px) scale(.975)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ], { duration: 780, delay: Number(entry.target.dataset.featureReveal) * 85, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
        animations.add(animation);
        animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      }
    }, { threshold: .12 });
    root.current.querySelectorAll('[data-feature-reveal]').forEach(el => { if (!el.closest('.shoexo-product-grid-root')) observer.observe(el); });
    const onPreference = () => {
      if (reduced.matches) { observer.disconnect(); animations.forEach(a => a.cancel()); }
    };
    reduced.addEventListener('change', onPreference);
    return () => { observer.disconnect(); reduced.removeEventListener('change', onPreference); animations.forEach(a => a.cancel()); };
  }, []);


  return (
    <div ref={root} className="shoexo-featured">
      <section className="featured-products shoexo-feature-section" aria-labelledby="featured-products-title">
        <div className="container">
          <div className="shoexo-feature-heading" data-feature-reveal="0">
            <div className="section-title">
              <span className="section-sub-title">Featured Products</span>
              <h2 id="featured-products-title">Shop Our Featured Shoes Today</h2>
            </div>
            <a className="shoexo-feature-link" href="/products">View All Products <Arrow /></a>
          </div>
          <ProductGrid ids={[1,2,3,4]} />
        </div>
      </section>
      <section className="featured-collection shoexo-feature-section" aria-labelledby="featured-collection-title">
        <div className="container">
          <div className="shoexo-feature-heading" data-feature-reveal="0">
            <div className="section-title">
              <span className="section-sub-title">Featured Collection</span>
              <h2 id="featured-collection-title">Walk Further With Everyday Comfort</h2>
            </div>
            <a className="shoexo-feature-link" href="/products">Explore Collection <Arrow /></a>
          </div>
          <div className="featured-collection-item-list">
            {collections.map((collection,index) => (
              <a key={collection.id} href="/products" className={`featured-collection-item item-${collection.id}`} data-feature-reveal={index}>
                <div className="featured-collection-item-body">
                  <div className="featured-collection-item-content">
                    <h2>{collection.name.split(' ')[0]} <span>Shoes</span></h2>
                    <p>Discover special prices on selected styles</p>
                  </div>
                  <div className="feature-collection-body-image">
                    <figure><img src={`/images/feature-collection-body-image-${collection.id}.png`} alt="" loading="lazy" decoding="async" /></figure>
                  </div>
                </div>
                <div className="featured-collection-item-image">
                  <figure><img src={`/images/featured-collection-image-${collection.id}.jpg`} alt="" loading="lazy" decoding="async" /></figure>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
