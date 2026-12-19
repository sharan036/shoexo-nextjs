'use client';
import { useRef,useState } from 'react';
import { money } from './cart-model.mjs';

export default function DemoEnquiry({product,size}){
  const dialog=useRef(null);
  const [sent,setSent]=useState(false);
  const message=`Hi Royal Step! I'm interested in ${product.name} (${size||'size to be confirmed'}) priced at ${money(product.price)}. Is this available?`;
  return <div className="shoexo-demo-enquiry"><button type="button" className="shoexo-demo-whatsapp" onClick={()=>{setSent(false);dialog.current.showModal();}}><i className="fa-brands fa-whatsapp" aria-hidden="true"/> Enquire on WhatsApp</button>
    <dialog ref={dialog} className="shoexo-demo-chat" aria-labelledby="demo-chat-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close();}}>
      <div className="shoexo-demo-chat-head"><div><strong id="demo-chat-title">Royal Step Footwear</strong><small>WhatsApp enquiry preview · Demo</small></div><button type="button" aria-label="Close enquiry" onClick={()=>dialog.current.close()}>×</button></div>
      <div className="shoexo-demo-chat-body"><div className="shoexo-demo-chat-product"><img src={`/images/product-image-${product.id}.jpg`} alt=""/><div><strong>{product.name}</strong><p>{size||'Select size'} · {money(product.price)}</p></div></div>{sent&&<><p className="shoexo-demo-bubble">{message}</p><p className="shoexo-demo-bubble reply">Thanks for your enquiry! We’ll help you find the right pair.</p></>}</div>
      <div className="shoexo-demo-chat-input"><textarea aria-label="Sample enquiry" readOnly value={message}/><button type="button" disabled={sent} onClick={()=>setSent(true)}>Preview send →</button></div><p className="shoexo-demo-caption">Local simulation only. No WhatsApp message is sent.</p>
    </dialog></div>;
}
