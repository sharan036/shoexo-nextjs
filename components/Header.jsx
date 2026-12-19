'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from './CartProvider';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Owner Dashboard', href: '/admin' },
];

function Icon({ name }) {
  return <img src={`/images/icon-${name}-primary.svg`} alt="" width="21" height="21" />;
}
export default function Header() {
  const cart = useCart();
  const headerRef = useRef(null);
  const menuButton = useRef(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');
  const normalize = path => path.replace(/\.html$/, '').replace(/^\/index$/, '/').replace(/\/$/, '') || '/';
  const isCurrent = href => currentPath !== '' && normalize(currentPath) === normalize(href);
  const closeMenu = () => { setMobileOpen(false); };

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
    const onBreakpoint = () => { setMobileOpen(false); schedule(); };
    const onOutside = event => {
      if (!header.contains(event.target)) { setMobileOpen(false); }
    };
    const onEscape = event => {
      if (event.key !== 'Escape' || !header.contains(document.activeElement)) return;
      if (!desktop.matches && menuButton.current?.getAttribute('aria-expanded') === 'true') {
        setMobileOpen(false);
        menuButton.current.focus();
      }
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
            <a className="boutique-brand" href="/" aria-label="Royal Step home">
              <img src="/images/logo.svg" alt="Royal Step" />
            </a>
            <div id="shoexo-navigation" className="boutique-navigation" data-open={mobileOpen} data-lenis-prevent>
              <ul className="boutique-links">
                {links.map((item, i) => (
                  <li key={item.label} className="boutique-nav-item" data-nav-group style={{ '--nav-index': i }}>
                    <a className="boutique-link" href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined} onClick={closeMenu}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <div className="boutique-mobile-shortcuts">
                <a href="/cart" onClick={closeMenu}>View shopping bag</a>
              </div>
            </div>
            <div className="boutique-actions">
              <button type="button" className="boutique-search" aria-label="Search products" data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={closeMenu}>
                <Icon name="search" /><span>Search</span>
              </button>
              <button type="button" className="boutique-icon boutique-cart shoexo-bag-trigger" data-cart-anchor aria-label={`Shopping bag, ${cart.count} items`} onClick={() => { closeMenu(); cart.setOpen(true); }}><Icon name="cart" /><span className="shoexo-cart-count" key={cart.revision}>{cart.count}</span></button>
              <button ref={menuButton} className="boutique-menu-toggle" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="shoexo-navigation" onClick={() => { setMobileOpen(v => !v); }}>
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
              <form className="modal-search-form" action="/products#shop-catalog" method="get">
                <input type="text" name="q" className="form-control" id="search" aria-label="Search your product" placeholder="Search Your Product" />
                <button type="submit" className="modal-search-btn" aria-label="Search"><i className="fa-solid fa-magnifying-glass" /></button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
