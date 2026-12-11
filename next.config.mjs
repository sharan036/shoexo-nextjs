/** @type {import('next').NextConfig} */
const legacyPages = ["404","about","account-address","account-addresses","account-dashboard","account-details","account-download","account-order","account-orders-details","account-wishlist","blog-single","blog","cart","checkout","contact","delivery-policy","empty-cart","faqs","forgot-password","index-2","login","order-received","privacy-policy","product-single","products","refund-return","term-condition","testimonials"];
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      ...legacyPages.map(slug => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ];
  },
};
export default nextConfig;
