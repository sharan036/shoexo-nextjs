'use client';

import { useEffect, useRef, useState } from 'react';

const navigation = [
  ['Quick Links', [
    ['Home', '/'],
    ['About Us', '/about'],
    ['New Arrivals', '/products'],
    ['Best Sellers', '/products'],
    ['Latest Blog', '/blog'],
    ['Contact Us', '/contact'],
  ]],
  ['Customer Support', [
    ['My Account', '/account-dashboard'],
    ['Privacy Policy', '/privacy-policy'],
    ['Return & Exchange', '/refund-return'],
    ['FAQs', '/faqs'],
    ['Track Order', '/order-received'],
    ['Terms & Conditions', '/term-condition'],
  ]],
];

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" width="18" height="18" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Footer() {
  const root = useRef(null);
  const [newsletterMessage, setNewsletterMessage] = useState('');

  useEffect(() => {
    const footer = root.current;
    if (!footer || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const animations = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches || !entry.target.animate) continue;
        const wordmark = entry.target.hasAttribute('data-footer-wordmark');
        const animation = entry.target.animate(
          wordmark
            ? [{ opacity: 0, transform: 'scale(.98)' }, { opacity: 1, transform: 'scale(1)' }]
            : [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: wordmark ? 1800 : 760, delay: wordmark ? 0 : Number(entry.target.dataset.footerReveal || 0) * 80, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
        );
        animations.add(animation);
        animation.finished.catch(() => {}).finally(() => animations.delete(animation));
      }
    }, { threshold: .12 });
    footer.querySelectorAll('[data-footer-reveal],[data-footer-wordmark]').forEach(el => observer.observe(el));
    const onPreference = () => { if (motion.matches) { observer.disconnect(); animations.forEach(a => a.cancel()); } };
    motion.addEventListener('change', onPreference);
    return () => { observer.disconnect(); motion.removeEventListener('change', onPreference); animations.forEach(a => a.cancel()); };
  }, []);

  function subscribe(event) {
    event.preventDefault();
    // The original storefront is a static template with no mailing service.
    setNewsletterMessage('Online newsletter sign-up is not connected yet.');
  }

  return (
    <footer ref={root} className="shoexo-vize-footer" aria-label="Site footer">
      <div className="container">
        <div className="shoexo-vize-shell">
          <div className="shoexo-vize-card">
            <div className="shoexo-vize-grid">
              <div className="shoexo-vize-brand" data-footer-reveal="0">
                <a href="/" className="shoexo-vize-logo" aria-label="Royal Step home"><img src="/images/logo.svg" alt="Royal Step" /></a>
                <p className="shoexo-vize-tagline">Walk Better, Live Better Daily.</p>
                <address>
                  <p>78 Market Street Urban, Central City Ahmedabad, Gujarat 380009</p>
                  <p>Retail Hub, West End Mumbai, Maharashtra 400001</p>
                </address>
              </div>
              {navigation.map(([heading, links], index) => (
                <nav key={heading} className="shoexo-vize-links" aria-label={heading} data-footer-reveal={index+1}>
                  <h2>{heading}</h2>
                  <ul>{links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
                </nav>
              ))}
              <section className="shoexo-vize-newsletter" aria-labelledby="shoexo-newsletter-title" data-footer-reveal="3">
                <h2 id="shoexo-newsletter-title">Subscribe Newsletter</h2>
                <p>Explore new arrivals, collections and store offers.</p>
                <form id="newslettersForm" onSubmit={subscribe}>
                  <label className="shoexo-vize-sr" htmlFor="mail">Email address</label>
                  <input id="mail" name="mail" type="email" autoComplete="email" placeholder="Enter email address" required onChange={() => setNewsletterMessage('')} />
                  <button type="submit">Subscribe <Arrow /></button>
                </form>
                <p className="shoexo-vize-status" role="status">{newsletterMessage}</p>
                <div className="shoexo-vize-payments" aria-label="Payment method logos">
                  {Array.from({ length: 6 }, (_, i) => <img key={i} src={`/images/icon-payment-option-${i+1}.svg`} alt="" width="46" height="30" loading="lazy" />)}
                </div>
              </section>
            </div>
          </div>
          <div className="shoexo-vize-legal">
            <p>© 2026 Royal Step. All rights reserved.</p>
            <nav aria-label="Legal links">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/term-condition">Terms &amp; Conditions</a>
            </nav>
          </div>
        </div>
        <div className="shoexo-vize-wordmark" data-footer-wordmark aria-hidden="true">
          <svg className="shoexo-vize-filter" width="0" height="0" focusable="false">
            <defs>
              <filter id="shoexo-footer-glass" x="-20%" y="-30%" width="140%" height="160%" colorInterpolationFilters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blurredAlpha"/>
                <feOffset in="blurredAlpha" dx="0" dy="3" result="lowerEdge"/>
                <feComposite in="SourceAlpha" in2="lowerEdge" operator="out" result="highlightMask"/>
                <feFlood floodColor="#fff" floodOpacity=".92" result="highlight"/>
                <feComposite in="highlight" in2="highlightMask" operator="in" result="litEdge"/>
                <feOffset in="blurredAlpha" dx="0" dy="-3" result="upperEdge"/>
                <feComposite in="SourceAlpha" in2="upperEdge" operator="out" result="shadowMask"/>
                <feFlood floodColor="#82786e" floodOpacity=".23" result="shade"/>
                <feComposite in="shade" in2="shadowMask" operator="in" result="darkEdge"/>
                <feDropShadow in="SourceGraphic" dx="0" dy="6" stdDeviation="5" floodColor="#776b5e" floodOpacity=".22" result="castShadow"/>
                <feMerge><feMergeNode in="castShadow"/><feMergeNode in="litEdge"/><feMergeNode in="darkEdge"/></feMerge>
              </filter>
            </defs>
          </svg>
          <svg className="shoexo-vize-wordmark-art" viewBox="0 0 1200 250" role="presentation" focusable="false">
            <defs><linearGradient id="shoexo-footer-letter-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fffdf9"/><stop offset="100%" stopColor="#e8e2d9"/></linearGradient></defs>
            <text x="600" y="202" textAnchor="middle" textLength="1130" lengthAdjust="spacingAndGlyphs" fill="url(#shoexo-footer-letter-fill)" filter="url(#shoexo-footer-glass)">royal step</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
