'use client';

import { useEffect, useRef, useState } from 'react';

const products = [
  { id: 1, name: 'Floral Print Casual Sneakers', price: 850, original: 920 },
  { id: 2, name: 'Beige Comfort Slide Sandals', price: 370, original: 540 },
  { id: 3, name: 'Performance Running Shoes', price: 1250, original: 1500 },
  { id: 4, name: 'Kids Floral Garden Clogs', price: 630, original: 850 },
];
const collections = [
  { id: 1, name: 'Sports Shoes', tint: '#e0edf2', ink: '#24536a' },
  { id: 2, name: 'Formal Shoes', tint: '#e9e0da', ink: '#493733' },
  { id: 3, name: 'Casual Shoes', tint: '#e1eee7', ink: '#2c6252' },
];
const money = amount => '₹' + amount.toFixed(2);
const productImage = product => `/images/product-image-${product.id}.jpg`;

function Arrow() {
  return <span className="shoexo-feature-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
}
function Price({ product }) {
  return <div className="shoexo-feature-price"><strong>{money(product.price)}</strong><del>{money(product.original)}</del></div>;
}
function Rating() {
  return <span className="shoexo-feature-rating" aria-label="5 out of 5 stars"><span aria-hidden="true">★★★★★</span></span>;
}
function Icon({ name }) {
  return <img src={`/images/icon-${name}-primary.svg`} width="19" height="19" alt="" />;
}

export default function AnimatedFeatured() {
  const root = useRef(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [preview, setPreview] = useState(null);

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
    root.current.querySelectorAll('[data-feature-reveal]').forEach(el => observer.observe(el));
    const onPreference = () => {
      if (reduced.matches) { observer.disconnect(); animations.forEach(a => a.cancel()); }
    };
    reduced.addEventListener('change', onPreference);
    return () => { observer.disconnect(); reduced.removeEventListener('change', onPreference); animations.forEach(a => a.cancel()); };
  }, []);

  useEffect(() => {
    if (preview && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [preview]);

  function openPreview(product, event) {
    trigger.current = event.currentTarget;
    setPreview(product);
  }
  function closePreview() {
    setPreview(null);
    trigger.current?.focus();
  }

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
          <div className="shoexo-feature-product-grid">
            {products.map((product, index) => (
              <div key={product.id} className="shoexo-feature-reveal" data-feature-reveal={index}>
                <article className="shoexo-feature-product">
                  <div className="shoexo-feature-media">
                    <a href="/product-single" aria-label={`View ${product.name}`}><img src={productImage(product)} alt={product.name} loading="lazy" decoding="async" /></a>
                    <span className="shoexo-feature-discount">-{Math.round((1-product.price/product.original)*100)}%</span>
                    <div className="shoexo-feature-actions">
                      <a href="/account-wishlist" aria-label={`View wishlist for ${product.name}`} title="Wishlist"><Icon name="wishlist" /></a>
                      <button type="button" onClick={event => openPreview(product,event)} aria-label={`Quick view ${product.name}`} title="Quick view"><Icon name="preview" /></button>
                      <a href="/cart" aria-label="View shopping bag" title="Shopping bag"><Icon name="cart" /></a>
                    </div>
                  </div>
                  <div className="shoexo-feature-product-body">
                    <Rating />
                    <h3><a href="/product-single">{product.name}</a></h3>
                    <Price product={product} />
                  </div>
                </article>
              </div>
            ))}
          </div>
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
          <div className="shoexo-feature-collection-grid">
            {collections.map((collection,index) => (
              <div className="shoexo-feature-reveal" key={collection.id} data-feature-reveal={index}>
                <a className="shoexo-feature-collection-card" href="/products" style={{ '--feature-tint': collection.tint, '--feature-ink': collection.ink }}>
                  <div className="shoexo-feature-collection-copy">
                    <span className="shoexo-feature-number" aria-hidden="true">{String(collection.id).padStart(2,'0')}</span>
                    <h3>{collection.name}</h3>
                    <p>On Orders $154 + Use Code : GET25% Off</p>
                    <span className="shoexo-feature-collection-cta">Shop Now <Arrow /></span>
                  </div>
                  <div className="shoexo-feature-collection-art">
                    <figure className="shoexo-feature-lifestyle"><img src={`/images/featured-collection-image-${collection.id}.jpg`} alt="" loading="lazy" decoding="async" /></figure>
                    <figure className="shoexo-feature-cutout"><img src={`/images/feature-collection-body-image-${collection.id}.png`} alt="" loading="lazy" decoding="async" /></figure>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <dialog ref={dialog} className="shoexo-feature-dialog" aria-labelledby="featured-preview-title" onClose={closePreview} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }} data-lenis-prevent>
        {preview && <div className="shoexo-feature-dialog-content">
          <button className="shoexo-feature-dialog-close" type="button" aria-label="Close quick view" onClick={() => dialog.current.close()} autoFocus>×</button>
          <img className="shoexo-feature-dialog-image" src={productImage(preview)} alt={preview.name} />
          <div className="shoexo-feature-dialog-copy">
            <span className="shoexo-feature-number">Quick view</span>
            <Rating />
            <h2 id="featured-preview-title">{preview.name}</h2>
            <Price product={preview} />
            <a className="shoexo-feature-link" href="/product-single">View Product <Arrow /></a>
          </div>
        </div>}
      </dialog>
    </div>
  );
}
