'use client';
import { createContext,useContext,useEffect,useRef,useState } from 'react';
import { CART_KEY,changeCart,normalizeCart,summarizeCart,money } from './cart-model.mjs';
import { products } from './product-data.mjs';

const CartContext=createContext(null);
export function useCart(){return useContext(CartContext);}
function flyToBag(id,source){
  if(!source || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  const target=document.querySelector('[data-cart-anchor]');
  if(!target)return;
  const from=(source.closest('.shoexo-feature-product')?.querySelector('.shoexo-feature-media img')||source).getBoundingClientRect(),to=target.getBoundingClientRect();
  const clone=document.createElement('img');
  clone.src=`/images/animated-hero/product-${id}.webp`;
  clone.alt='';clone.className='shoexo-cart-flight';clone.style.left=from.left+from.width/2-40+'px';clone.style.top=from.top+from.height/2-40+'px';
  document.body.appendChild(clone);
  const dx=to.left+to.width/2-(from.left+from.width/2),dy=to.top+to.height/2-(from.top+from.height/2);
  const anim=clone.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.5}px,${dy*.5-50}px) scale(.75)`,opacity:1,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(.15)`,opacity:0}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
  anim.finished.catch(()=>{}).finally(()=>clone.remove());
}
export default function CartProvider({children}){
  const [items,setItems]=useState([]),[ready,setReady]=useState(false),[open,setOpen]=useState(false),[revision,setRevision]=useState(0),[message,setMessage]=useState('');
  const current=useRef([]), initialized=useRef(false),timer=useRef(null);
  function load(){try{return normalizeCart(JSON.parse(localStorage.getItem(CART_KEY)||'[]'));}catch{return [];}}
  useEffect(()=>{
    if(!initialized.current){current.current=load();initialized.current=true;setItems(current.current);}
    setReady(true);
    const sync=e=>{if(e.key===CART_KEY||e.key===null){current.current=load();setItems(current.current);}};
    window.addEventListener('storage',sync);
    return()=>{window.removeEventListener('storage',sync);clearTimeout(timer.current);};
  },[]);
  function dispatch(action,notice){
    if(!initialized.current){current.current=load();initialized.current=true;setReady(true);}
    const next=changeCart(current.current,action);
    current.current=next;setItems(next);
    try{localStorage.setItem(CART_KEY,JSON.stringify(next));}catch{}
    setRevision(n=>n+1);
    if(notice){setMessage(notice);clearTimeout(timer.current);timer.current=setTimeout(()=>setMessage(''),3200);}
  }
  function add(id,quantity=1,size='',source){
    const product=products.find(p=>p.id===id);if(!product)return;
    dispatch({type:'add',id,quantity,size},product.name+' added to bag');
    flyToBag(id,source);
  }
  const summary=summarizeCart(items);
  const api={...summary,ready,open,setOpen,revision,add,
    remove:key=>dispatch({type:'remove',key},'Item removed from bag'),
    setQuantity:(key,quantity)=>dispatch({type:'quantity',key,quantity},'Bag updated'),
    clear:()=>dispatch({type:'clear'},'Bag cleared')};
  return <CartContext.Provider value={api}>{children}<CartDrawer/><div className="shoexo-cart-toast" role="status" aria-live="polite" data-visible={!!message}>{message&&<><span>{message}</span><button type="button" onClick={()=>{setOpen(true);setMessage('');}}>View bag · {summary.count}</button></>}</div></CartContext.Provider>;
}
export function CartLine({line,compact=false}){
  const cart=useCart(),ref=useRef(null),busy=useRef(false);
  async function remove(){
    if(busy.current)return;busy.current=true;
    if(ref.current?.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      try{await ref.current.animate([{opacity:1,transform:'translateX(0) scale(1)'},{opacity:0,transform:'translateX(24px) scale(.96)'}],{duration:220,fill:'forwards'}).finished;}catch{}
    }
    cart.remove(line.key);
  }
  return <article ref={ref} className={'shoexo-bag-line'+(compact?' is-compact':'')}>
    <a className="shoexo-bag-image" href={`/product-single?id=${line.id}`}><img src={`/images/product-image-${line.id}.jpg`} alt={line.product.name}/></a>
    <div className="shoexo-bag-copy"><h3><a href={`/product-single?id=${line.id}`}>{line.product.name}</a></h3><p>{line.size||'Size not selected'}</p><strong>{money(line.product.price*line.quantity)}</strong>
      <div className="shoexo-bag-controls"><div className="shoexo-bag-qty" aria-label="Quantity"><button type="button" aria-label="Decrease quantity" onClick={()=>line.quantity===1?remove():cart.setQuantity(line.key,line.quantity-1)}>−</button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" disabled={line.quantity>=99} onClick={()=>cart.setQuantity(line.key,line.quantity+1)}>+</button></div><button className="shoexo-bag-remove" type="button" onClick={remove}>Remove</button></div>
    </div>
  </article>;
}
function CartDrawer(){
  const cart=useCart(),dialog=useRef(null),rail=useRef(null),[active,setActive]=useState(0);
  const count=cart.lines.length, index=Math.min(active,Math.max(0,count-1));
  useEffect(()=>{const el=dialog.current;if(!el)return;if(cart.open&&!el.open)el.showModal();if(!cart.open&&el.open)el.close();},[cart.open]);
  useEffect(()=>{if(cart.open&&rail.current)rail.current.scrollLeft=0;setActive(0);},[cart.open]);
  function move(n){const i=Math.max(0,Math.min(count-1,index+n));const el=rail.current?.children[i];if(el){rail.current.scrollTo({left:el.getBoundingClientRect().left-rail.current.getBoundingClientRect().left+rail.current.scrollLeft,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});setActive(i);}}
  return <dialog ref={dialog} className="shoexo-bag-drawer" aria-labelledby="bag-drawer-title" data-lenis-prevent onClose={()=>cart.setOpen(false)} onClick={e=>{if(e.target===dialog.current)cart.setOpen(false);}}>
    <div className="shoexo-bag-drawer-inner">
      <div className="shoexo-bag-head"><div><span>YOUR COLLECTION</span><h2 id="bag-drawer-title">Shopping bag <small>({cart.count})</small></h2></div><button type="button" className="shoexo-bag-close" aria-label="Close shopping bag" onClick={()=>cart.setOpen(false)}>×</button></div>
      {count?<><div className="shoexo-bag-carousel-top"><span>{index+1} / {count}</span><div><button type="button" aria-label="Previous item" disabled={index===0} onClick={()=>move(-1)}>←</button><button type="button" aria-label="Next item" disabled={index>=count-1} onClick={()=>move(1)}>→</button></div></div>
      <div className="shoexo-bag-rail" ref={rail} onScroll={()=>{const el=rail.current;if(!el)return;let best=0,dist=Infinity;Array.from(el.children).forEach((child,i)=>{const d=Math.abs(child.getBoundingClientRect().left-el.getBoundingClientRect().left);if(d<dist){dist=d;best=i;}});setActive(best);}}>{cart.lines.map(line=><div key={line.key} className="shoexo-bag-slide"><CartLine line={line} compact/></div>)}</div>
      <div className="shoexo-bag-dots">{cart.lines.map((line,i)=><button key={line.key} aria-label={'View item '+(i+1)} aria-current={i===index?'true':undefined} onClick={()=>move(i-index)}/>)}</div></>:<div className="shoexo-bag-empty"><img src="/images/empty-cart-image.png" alt=""/><h3>Your bag is empty</h3><p>Find your next favourite pair.</p><a className="shoexo-bag-primary" href="/products">Explore Collection</a></div>}
      <div className="shoexo-bag-bottom"><div className="shoexo-bag-total"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div><p>Shipping and taxes are not included.</p><a className="shoexo-bag-primary" href="/cart">View Cart →</a>{count>0&&<a className="shoexo-bag-secondary" href="/checkout">Proceed to Checkout</a>}</div>
    </div>
  </dialog>;
}
