'use client';
import { useState,useMemo,useEffect } from 'react';
import { demoCatalog,demoOrders,demoMetrics,numberedOrders } from './demo-data.mjs';
import { money } from './cart-model.mjs';

const shortMoney=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function Status({status}){return <span className="shoexo-admin-status" data-status={status}>{status}</span>;}
function Orders({orders,onUpdate}){
  return <div className="shoexo-admin-table-wrap" data-lenis-prevent><table className="shoexo-admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Items</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead><tbody>{orders.map(order=><tr key={order.id}><td><strong>#{order.orderNumber||order.id}</strong></td><td>{order.customer}</td><td>{order.date}</td><td>{order.lines.reduce((n,l)=>n+l.quantity,0)}</td><td>{money(order.total)}</td><td>{order.payment||'—'}</td><td>{order.createdAt?<select aria-label={'Update order '+order.id} value={order.status} onChange={e=>onUpdate(order.id,e.target.value)}>{['New','Processing','Shipped','Delivered'].map(s=><option key={s}>{s}</option>)}</select>:<Status status={order.status}/>}</td></tr>)}</tbody></table>{!orders.length&&<p className="shoexo-admin-empty">No matching orders.</p>}</div>;
}
function Inventory({catalog}){
  return <div className="shoexo-admin-table-wrap" data-lenis-prevent><table className="shoexo-admin-table"><thead><tr><th>Product</th><th>SKU</th><th>Price</th><th>Stock</th><th>Status</th></tr></thead><tbody>{catalog.map(p=><tr key={p.id}><td><div className="shoexo-admin-product"><img src={`/images/product-image-${p.id}.jpg`} alt=""/><div><strong>{p.name}</strong><small>{p.brand}</small></div></div></td><td>{p.sku}</td><td>{money(p.price)}</td><td>{p.units} pairs</td><td><Status status={p.units===0?'Out of stock':p.units<=5?'Low stock':'In stock'}/></td></tr>)}</tbody></table>{!catalog.length&&<p className="shoexo-admin-empty">No matching products.</p>}</div>;
}
export default function DemoDashboard(){
  const [tab,setTab]=useState('Overview'),[query,setQuery]=useState(''),[status,setStatus]=useState('All'),[orders,setOrders]=useState(demoOrders);
  useEffect(()=>{
    function sync(){try{const saved=JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]');setOrders([...demoOrders,...numberedOrders(saved)]);}catch{setOrders(demoOrders);}}
    sync();window.addEventListener('storage',sync);window.addEventListener('focus',sync);
    return()=>{window.removeEventListener('storage',sync);window.removeEventListener('focus',sync);};
  },[]);
  // Advance newly recorded showcase orders every 2.5 seconds while the dashboard is open.
  useEffect(()=>{
    const pending=new Map(orders.filter(o=>o.createdAt&&['New','Processing'].includes(o.status)).map(o=>[o.id,o.status]));
    if(!pending.size)return;
    const timer=window.setTimeout(()=>{
      try{
        const saved=JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]');
        const next=saved.map(o=>pending.has(o.id)&&pending.get(o.id)===o.status?{...o,status:o.status==='New'?'Processing':'Shipped'}:o);
        localStorage.setItem('shoexo-showcase-orders',JSON.stringify(next));
        setOrders([...demoOrders,...numberedOrders(next)]);
      }catch{}
    },2500);
    return()=>window.clearTimeout(timer);
  },[orders]);
  // A bounded, clearly labeled simulated incoming-order feed for the showcase.
  useEffect(()=>{
    const key='shoexo-showcase-orders';
    const timers=[1200,2200,3000].map((delay,index)=>window.setTimeout(()=>{
      try{
        const saved=JSON.parse(localStorage.getItem(key)||'[]');
        const id='SHX-LIVE-'+(index+1);
        if(saved.some(o=>o.id===id||o.id==='SHX-'+(3001+index)||o.simulated&&o.customer===['Nisha K.','Arjun M.','Simran S.'][index]))return;
        const product=demoCatalog[[2,5,7][index]];
        const quantity=index===1?2:1;
        const order={id,customer:['Nisha K.','Arjun M.','Simran S.'][index],date:new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'short'}),createdAt:new Date().toISOString(),status:'New',payment:['UPI','Card','Cash on delivery'][index],lines:[{id:product.id,quantity,product:{name:product.name,price:product.price}}],total:product.price*quantity,simulated:true};
        const next=[...saved,order];
        localStorage.setItem(key,JSON.stringify(next));
        setOrders([...demoOrders,...numberedOrders(next)]);
      }catch{}
    },delay));
    return()=>timers.forEach(window.clearTimeout);
  },[]);
  function updateOrder(id,status){
    try{const saved=JSON.parse(localStorage.getItem('shoexo-showcase-orders')||'[]').map(o=>o.id===id?{...o,status}:o);localStorage.setItem('shoexo-showcase-orders',JSON.stringify(saved));setOrders([...demoOrders,...numberedOrders(saved)]);}catch{}
  }
  const metrics=useMemo(()=>demoMetrics(orders),[orders]);
  const latest=[...orders].reverse();
  const filteredOrders=latest.filter(o=>(status==='All'||o.status===status)&&`${o.orderNumber||o.id} ${o.id} ${o.customer}`.toLowerCase().includes(query.toLowerCase()));
  const filteredProducts=demoCatalog.filter(p=>(status==='All'||(status==='Low stock'?p.units<=5:p.units>5))&&`${p.name} ${p.sku} ${p.brand}`.toLowerCase().includes(query.toLowerCase()));
  const max=Math.max(1,...metrics.daily.map(d=>d.total));
  function selectTab(next){setTab(next);setQuery('');setStatus('All');}
  return <main className="shoexo-admin">
    <div className="container shoexo-admin-shell">
      <aside className="shoexo-admin-nav" aria-label="Owner dashboard navigation">
        <a href="/" className="shoexo-admin-logo"><img src="/images/logo.svg" alt="Royal Step"/></a><span className="shoexo-admin-nav-label">STORE MANAGEMENT</span>
        {['Overview','Orders','Inventory'].map((item,i)=><button type="button" key={item} aria-current={tab===item?'page':undefined} onClick={()=>selectTab(item)}><i className={['fa-solid fa-chart-line','fa-solid fa-bag-shopping','fa-solid fa-boxes-stacked'][i]} aria-hidden="true"/>{item}</button>)}
        <a href="/products">↗ View storefront</a>
        <div className="shoexo-admin-demo-note"><strong>Store workspace</strong><p>Illustrative store data · no live customer transactions.</p></div>
      </aside>
      <div className="shoexo-admin-main">
        <header className="shoexo-admin-heading"><div><span className="shoexo-demo-label">Retail management</span><h1>{tab==='Overview'?'Store overview':tab}</h1><p>{tab==='Overview'?'Here’s how your footwear store is performing.':tab==='Orders'?'Track and update customer orders.':'Explore product stock, prices and availability.'}</p></div><span className="shoexo-admin-period">Order history</span></header>
        {tab==='Overview'?<>
          <div className="shoexo-admin-kpis">{[['Total order value',shortMoney(metrics.revenue),'Across all orders'],['Total orders',orders.length,'All recorded orders'],['Pairs sold',metrics.units,'Across all orders'],['Average order',shortMoney(metrics.average),'Per order']].map(([label,value,note])=><article key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></article>)}</div>
          <div className="shoexo-admin-panels">
            <section className="shoexo-admin-card"><div className="shoexo-admin-card-head"><div><h2>Order value</h2><p>Order history</p></div><strong>{shortMoney(metrics.revenue)}</strong></div><div className="shoexo-admin-chart" role="img" aria-label={metrics.daily.map(d=>d.day+': '+shortMoney(d.total)).join(', ')}>{metrics.daily.map((d,i)=><div className="shoexo-admin-chart-col" key={d.day}><span>{shortMoney(d.total)}</span><div className="shoexo-admin-bar-track"><div className="shoexo-admin-bar" style={{'--bar-height':Math.max(2,d.total/max*100)+'%','--bar-delay':i*65+'ms'}}/></div><small>{d.day}</small></div>)}</div></section>
            <section className="shoexo-admin-card"><div className="shoexo-admin-card-head"><div><h2>Best sellers</h2><p>Pairs ordered</p></div></div><div className="shoexo-admin-top-products">{metrics.popular.slice(0,4).map(p=><div key={p.id}><img src={`/images/product-image-${p.id}.jpg`} alt=""/><span>{p.name}</span><strong>{p.sold}</strong></div>)}</div></section>
          </div>
          <section className="shoexo-admin-card"><div className="shoexo-admin-card-head"><div><h2>Recent orders</h2><p>Latest order activity</p></div><button type="button" onClick={()=>selectTab('Orders')}>View all orders →</button></div><Orders orders={latest.slice(0,8)} onUpdate={updateOrder}/></section>
          <section className="shoexo-admin-card"><div className="shoexo-admin-card-head"><div><h2>Low-stock alerts <span className="shoexo-admin-alert">{metrics.low.length}</span></h2><p>Products with 5 pairs or fewer</p></div><button type="button" onClick={()=>{selectTab('Inventory');setStatus('Low stock');}}>View inventory →</button></div><Inventory catalog={metrics.low}/></section>
        </>:<section className="shoexo-admin-card"><div className="shoexo-admin-filter"><input type="search" aria-label={tab==='Orders'?'Search orders':'Search products'} placeholder={tab==='Orders'?'Search order or customer…':'Search product, SKU or brand…'} value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filter status" value={status} onChange={e=>setStatus(e.target.value)}>{(tab==='Orders'?['All','New','Processing','Shipped','Delivered']:['All','In stock','Low stock']).map(value=><option key={value}>{value}</option>)}</select></div>{tab==='Orders'?<Orders orders={filteredOrders} onUpdate={updateOrder}/>:<Inventory catalog={filteredProducts}/>}</section>}
      </div>
    </div>
  </main>;
}
