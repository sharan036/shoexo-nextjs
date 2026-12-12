'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { products } from './product-data.mjs';
import { useCart } from './CartProvider';

const money = amount => '₹' + amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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

export default function ProductGrid({ ids = [1,2,3,4,5,6,7,8,9], columns = 4 }) {
  const cart = useCart();
  const root = useRef(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const [preview, setPreview] = useState(null);
  const previewTitle = useId();
  const idsKey = ids.join(',');
  const items = ids.map(id => products.find(product => product.id === id)).filter(Boolean);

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
        ], { duration: 780, delay: (Number(entry.target.dataset.featureReveal) % columns) * 85, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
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
  }, [columns, idsKey]);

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
    <div ref={root} className="shoexo-product-grid-root">
          <div className="shoexo-feature-product-grid" data-columns={columns}>
            {items.map((product, index) => (
              <div key={product.id} className="shoexo-feature-reveal" data-feature-reveal={index}>
                <article className="shoexo-feature-product">
                  <div className="shoexo-feature-media">
                    <a href={`/product-single?id=${product.id}`} aria-label={`View ${product.name}`}><img src={productImage(product)} alt={product.name} loading="lazy" decoding="async" /></a>
                    <span className="shoexo-feature-discount">-{Math.round((1-product.price/product.original)*100)}%</span>
                    <div className="shoexo-feature-actions">
                      <a href="/account-wishlist" aria-label={`View wishlist for ${product.name}`} title="Wishlist"><Icon name="wishlist" /></a>
                      <button type="button" onClick={event => openPreview(product,event)} aria-label={`Quick view ${product.name}`} title="Quick view"><Icon name="preview" /></button>
                      <button type="button" aria-label={`Add ${product.name} to bag`} title="Add to bag" onClick={event => cart.add(product.id,1,'',event.currentTarget)}><Icon name="cart" /></button>
                    </div>
                  </div>
                  <div className="shoexo-feature-product-body">
                    <Rating />
                    <h3><a href={`/product-single?id=${product.id}`}>{product.name}</a></h3>
                    <Price product={product} />
                  </div>
                </article>
              </div>
            ))}
          </div>
      <dialog ref={dialog} className="shoexo-feature-dialog" aria-labelledby={previewTitle} onClose={closePreview} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }} data-lenis-prevent>
        {preview && <div className="shoexo-feature-dialog-content">
          <button className="shoexo-feature-dialog-close" type="button" aria-label="Close quick view" onClick={() => dialog.current.close()} autoFocus>×</button>
          <img className="shoexo-feature-dialog-image" src={productImage(preview)} alt={preview.name} />
          <div className="shoexo-feature-dialog-copy">
            <span className="shoexo-feature-number">Quick view</span>
            <Rating />
            <h2 id={previewTitle}>{preview.name}</h2>
            <Price product={preview} />
            <button className="shoexo-bag-primary" type="button" onClick={event => { dialog.current.close(); cart.add(preview.id,1,'',event.currentTarget); }}>Add To Cart <Arrow /></button>
            <a className="shoexo-feature-link" href={`/product-single?id=${preview.id}`}>View Product <Arrow /></a>
          </div>
        </div>}
      </dialog>

    </div>
  );
}
