// Boutique Rail-inspired utility strip; existing promotion and store routes.
export default function Topbar() {
  return (
    <div className="boutique-utility">
      <div className="container boutique-utility-inner">
        <p><img src="/images/icon-special-offer.svg" alt="" /> Exclusive Flat 50% Off Collection</p>
        <nav aria-label="Store information">
          <a href="/about.html">About Us</a>
          <a href="/faqs.html">Help &amp; FAQs</a>
          <a href="/blog.html">Journal</a>
          <a href="/login.html">Sign In</a>
        </nav>
      </div>
    </div>
  );
}
