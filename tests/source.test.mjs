import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const manifest = JSON.parse(read('tests/route-manifest.json'));
const sources = [...readdirSync(new URL('views/', root)).filter(f => f.endsWith('.jsx')).map(f => `views/${f}`), ...readdirSync(new URL('components/', root)).filter(f => f.endsWith('.jsx')).map(f => `components/${f}`)];
test('all 29 reference pages have JSX views and registered routes', () => {
  assert.equal(Object.keys(manifest).length, 29);
  for (const [slug, page] of Object.entries(manifest)) {
    assert.ok(existsSync(new URL(`views/${page.component}.jsx`, root)), slug);
    assert.ok(read('views/index.js').includes(`"${slug}": ${page.component}`), slug);
  }
});
test('all local links and media in views resolve to routes or copied assets', () => {
  for (const file of sources) {
    const text = read(file);
    for (const [, path] of text.matchAll(/(?:href|src)=\{"(\/[^"#?]+)"\}/g)) {
      if (path === '/' || Object.hasOwn(manifest, path.slice(1))) continue;
      assert.ok(!path.endsWith('.html'), `${file}: legacy page link ${path}`);
      assert.ok(existsSync(new URL(`public${path}`,root)), `${file}: ${path}`);
    }
  }
});
test('all 17 original runtime scripts are available', () => {
  const loader = read('components/TemplateScripts.jsx');
  const names = [...loader.matchAll(/'([^']+\.js)'/g)].map(m=>m[1]);
  assert.equal(names.length,17);
  for (const name of names) assert.ok(existsSync(new URL(`public/js/${name}`,root)),name);
});
test('all CSS media references resolve (webfonts installed by postinstall)', () => {
  for (const file of readdirSync(new URL('public/css/',root))) {
    for (const [, raw] of read(`public/css/${file}`).matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g)) {
      if (raw.startsWith('../webfonts/') || /^(data:|https?:|#)/.test(raw)) continue;
      assert.ok(existsSync(new URL(`public/css/${raw}`,root)), `${file}: ${raw}`);
    }
  }
});

test('animated hero uses ten local storefront images and clamps navigation', async () => {
  const { slides, clampIndex } = await import('../components/hero-data.mjs');
  assert.equal(slides.length, 10);
  assert.equal(slides[0].label, 'Premium Footwear');
  assert.equal(new Set(slides.map(s=>s.label)).size, slides.length);
  assert.equal(new Set(slides.map(s=>s.subtitle)).size, slides.length);
  assert.equal(new Set(slides.map(s=>s.description)).size, slides.length);
  for (const slide of slides) { assert.ok(slide.subtitle); assert.ok(slide.description); }
  assert.equal(new Set(slides.map(s=>s.id)).size, slides.length);
  assert.equal(clampIndex(-1),0);
  assert.equal(clampIndex(100),9);
  assert.equal(clampIndex(4),4);
  for (const slide of slides) {
    assert.ok(existsSync(new URL(`public${slide.image}`, root)),slide.image);
    for (const key of ['bgA','bgB','bgDeep','glow','ink']) assert.match(slide[key],/^#[0-9a-f]{6}$/i);
  }
  assert.equal(typeof (await import('../components/hero-motion.mjs')).mountHero,'function');
});
test('home uses the new hero without replacing other storefront sections', () => {
  const home=read('views/ViewIndex.jsx');
  assert.match(home,/<AnimatedHero\s*\/>/);
  assert.match(home,/our-category/);
  const hero=read('components/AnimatedHero.jsx');
  assert.match(hero,/Explore Collection/);
  assert.match(hero,/useState\(0\)/);
  assert.match(hero,/mountHero\(root\.current, setSelected\)/);
  assert.match(hero,/current\.description/);
  assert.match(hero,/current\.subtitle/);
  assert.doesNotMatch(hero,/shoe-hero-word-wrap/);
  const motion = read('components/hero-motion.mjs');
  assert.match(motion,/newS\.hidden=false;onSlideChange\(i\)/);
  assert.doesNotMatch(motion,/wordWrap|wordSwap|data-word/);
  assert.doesNotMatch(hero,/Member points|GOLD|Add to bag|free shipping|Size guide/);
  assert.match(read('app/layout.jsx'),/animated-hero\.css/);
});

test('hero CTA and shared navigation use scoped theme and scroll styles', () => {
  const css=read('public/css/animated-hero.css');
  assert.match(css,/\.shoe-hero \.shoe-hero-cta \.btn-default/);
  assert.match(read('public/css/boutique-navbar.css'),/header\.main-header\.boutique-header\s*\{position:sticky/);
  assert.match(read('components/Header.jsx'),/classList\.toggle\('is-scrolled'/);
});


test('homepage category cards keep all six original assets and shop links', () => {
  const home=read('views/ViewIndex.jsx');
  const categories=read('components/AnimatedCategories.jsx');
  assert.match(home,/<AnimatedCategories\s*\/>/);
  assert.match(categories,/shoexo-audience/);
  for (const name of ['Sneaker Shoes','Running Shoes','Casual Shoes','Sports Shoes','Formal Shoes','Canvas Shoes']) assert.ok(categories.includes(name),name);
  for(let i=1;i<=6;i++) assert.ok(existsSync(new URL(`public/images/category-item-image-${i}.jpg`,root)));
  assert.match(categories,/href="\/products"/);
  assert.match(categories,/IntersectionObserver/);
  assert.match(read('app/layout.jsx'),/animated-categories\.css/);
  assert.match(read('public/css/animated-categories.css'),/prefers-reduced-motion/);
});

test('boutique navigation keeps storefront routes, accessible controls and responsive breakpoints', () => {
  const header=read('components/Header.jsx');
  const css=read('public/css/boutique-navbar.css');
  for(const href of ["'/'", "'/products'", "'/about'", "'/blog'", "'/contact'", "'/admin'", '"/cart"']) assert.ok(header.includes(href),href);
  for(const legacy of ['/login','/account-wishlist','/account-dashboard','/forgot-password','/account-order','/account-download','/order-received','/404']) assert.ok(!header.includes(legacy),legacy);
  assert.match(header,/aria-expanded/);
  assert.match(header,/aria-controls="shoexo-navigation"/);
  assert.match(header,/data-bs-target="#exampleModal"/);
  assert.match(header,/Escape/);
  assert.match(css,/max-width:1179px/);
  assert.match(css,/max-width:767px/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(read('app/layout.jsx'),/boutique-navbar\.css/);
});


test('initial navbar is transparent with a scrollable page and hero spacing', () => {
  const css=read('public/css/boutique-navbar.css');
  assert.match(css,/\.boutique-nav-surface\s*\{position:relative;background:transparent/);
  assert.match(css,/\.boutique-header\.is-scrolled \.boutique-nav-surface\s*\{background-color:rgba/);
  assert.match(css,/html, body\s*\{\s*scrollbar-width: none/);
  assert.match(css,/html::-webkit-scrollbar, body::-webkit-scrollbar\s*\{\s*display: none/);
  assert.match(css,/padding-top: calc\(43px \+ var\(--boutique-hero-nav-height\)\)/);
});

test('audience and promotional collections preserve all original assets, copy and codes', () => {
  const home=read('views/ViewIndex.jsx');
  const component=read('components/AnimatedCategories.jsx');
  assert.match(home,/<AnimatedCategories\s*\/>/);
  assert.match(home,/<AnimatedFeatured\s*\/>/);
  for (const name of ['For Men','For Women','For Kids','Premium Collection','Best Seller','Limited Offer','SANDAL20','STYLE25','BOOT30','On Orders $149 & Above','Buy Any Two & Save 25%','Flat 30% Off Winter Collection']) assert.ok(component.includes(name),name);
  for (let i=1;i<=3;i++) {
    assert.ok(existsSync(new URL(`public/images/featured-category-item-image-${i}.jpg`,root)));
    assert.ok(existsSync(new URL(`public/images/promo-code-item-image-${i}.jpg`,root)));
  }
  assert.match(component,/shoexo-promotions/);
  assert.match(component,/data-category-reveal=\{index\}/);
  assert.match(read('public/css/animated-categories.css'),/\.shoexo-collection-grid/);
});


test('all storefront pages use clean URLs and legacy addresses redirect', async () => {
  const { default: config } = await import('../next.config.mjs');
  const redirects=await config.redirects();
  for (const slug of Object.keys(manifest)) {
    assert.ok(redirects.some(rule=>rule.source===`/${slug}.html` && rule.destination===(slug==='index'?'/':`/${slug}`) && rule.permanent), slug);
  }
  for (const file of sources) {
    assert.doesNotMatch(read(file), /["']\/?[a-z0-9-]+\.html(?:[?#][^"']*)?["']/i, file);
  }
});

test('featured sections retain original products, prices, collections and offer', () => {
  const home=read('views/ViewIndex.jsx');
  const feature=read('components/AnimatedFeatured.jsx');
  const css=read('public/css/animated-featured.css');
  assert.match(home,/<AnimatedFeatured\s*\/>/);
  assert.match(home,/intro-video dark-section/);
  for (const name of ['Floral Print Casual Sneakers','Beige Comfort Slide Sandals','Performance Running Shoes','Kids Floral Garden Clogs','Sports Shoes','Formal Shoes','Casual Shoes','Discover special prices on selected styles']) assert.ok((feature + read('components/product-data.mjs')).includes(name),name);
  for(const pair of [[850,920],[370,540],[1250,1500],[630,850]]) assert.ok(read('components/product-data.mjs').includes(`price: ${pair[0]}, original: ${pair[1]}`));
  for(let i=1;i<=4;i++) assert.ok(existsSync(new URL(`public/images/product-image-${i}.jpg`,root)));
  for(let i=1;i<=3;i++) {
    assert.ok(existsSync(new URL(`public/images/featured-collection-image-${i}.jpg`,root)));
    assert.ok(existsSync(new URL(`public/images/feature-collection-body-image-${i}.png`,root)));
  }
  assert.match(read('components/ProductGrid.jsx'),/showModal\(\)/);
  assert.match(feature,/IntersectionObserver/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(read('app/layout.jsx'),/animated-featured\.css/);
});

test('all storefront product grids use the same Featured Products component', async () => {
  const { products }=await import('../components/product-data.mjs');
  assert.equal(products.length,9);
  assert.equal(new Set(products.map(p=>p.id)).size,9);
  for(const p of products) {
    assert.ok(p.price>0 && p.original>=p.price);
    assert.ok(existsSync(new URL(`public/images/product-image-${p.id}.jpg`,root)));
  }
  const expected={'views/ViewIndex.jsx':[[5,6,7,8]],'views/ViewIndex2.jsx':[[1,2,3,4],[5,6,7,8]],'views/ViewCart.jsx':[[1,2,3]],'views/ViewProductSingle.jsx':[[1,2,3,4]],'components/AnimatedFeatured.jsx':[[1,2,3,4]]};
  for(const [path,groups] of Object.entries(expected)) {
    const actual=[...read(path).matchAll(/<ProductGrid ids=\{\[([\d,]+)\]\}/g)].map(m=>m[1].split(',').map(Number));
    assert.deepEqual(actual,groups,path);
  }
  assert.match(read('views/ViewProducts.jsx'), /<ProductGrid ids=\{results\.map\(p => p\.id\)\}/);
  for(const file of sources) assert.doesNotMatch(read(file),/className=\{"product-item wow fadeInUp"\}/,file);
  const grid=read('components/ProductGrid.jsx');
  assert.match(grid,/useId\(\)/);
  assert.match(grid,/showModal\(\)/);
  assert.match(grid,/shoexo-feature-discount/);
  assert.match(grid,/IntersectionObserver/);
  assert.match(read('components/AnimatedFeatured.jsx'),/featured-collection-item-body/);
});


test('shared Vize footer retains store links, addresses, newsletter and payment images', () => {
  const footer=read('components/Footer.jsx');
  const css=read('public/css/vize-footer.css');
  for (const href of ['/', '/about','/products','/blog','/contact','/account-dashboard','/privacy-policy','/refund-return','/faqs','/order-received','/term-condition']) assert.ok(footer.includes(href),href);
  for (const address of ['Ahmedabad, Gujarat 380009','Mumbai, Maharashtra 400001']) assert.ok(footer.includes(address));
  for(let i=1;i<=6;i++) assert.ok(existsSync(new URL(`public/images/icon-payment-option-${i}.svg`,root)));
  assert.match(footer,/id="newslettersForm"/);
  assert.match(footer,/type="email"/);
  assert.match(footer,/role="status"/);
  assert.match(footer,/shoexo-footer-glass/);
  assert.match(footer,/duration: wordmark \? 1800/);
  assert.match(footer,/IntersectionObserver/);
  assert.match(css,/max-width:1199px/);
  assert.match(css,/max-width:575px/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(read('app/layout.jsx'),/vize-footer\.css/);
});

test('shop catalog filters and sorts the actual nine products', async () => {
  const {selectProducts,maxCatalogPrice,shopCategories}=await import('../components/shop-catalog.mjs');
  assert.equal(selectProducts().length,9);
  assert.deepEqual(selectProducts({categories:['Running Shoes']}).map(p=>p.id),[3]);
  assert.deepEqual(selectProducts({categories:['Sneakers','Casual Shoes']}).map(p=>p.id),[1,6,8,9]);
  assert.deepEqual(selectProducts({query:'  beige  '}).map(p=>p.id),[2]);
  assert.deepEqual(selectProducts({maxPrice:700,sort:'price-asc'}).map(p=>p.id),[2,4]);
  assert.deepEqual(selectProducts({sort:'price-desc'}).map(p=>p.id),[5,6,7,9,8,3,1,4,2]);
  assert.equal(selectProducts({query:'unavailable'}).length,0);
  assert.equal(maxCatalogPrice,2499);
  assert.ok(shopCategories.every(c=>existsSync(new URL(`public/images/animated-hero/product-${c.image}.webp`,root))));
  const view=read('views/ViewProducts.jsx');
  assert.match(view,/shoexo-shop-hero/);
  assert.match(view,/selectProducts/);
  assert.match(view,/aria-expanded=\{filtersOpen\}/);
  assert.match(read('app/layout.jsx'),/shop-page\.css/);
});

test('persistent bag merges matching lines, separates sizes and computes live totals', async () => {
  const {changeCart,summarizeCart,normalizeCart,lineKey}=await import('../components/cart-model.mjs');
  let items=changeCart([],{type:'add',id:1,quantity:2});
  items=changeCart(items,{type:'add',id:2,quantity:1});
  items=changeCart(items,{type:'add',id:1,quantity:1});
  assert.equal(summarizeCart(items).count,4);
  assert.equal(summarizeCart(items).subtotal,2920);
  items=changeCart(items,{type:'quantity',key:lineKey(1),quantity:2});
  assert.equal(summarizeCart(items).subtotal,2070);
  items=changeCart(items,{type:'add',id:1,size:'UK 7',quantity:1});
  assert.equal(items.length,3);
  items=changeCart(items,{type:'remove',key:lineKey(2)});
  assert.equal(summarizeCart(items).subtotal,2550);
  assert.deepEqual(normalizeCart([{id:999,quantity:1},{id:1,quantity:-1}]),[]);
  assert.equal(summarizeCart(changeCart(items,{type:'clear'})).count,0);
});
test('all cart entry points use a shared provider and compact storefront banners', () => {
  const provider=read('components/CartProvider.jsx');
  const header=read('components/Header.jsx');
  const grid=read('components/ProductGrid.jsx');
  const cart=read('views/ViewCart.jsx');
  const checkout=read('views/ViewCheckout.jsx');
  const detail=read('views/ViewProductSingle.jsx');
  assert.match(read('app/layout.jsx'),/<CartProvider>/);
  assert.match(read('app/layout.jsx'),/storefront\.css/);
  assert.match(provider,/localStorage\.setItem/);
  assert.match(provider,/shoexo-bag-drawer-list/);
  assert.doesNotMatch(provider,/shoexo-bag-carousel-top/);
  assert.match(read('public/css/storefront.css'),/grid-template-columns:72px minmax\(0,1fr\)/);
  assert.match(provider,/showModal\(\)/);
  assert.match(header,/cart\.count/);
  assert.match(grid,/cart\.add\(product\.id/);
  assert.match(detail,/cart\.add\(id,quantity,size/);
  assert.match(cart,/cart\.lines\.map/);
  assert.match(checkout,/cart\.subtotal/);
  assert.match(read('public/css/storefront.css'),/body \.page-header/);
});


test('main homepage lower sections retain original content and shared product grid',()=>{
  const home=read('views/ViewIndex.jsx');
  const story=read('components/HomeLowerSections.jsx');
  const css=read('public/css/home-story.css');
  assert.match(home,/<HomeLowerSections>/);
  assert.match(home,/<ProductGrid ids=\{\[5,6,7,8\]\} columns=\{4\}/);
  for(const value of ['Why Choose Us','Premium Quality','Fast Delivery','Easy Returns','Secure Payments','RUN YOUR OWN BETTER','STYLE THAT MOVES YOU','CHIC LOOKS ALL DAY LONG','Best Rated Product','Limited Time Offer','Customer Review','Emily Carter','Aarav Sharma','Neha Verma','Arjun Malhotra','Arjun Mehta','Latest Blog','Walking Shoes That Deliver Ultimate Everyday Comfort','Office Footwear Styles For Professional Everyday Wear','Step Into Style With Trending Footwear Collections'])assert.ok(story.includes(value),value);
  for(let i=1;i<=4;i++)assert.ok(existsSync(new URL(`public/images/icon-why-choose-us-item-${i}.svg`,root)));
  for(let i=1;i<=3;i++){assert.ok(existsSync(new URL(`public/images/why-choose-highlighted-item-image-${i}.jpg`,root)));assert.ok(existsSync(new URL(`public/images/post-${i}.jpg`,root)));}
  for(let i=1;i<=5;i++){assert.ok(existsSync(new URL(`public/images/author-${i}.jpg`,root)));assert.ok(existsSync(new URL(`public/images/company-logo-image-${i}.svg`,root)));}
  assert.ok(existsSync(new URL('public/images/limited-offer-image.jpg',root)));
  assert.match(story,/new Date\(2027, 6, 30, 23, 59, 59\)/);
  assert.match(story,/clearInterval\(timer\)/);
  assert.match(story,/scrollBy/);
  assert.match(story,/IntersectionObserver/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(read('app/layout.jsx'),/home-story\.css/);
});


test('fictional video fixtures power stock filters and coherent dashboard totals',async()=>{
  const {demoCatalog,demoOrders,demoMetrics,demoStock}=await import('../components/demo-data.mjs');
  const {selectProducts}=await import('../components/shop-catalog.mjs');
  assert.equal(demoCatalog.length,9);
  assert.equal(demoStock(3,'UK 8'),24);
  assert.equal(demoStock(5,'UK 6'),0);
  assert.ok(selectProducts({sizes:['UK 8']}).every(p=>p.stock['UK 8']>0));
  assert.ok(selectProducts({brands:['FlexWalk']}).every(p=>p.brand==='FlexWalk'));
  const metrics=demoMetrics();
  assert.equal(metrics.revenue,metrics.daily.reduce((a,d)=>a+d.total,0));
  assert.equal(metrics.units,metrics.popular.reduce((a,p)=>a+p.sold,0));
  assert.equal(metrics.low.length,2);
  assert.equal(demoOrders.length,14);
  assert.match(read('app/admin/page.jsx'),/DemoDashboard/);
  assert.match(read('components/DemoEnquiry.jsx'),/No WhatsApp message is sent/);
  assert.match(read('views/ViewCheckout.jsx'),/Continue to payment/);
  assert.match(read('views/ViewCheckout.jsx'),/Online payments are currently unavailable/);
  assert.match(read('app/layout.jsx'),/demo-store\.css/);
});


test('demo navigation and filters remain clean and scrollable', () => {
  const header=read('components/Header.jsx');
  const top=read('components/Topbar.jsx');
  const css=read('public/css/shop-page.css');
  assert.match(header,/Owner Dashboard/);
  assert.match(header,/action="\/products#shop-catalog" method="get"/);
  assert.match(read('views/ViewProducts.jsx'),/URLSearchParams\(window.location.search\).get\('q'\)/);
  assert.doesNotMatch(top,/href="\/(about|blog|login)"/);
  assert.match(css,/\.shoexo-shop-filter \{ scrollbar-width:none/);
  assert.match(css,/\.shoexo-shop-filter::-webkit-scrollbar \{ display:none/);
  assert.match(css,/overflow-y:auto/);
});
