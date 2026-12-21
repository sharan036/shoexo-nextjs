'use client';

import { useEffect } from 'react';

// The source template uses DOM-mutating jQuery/GSAP plugins. Start them only
// after React hydration, in their original dependency order. Native anchor
// navigation intentionally reloads the document to preserve plugin lifecycle.
const files = [
  'jquery.min.js', 'bootstrap.min.js', 'validator.min.js', 'jquery.slicknav.js',
  'swiper-bundle.min.js', 'jquery.waypoints.min.js', 'counter.min.js',
  'jquery.magnific-popup.min.js', 'lenis.min.js', 'parallaxie.js', 'gsap.min.js',
  'magiccursor.js', 'SplitText.min.js', 'ScrollTrigger.min.js',
  'jquery.mb.YTPlayer.min.js', 'wow.min.js', 'function.js',
];
let initialization;
let lightInitialization;
const lightRoutes = new Set(['/checkout','/cart','/order-received','/admin','/empty-cart']);
function load(file) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `/js/${file}`;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${file}`));
    document.body.appendChild(script);
  });
}
function initialize() {
  if (!initialization) {
    initialization = (async () => {
      for (const file of files) await load(file);
    })();
  }
  return initialization;
}
export default function TemplateScripts() {
  useEffect(() => {
    const path = window.location.pathname.replace(/\/$/,'') || '/';
    const task = lightRoutes.has(path) ? (lightInitialization ||= load('bootstrap.min.js')) : initialize();
    task.catch(error => {
      console.error('[Royal Step]', error);
      document.querySelector('.preloader')?.style.setProperty('display', 'none');
    });
  }, []);
  return null;
}
