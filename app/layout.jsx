import CartProvider from '../components/CartProvider';
import Preloader from '../components/Preloader';
import Topbar from '../components/Topbar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TemplateScripts from '../components/TemplateScripts';

export const metadata = {
  title: 'Royal Step - Shoes Store & Footwear Shop',
  description: 'Explore Royal Step footwear, from everyday sneakers to elegant heels and comfortable sandals.',
  openGraph: { title: 'Royal Step | Footwear for every step', description: 'Discover the Royal Step footwear collection.', type: 'website' },
  icons: { icon: '/images/favicon.png' },
};
export const viewport = { width: 'device-width', initialScale: 1 };
const stylesheets = ['bootstrap.min.css', 'slicknav.min.css', 'swiper-bundle.min.css', 'all.min.css', 'animate.css', 'magnific-popup.css', 'mousecursor.css', 'custom.css', 'animated-hero.css', 'animated-categories.css', 'boutique-navbar.css', 'animated-featured.css', 'vize-footer.css', 'shop-page.css', 'storefront.css', 'home-story.css', 'demo-store.css'];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com/" />
        <link rel="preconnect" href="https://fonts.gstatic.com/" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Stack+Sans+Headline:wght@200..700&family=Stack+Sans+Text:wght@200..700&display=swap" />
        {stylesheets.map(file => <link key={file} rel="stylesheet" href={`/css/${file}`} />)}
      </head>
      <body>
        <Preloader />
        <Topbar />
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
        <TemplateScripts />
        <noscript><style>{'.preloader{display:none!important}.wow{visibility:visible!important}'}</style></noscript>
      </body>
    </html>
  );
}
