// Boutique Rail-inspired utility strip; existing promotion and store routes.
export default function Topbar() {
  return (
    <div className="boutique-utility">
      <div className="container boutique-utility-inner">
        <p><img src="/images/icon-special-offer.svg" alt="" /> Exclusive Flat 50% Off Collection</p>
        <nav aria-label="Store information">
          <a href="/faqs">Help &amp; FAQs</a>
          <a href="/delivery-policy">Delivery</a>
          <a href="/refund-return">Returns</a>
        </nav>
      </div>
    </div>
  );
}
