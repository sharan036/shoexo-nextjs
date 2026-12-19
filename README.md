# Royal Step — Next.js storefront (built from the Shoexo template)

A fidelity-first port of the 29-page Shoexo HTML storefront from the supplied `shoeshop.zip`. The actual template markup is now JSX rendered by the Next.js App Router; it is not an iframe or a collection of HTML files served from `public`.

## Start locally

Requirements: Node.js 20.9+ (Node 22 LTS recommended), npm, internet access for the first dependency install.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
npm start
```

## Project layout

```text
app/                  App Router, homepage, page routes and custom not-found
components/           Shared header, top bar, footer, preloader, script loader
views/                Editable JSX for all 29 reference pages
public/css/            Original stylesheets (unchanged)
public/images/         Original images and SVGs
public/js/             Original frontend plugins and template behavior
public/videos/         Original locally mirrored MP4
scripts/               Font Awesome asset preparation
tests/                Route manifest and source/asset validation
```

## Pages and links

Every original `.html` URL is retained, including `/index.html`, `/index-2.html`, `/products.html`, `/product-single.html`, `/cart.html`, `/checkout.html`, `/order-received.html`, `/login.html`, `/404.html`, and all account, blog, contact, FAQ, testimonial and policy pages. Extensionless aliases such as `/products` also work. Unknown routes show the custom error page. The root `/` displays the reference homepage. `/404` is handled by Next's not-found fallback rather than as a pre-generated duplicate route.

## Fidelity and implementation choices

- The original conversion retained all page sections, text, responsive classes and media; the updated homepage hero is the intentional exception described below.
- Identical header, footer, top bar and preloader markup is shared across the pages.
- The 17 template scripts remain in their original dependency order. The loader initializes them after React hydration to avoid conflicts with their direct DOM manipulation. Original ordinary anchor links intentionally use full-document navigation so plugins reinitialize on every page.
- The preloader was adapted to handle scripts initializing after the window load event. Relative asset paths were normalized to root-relative paths and the supplied video was moved to `/videos/`.
- Google Fonts remain loaded from their original Google Fonts URL. The archive did not include the font binaries, so offline font rendering may differ. The mirror contains Font Awesome 7.3.0 CSS but not the referenced font files; the installation script obtains those from the official npm package and copies them into `public/webfonts/`. No font binaries are bundled in this archive.
- HTTrack cache, metadata and mirror index were omitted, since they are not storefront code.

## Functionality scope

This is the original **frontend template**, not a complete commerce system. The supplied HTML and JavaScript implement frontend behaviors such as Swiper galleries and sliders, mobile navigation, Bootstrap modals/tabs/accordions, quantity controls, counters, video popups and scroll animations. The original cart, checkout, orders, login, search, filtering, wishlist, and account pages are template screens; the source does not provide a real catalog database, session/authentication implementation, persistent cart or wishlist, payment gateway, email service, or server-side processing. Those backend integrations are not included in this conversion. The original contact form references `form-process.php`, which is missing in the ZIP. Do not enter real payment details or credentials into the demo forms.

## Validation

Run the included dependency-free source checks:

```bash
npm test
```

During conversion, four source checks passed (all 29 routes registered, local links and media resolve, all 17 JavaScript files present, CSS media references resolve). TypeScript's JSX transpiler reported no syntax errors in the 39 JSX/JS source files. A separate temporary JSX rendering harness was used to compare the converted page elements, normalized attributes and text against browser-parsed reference markup for every page; all 29 matched after the intentional asset-path and attribute normalization. This is a structural check, not an actual Next.js runtime or pixel comparison.

The build environment could not resolve the npm registry (EAI_AGAIN), and browser navigation was blocked. A full Next.js install/build, responsive screenshot comparison, hydration verification and end-to-end interaction tests remain unverified. There is no generated package lockfile because the dependency install could not run. Please run the production build locally before deploying.

The source template and its included third-party assets retain their respective authorship and licensing. Ensure you have the rights to use them in your intended project.

## Updated animated homepage hero

The original homepage hero is replaced by `components/AnimatedHero.jsx`, a client component. All other storefront sections and pages remain from the earlier conversion. The initial layout uses the original Shoexo banner shoe on the right, original headline, offer and collection CTA on the left, and original navigation above. The ten slides use the banner shoe plus nine original catalog product photos processed into local transparent WebP cutouts; no external fictional sneaker images are required. Stage labels are shortened product names and the per-shoe color palettes are newly chosen to match the photography.

The selector adapts the supplied motion specification: 380 ms exit and 820 ms entrance without overlapping shoes, 1.1 s gradient transitions, staggered letter masks, sliding selection rail, 1.5 s intro drop, subtle pointer parallax and float, 4.2 s autoplay after intro, arrow keys, arrows, thumbnail selection, and touch swipes. Autoplay stops on interaction and pauses while off-screen. Desktop wheel selection only applies over the right-hand selector and releases scrolling at the ends; mobile scrolling remains normal. Reduced-motion mode skips animated transitions and autoplay. No membership/GOLD, feature badges, free-shipping bar, size-guide, wishlist or add-to-bag controls are added to the hero; the original site's header and shopping pages remain.

Customize `components/hero-data.mjs` (names, images, palettes), `components/hero-motion.mjs` (timings and inputs), and `public/css/animated-hero.css` (layout and styles). The reference prompt's fixed stage and twelve fictional colorways were deliberately adapted to the existing scrollable ten-slide storefront. Some cutout edge imperfections may remain from the original product photography.

Updated validation: `npm test` now includes six source checks, including hero integration and local slide assets. The earlier 29-page structural comparison applies to the original conversion, not the newly redesigned hero. Actual browser validation remains blocked by browser navigation policy; npm install and a full Next.js build still need to be run in a network-enabled environment. No pixel-perfect or runtime parity claim is made.
