'use client';
import {useEffect,useState} from 'react';
import {numberedOrders} from '../components/demo-data.mjs';
import {money} from '../components/cart-model.mjs';
const stages=['New','Processing','Shipped','Delivered'];
export default function ViewOrderReceived(){
 const [order,setOrder]=useState(null),[ready,setReady]=useState(false);
 useEffect(()=>{function sync(){try{const id=new URLSearchParams(window.location.search).get('order');setOrder(numberedOrders(JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]')).find(o=>o.id===id||o.orderNumber===id)||null);}catch{setOrder(null);}setReady(true);}sync();window.addEventListener('storage',sync);window.addEventListener('focus',sync);return()=>{window.removeEventListener('storage',sync);window.removeEventListener('focus',sync);};},[]);
 // Keep the receipt interactive even when the owner dashboard has not been opened.
 useEffect(()=>{
   if(!order?.id||!['New','Processing'].includes(order.status))return;
   const id=order.id;
   const expected=order.status;
   const target=expected==='New'?'Processing':'Shipped';
   const timer=window.setTimeout(()=>{
     try{
       const saved=JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]');
       const next=saved.map(o=>o.id===id&&o.status===expected?{...o,status:target}:o);
       localStorage.setItem('shoexo-showcase-orders',JSON.stringify(next));
       setOrder(numberedOrders(next).find(o=>o.id===id)||null);
     }catch{}
   },2500);
   return()=>window.clearTimeout(timer);
 },[order?.id,order?.status]);
 const current=order?stages.indexOf(order.status):0;
 return <main className="rs-checkout rs-receipt"><div className="rs-checkout-shell">
 {!ready?<section className="rs-panel rs-receipt-hero" aria-busy="true"><h1>Order details</h1><p>Retrieving your order…</p></section>:!order?<section className="rs-panel"><h1>Order status</h1><p>No saved order found.</p><a href="/cart">Return to shopping bag</a></section>:<>
 <header className="rs-panel rs-receipt-hero"><span className="rs-receipt-check" aria-hidden="true">✓</span><span className="rs-receipt-eyebrow">ROYAL STEP · ORDER DETAILS</span><h1>Thank you, {order.customer.split(' ')[0]}!</h1><p>Your order has been recorded.</p><div className="rs-receipt-meta"><span>#{order.orderNumber||order.id}</span><span>{order.date}</span><span>{order.status}</span></div></header>
 <div className="rs-receipt-grid"><section className="rs-panel"><h2>Order progress</h2><p>Follow your order status here.</p><ol className="rs-receipt-steps" aria-live="polite">{stages.map((s,i)=><li key={s} data-complete={i<=current} aria-current={s===order.status?'step':undefined}><span className="rs-receipt-dot">{i<=current?'✓':i+1}</span><div><strong>{['Order received','Processing','Shipped','Delivered'][i]}</strong><small>{i===current?'Current status':i<current?'Completed':'Pending'}</small></div></li>)}</ol><a className="rs-receipt-secondary" href="/admin">Owner Dashboard <span>→</span></a></section>
 <section className="rs-panel rs-summary"><h2>Order summary</h2><div className="rs-order-items">{order.lines.map((l,i)=><article key={i}><img src={'/images/product-image-'+l.id+'.jpg'} alt="" width="64" height="64"/><div><strong>{l.product.name}</strong><small>{l.size?l.size+' · ':''}Qty {l.quantity}</small></div><b>{money(l.product.price*l.quantity)}</b></article>)}</div><dl><div><dt>Subtotal</dt><dd>{money(order.total-(order.shipping||0))}</dd></div><div><dt>Delivery</dt><dd>{order.shipping?money(order.shipping):'Free'}</dd></div><div><dt>Payment method</dt><dd>{order.payment}</dd></div><div className="rs-total"><dt>Total</dt><dd>{money(order.total)}</dd></div></dl><a className="rs-primary" href="/products">Continue shopping <span>→</span></a></section></div>
 <p className="rs-receipt-note">Order stored on this device. No payment collected or actual shipment initiated.</p></>}
 </div></main>;
}
