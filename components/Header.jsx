'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from './CartProvider';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'Blog', href: '/blog' },
  { label: 'My Account', children: [
    ['Login / Register', '/login'],
    ['Forgot Password', '/forgot-password'],
    ['My Order', '/account-order'],
    ['My Download', '/account-download'],
  ] },
  { label: 'Pages', children: [
    ['Checkout', '/checkout'],
    ['Owner Dashboard (Demo)', '/admin'],
    ['Order Received', '/order-received'],
    ['About Us', '/about'],
    ['Testimonials', '/testimonials'],
    ['FAQs', '/faqs'],
    ['404', '/404'],
  ] },
  { label: 'Contact Us', href: '/contact' },
];

function Icon({ name }) {
  return <img src={`/images/icon-${name}-primary.svg`} alt="" width="21" height="21" />;
}
function Chevron() {
  return <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Header() {
  const cart = useCart();
  const headerRef = useRef(null);
  const menuButton = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [currentPath, setCurrentPath] = useState('');
  const normalize = path => path.replace(/\.html$/, '').replace(/^\/index$/, '/').replace(/\/$/, '') || '/';
  const isCurrent = href => currentPath !== '' && normalize(currentPath) === normalize(href);
  const closeMenu = () => { setMobileOpen(false); setExpanded(null); };

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    setCurrentPath(window.location.pathname);
    let frame = 0;
    const update = () => {
      frame = 0;
      header.classList.toggle('is-scrolled', window.scrollY > 0 && header.getBoundingClientRect().top <= 1);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const desktop = matchMedia('(min-width: 1180px)');
    const onBreakpoint = () => { setMobileOpen(false); setExpanded(null); schedule(); };
    const onOutside = event => {
      if (!header.contains(event.target)) { setExpanded(null); setMobileOpen(false); }
    };
    const onEscape = event => {
      if (event.key !== 'Escape' || !header.contains(document.activeElement)) return;
      const focused = document.activeElement;
      const group = focused?.closest('[data-nav-group]');
      if (group?.querySelector('button[aria-expanded="true"]')) {
        group.querySelector('button').focus();
        setExpanded(null);
      } else if (!desktop.matches && menuButton.current?.getAttribute('aria-expanded') === 'true') {
        setMobileOpen(false); setExpanded(null); menuButton.current.focus();
      } else { setExpanded(null); }
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    desktop.addEventListener('change', onBreakpoint);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      desktop.removeEventListener('change', onBreakpoint);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  return (
    <>
      <header ref={headerRef} className="main-header boutique-header">
        <div className="boutique-nav-surface">
          <nav className="boutique-nav container" aria-label="Main navigation">
            <a className="boutique-brand" href="/" aria-label="Shoexo home">
              <img src="/images/logo.svg" alt="Shoexo" />
            </a>
            <div id="shoexo-navigation" className="boutique-navigation" data-open={mobileOpen} data-lenis-prevent>
              <ul className="boutique-links">
                {links.map((item, i) => (
                  <li key={item.label} className="boutique-nav-item" data-nav-group style={{ '--nav-index': i }}>
                    {item.href ? (
                      <a className="boutique-link" href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined} onClick={closeMenu}>{item.label}</a>
                    ) : (
                      <>
                        <button type="button" className="boutique-link" aria-expanded={expanded === i} aria-controls={`boutique-submenu-${i}`} onClick={() => setExpanded(value => value === i ? null : i)}>
                          {item.label}<Chevron />
                        </button>
                        <div id={`boutique-submenu-${i}`} className="boutique-submenu" data-open={expanded === i} inert={expanded !== i ? true : undefined}>
                          <ul>
                            {item.children.map(([label, href]) => <li key={href}><a href={href} aria-current={isCurrent(href) ? 'page' : undefined} onClick={closeMenu}>{label}</a></li>)}
                          </ul>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <div className="boutique-mobile-shortcuts">
                <a href="/account-wishlist">Wishlist</a>
                <a href="/account-dashboard">My account</a>
                <a href="/cart">Shopping bag</a>
              </div>
            </div>
            <div className="boutique-actions">
              <button type="button" className="boutique-search" aria-label="Search products" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={closeMenu}>
                <Icon name="search" /><span>Search</span>
              </button>
              <a className="boutique-icon boutique-wishlist" href="/account-wishlist" aria-label="Wishlist"><Icon name="wishlist" /></a>
              <a className="boutique-icon boutique-account" href="/account-dashboard" aria-label="My account"><Icon name="user" /></a>
              <button type="button" className="boutique-icon boutique-cart shoexo-bag-trigger" data-cart-anchor aria-label={`Shopping bag, ${cart.count} items`} onClick={() => { closeMenu(); cart.setOpen(true); }}><Icon name="cart" /><span className="shoexo-cart-count" key={cart.revision}>{cart.count}</span></button>
              <button ref={menuButton} className="boutique-menu-toggle" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="shoexo-navigation" onClick={() => { setMobileOpen(v => !v); setExpanded(null); }}>
                <span/><span/>
              </button>
            </div>
          </nav>
        </div>
      </header>
      <div className="header-action-details boutique-search-host">
        <div className="modal fade" id="exampleModal" tabIndex={-1} role="dialog" aria-label="Search products" aria-hidden="true" data-lenis-prevent>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <button type="button" className="close" data-bs-dismiss="modal" aria-label="Close"><i className="fa-solid fa-xmark" /></button>
              <div className="modal-search-form">
                <input type="text" name="search" className="form-control" id="search" aria-label="Search your product" placeholder="Search Your Product" />
                <button type="submit" className="modal-search-btn" aria-label="Search"><i className="fa-solid fa-magnifying-glass" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
