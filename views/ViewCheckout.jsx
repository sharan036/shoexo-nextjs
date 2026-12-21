'use client';

import {nextOrderNumber} from '../components/demo-data.mjs';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '../components/CartProvider';
import { money } from '../components/cart-model.mjs';

// Fictional showcase defaults. Never submit these to a live order service.
const checkoutDefaults = {
  fname: 'Aarav', lname: 'Sharma', email: 'aarav.sharma@example.com',
  phone: '0000000000', address: 'Flat 204, Maple Residency, Sample Avenue',
  landmark: 'Near Central Park', pincode: '141001', city: 'Ludhiana', state: 'Punjab'
};

const methods=[
  ['upi','UPI','Google Pay, PhonePe, Paytm','fa-mobile-screen-button'],
  ['card','Credit / debit card','Visa, Mastercard, RuPay','fa-credit-card'],
  ['cod','Cash on delivery','Pay at the time of delivery','fa-money-bill-wave']
];
function Field({label,name,type='text',autoComplete,pattern,optional=false,wide=false,inputMode}){
  return <label className={wide?'rs-field rs-wide':'rs-field'}><span>{label}{optional?' (optional)':''}</span><input name={name} onInput={e=>{e.currentTarget.dataset.edited="true";}} defaultValue="" type={type} autoComplete={autoComplete} pattern={pattern} inputMode={inputMode} required={!optional}/></label>;
}
export default function ViewCheckout(){
  const cart=useCart(), [step,setStep]=useState(1),[method,setMethod]=useState('cod'),[shipping,setShipping]=useState(0),[notice,setNotice]=useState(''),[review,setReview]=useState(false);
  const address=useRef(null), heading=useRef(null), placing=useRef(false);
  const total=cart.subtotal+shipping;
  useEffect(()=>{
    const timers=[];
    const start=window.setTimeout(()=>{
      Object.entries(checkoutDefaults).forEach(([name,value],index)=>{
        timers.push(window.setTimeout(()=>{
          const field=address.current?.querySelector('input[name="'+name+'"]');
          if(!field||field.value||field.dataset.edited==='true')return;
          field.value=value;
          if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)field.animate([{backgroundColor:'#f0e6d8'},{backgroundColor:'transparent'}],{duration:300});
        },index*70));
      });
    },2000);
    return()=>{window.clearTimeout(start);timers.forEach(t=>window.clearTimeout(t));};
  },[]);
  function go(n){setStep(n);setNotice('');setReview(false);requestAnimationFrame(()=>heading.current?.focus());}
  function submit(e){e.preventDefault();if(!cart.count)return;if(step===1){go(2);return;}if(method!=='cod'){setNotice('Online payments are currently unavailable. Please choose another payment method.');return;}if(placing.current)return;placing.current=true;
    try{
      const orders=JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]');
      const order={id:nextOrderNumber(orders),customer:[e.currentTarget.elements.fname.value,e.currentTarget.elements.lname.value].map(v=>v.trim()).join(' '),date:new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short'}),createdAt:new Date().toISOString(),status:'New',payment:'Cash on delivery',lines:cart.lines.map(({id,size,quantity,product})=>({id,size,quantity,product:{name:product.name,price:product.price}})),total,shipping};
      localStorage.setItem('shoexo-showcase-orders',JSON.stringify([...orders,order]));
      cart.clear();window.location.href='/order-received?order='+encodeURIComponent(order.id);
    }catch{placing.current=false;setNotice('Unable to save order. Please try again.');}}
  return <main className="rs-checkout">
    <div className="rs-checkout-shell">
      <a className="rs-back" href="/cart">← Back to shopping bag</a>
      <header className="rs-checkout-title"><div><span>ROYAL STEP</span><h1>Checkout</h1><p>You're one step closer to your next favourite pair.</p></div><span className="rs-checkout-lock"><i className="fa-solid fa-lock" aria-hidden="true"/> Checkout</span></header>
      <nav className="rs-steps" aria-label="Checkout progress"><button type="button" onClick={()=>go(1)} aria-current={step===1?'step':undefined}><b>{step===2?'✓':'1'}</b> Delivery</button><span/><button type="button" disabled={step===1} aria-current={step===2?'step':undefined}><b>2</b> Payment</button></nav>
      {cart.ready&&!cart.count?<section className="rs-panel"><h2>Your bag is empty</h2><a className="rs-primary" href="/products">Explore collection</a></section>:<form className="rs-checkout-grid" onSubmit={submit}>
        <div className="rs-checkout-main">
          <section className="rs-panel" hidden={step!==1} ref={address}>
            <h2 ref={step===1?heading:null} tabIndex={-1}>Contact & delivery</h2><p>Enter your delivery details.</p>
            <div className="rs-fields"><Field label="First name" name="fname" autoComplete="given-name"/><Field label="Last name" name="lname" autoComplete="family-name"/><Field label="Email address" name="email" type="email" autoComplete="email" wide/><Field label="Mobile number" name="phone" type="tel" inputMode="tel" autoComplete="tel" wide/><Field label="House / flat and street" name="address" autoComplete="address-line1" wide/><Field label="Landmark" name="landmark" autoComplete="address-line2" optional wide/><Field label="PIN code" name="pincode" pattern="[1-9][0-9]{5}" inputMode="numeric" autoComplete="postal-code"/><Field label="City" name="city" autoComplete="address-level2"/><Field label="State" name="state" autoComplete="address-level1"/><label className="rs-field"><span>Country</span><input value="India" readOnly autoComplete="country-name"/></label></div>
          </section>
          <section className="rs-panel" hidden={step!==1}><h2>Delivery method</h2><div className="rs-options">{[[0,'Standard delivery','Regular shipping'],[99,'Express delivery','Priority shipping']].map(([price,title,desc])=><label className="rs-option" key={price}><input type="radio" name="shipping" checked={shipping===price} onChange={()=>setShipping(price)}/><span><strong>{title}</strong><small>{desc}</small></span><b>{price?money(price):'Free'}</b></label>)}</div></section>
          {step===2&&<section className="rs-panel"><h2 ref={heading} tabIndex={-1}>Payment method</h2><p>Choose how you would like to pay.</p><div className="rs-options">{methods.map(([id,title,desc,icon])=><label key={id} className="rs-option"><input type="radio" name="payment" checked={method===id} onChange={()=>{setMethod(id);setNotice('');setReview(false);}}/><i className={'fa-solid '+icon} aria-hidden="true"/><span><strong>{title}</strong><small>{desc}</small></span></label>)}</div><div className="rs-payment-note">{method==='cod'?'No payment is collected. Orders are recorded locally.':'Payment will be handled by a payment provider when online payments become available.'}</div>{notice&&<p className="rs-notice" role="status">{notice}</p>}{review&&<div className="rs-payment-note"><strong>Order review</strong><p>{cart.count} items · {money(total)} · Cash on delivery</p></div>}<button type="button" className="rs-edit" onClick={()=>go(1)}>Edit delivery details</button></section>}
        </div>
        <aside className="rs-panel rs-summary"><div className="rs-summary-head"><h2>Order summary</h2><a href="/cart">Edit bag</a></div><div className="rs-order-items">{!cart.ready&&<p role="status">Loading bag…</p>}{cart.lines.map(line=><article key={line.key}><img src={'/images/product-image-'+line.id+'.jpg'} alt="" width="64" height="64"/><div><strong>{line.product.name}</strong><small>{line.size||'Size not selected'} · Qty {line.quantity}</small></div><b>{money(line.product.price*line.quantity)}</b></article>)}</div><dl><div><dt>Subtotal</dt><dd>{money(cart.subtotal)}</dd></div><div><dt>Delivery</dt><dd>{shipping?money(shipping):'Free'}</dd></div><div className="rs-total"><dt>Total</dt><dd>{money(total)}</dd></div></dl><button className="rs-primary" type="submit" disabled={!cart.ready||!cart.count}>{step===1?'Continue to payment':method==='cod'?'Place order':'Continue to payment'} <span aria-hidden="true">→</span></button><p className="rs-summary-foot"> <a href="/privacy-policy">Privacy</a> · <a href="/refund-return">Returns policy</a></p></aside>
      </form>}
    </div>
  </main>;
}
