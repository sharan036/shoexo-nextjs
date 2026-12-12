'use client';
import { useEffect,useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { useCart } from '../components/CartProvider';
import { money } from '../components/cart-model.mjs';
import { products } from '../components/product-data.mjs';
import { slides } from '../components/hero-data.mjs';

export default function ViewProductSingle(){
  const cart=useCart(),[id,setId]=useState(null),[quantity,setQuantity]=useState(1),[size,setSize]=useState(''),[image,setImage]=useState(0);
  useEffect(()=>{const param=Number(new URLSearchParams(window.location.search).get('id'))||1;setId(products.some(p=>p.id===param)?param:1);},[]);
  const product=products.find(p=>p.id===id);
  const slide=slides.find(s=>s.id==='product-'+id);
  const images=id===1?['/images/product-image-1.jpg',...Array.from({length:4},(_,i)=>`/images/product-thumbnail-image-${i+1}.jpg`)]:[`/images/product-image-${id}.jpg`,`/images/animated-hero/product-${id}.webp`];
  if(!product)return <main className="container shoexo-detail-loading"><p role="status">Loading product…</p></main>;
  return <main className="shoexo-detail">
    <div className="page-header"><div className="container"><div className="page-header-box"><h1>Product details</h1><nav aria-label="Breadcrumb"><ol className="breadcrumb"><li className="breadcrumb-item"><a href="/">Home</a></li><li className="breadcrumb-item"><a href="/products">Products</a></li><li className="breadcrumb-item active" aria-current="page">{product.name}</li></ol></nav></div></div></div>
    <div className="container shoexo-detail-content">
      <div className="shoexo-detail-grid">
        <section className="shoexo-detail-gallery" aria-label="Product images"><div className="shoexo-detail-main-image" style={{background:slide?.bgB}}><img key={images[image]} src={images[image]} alt={product.name}/><span className="shoexo-feature-discount">-{Math.round((1-product.price/product.original)*100)}%</span></div><div className="shoexo-detail-thumbs">{images.map((src,i)=><button key={src} type="button" aria-label={'View image '+(i+1)} aria-pressed={image===i} onClick={()=>setImage(i)}><img src={src} alt=""/></button>)}</div></section>
        <section className="shoexo-detail-info"><span className="section-sub-title">Premium Footwear</span><h2>{product.name}</h2><span className="shoexo-feature-rating" aria-label="5 out of 5 stars">★★★★★</span><p>{slide?.description}</p><div className="shoexo-feature-price"><strong>{money(product.price)}</strong><del>{money(product.original)}</del></div>
        {id===1&&<fieldset><legend>Size (UK)</legend><div className="shoexo-detail-sizes">{['UK 6','UK 7','UK 8','UK 9'].map(value=><button key={value} type="button" aria-pressed={size===value} onClick={()=>setSize(value)}>{value}</button>)}</div><p className="shoexo-detail-note">Template size options; availability is not confirmed.</p></fieldset>}
        <div className="shoexo-detail-actions"><div className="shoexo-bag-qty"><button type="button" aria-label="Decrease quantity" disabled={quantity<=1} onClick={()=>setQuantity(n=>Math.max(1,n-1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" disabled={quantity>=99} onClick={()=>setQuantity(n=>Math.min(99,n+1))}>+</button></div><button type="button" className="shoexo-bag-primary" onClick={event=>cart.add(id,quantity,size,event.currentTarget)}>Add To Cart →</button></div><a className="shoexo-bag-secondary" href="/cart">View shopping bag ({cart.count})</a><p className="shoexo-detail-note">Product availability and delivery are confirmed when the store backend is connected.</p></section>
      </div>
      <section className="shoexo-bag-recommendations"><div className="shoexo-feature-heading"><div className="section-title"><span className="section-sub-title">Featured Products</span><h2>Shop Our Featured Shoes Today</h2></div><a href="/products">View all products →</a></div><ProductGrid ids={[1,2,3,4]} columns={4} /></section>
    </div>
  </main>;
}
