'use client';
import ProductGrid from '../components/ProductGrid';
import { useCart,CartLine } from '../components/CartProvider';
import { money } from '../components/cart-model.mjs';

export default function ViewCart(){
  const cart=useCart();
  return <main className="shoexo-bag-page">
    <div className="page-header"><div className="container"><div className="page-header-box"><h1>Cart</h1><nav aria-label="Breadcrumb"><ol className="breadcrumb"><li className="breadcrumb-item"><a href="/">Home</a></li><li className="breadcrumb-item active" aria-current="page">Cart</li></ol></nav></div></div></div>
    <div className="container shoexo-bag-page-content">
      {!cart.ready?<p role="status">Loading shopping bag…</p>:cart.count===0?<div className="shoexo-bag-empty shoexo-bag-empty-page"><img src="/images/empty-cart-image.png" alt=""/><h2>Your Cart Is Empty</h2><p>Find your next favourite pair.</p><a className="shoexo-bag-primary" href="/products">Continue Shopping</a></div>:<div className="shoexo-bag-page-grid">
        <section aria-labelledby="cart-items-title"><div className="shoexo-bag-page-heading"><h2 id="cart-items-title">Your shopping bag ({cart.count})</h2><button type="button" className="shoexo-bag-remove" onClick={cart.clear}>Clear Cart</button></div><div className="shoexo-bag-lines">{cart.lines.map(line=><CartLine key={line.key} line={line}/>)}</div><a className="shoexo-bag-secondary" href="/products">← Continue Shopping</a></section>
        <aside className="shoexo-bag-summary"><h2>Order summary</h2><div className="shoexo-bag-total"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div><p>Shipping and taxes are not included.</p><a className="shoexo-bag-primary" href="/checkout">Proceed To Checkout →</a></aside>
      </div>}
      <section className="shoexo-bag-recommendations"><div className="shoexo-feature-heading"><div className="section-title"><span className="section-sub-title">You May be interested</span><h2>Find your next favourite</h2></div><a href="/products">View all products →</a></div><ProductGrid ids={[1,2,3]} columns={3} /></section>
    </div>
  </main>;
}
