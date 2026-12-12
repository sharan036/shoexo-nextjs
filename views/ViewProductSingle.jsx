'use client';
import { useEffect,useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { useCart } from '../components/CartProvider';
import { money } from '../components/cart-model.mjs';
import { products } from '../components/product-data.mjs';
import { demoCatalog, demoStock } from '../components/demo-data.mjs';
import DemoEnquiry from '../components/DemoEnquiry';
import { slides } from '../components/hero-data.mjs';

export default function ViewProductSingle(){
  const cart=useCart(),[id,setId]=useState(null),[quantity,setQuantity]=useState(1),[size,setSize]=useState(''),[image,setImage]=useState(0),[reviewNotice,setReviewNotice]=useState('');
  useEffect(()=>{const param=Number(new URLSearchParams(window.location.search).get('id'))||1;setId(products.some(p=>p.id===param)?param:1);},[]);
  const product=demoCatalog.find(p=>p.id===id);
  const available=demoStock(id,size);
  const slide=slides.find(s=>s.id==='product-'+id);
  const images=id===1?['/images/product-image-1.jpg',...Array.from({length:4},(_,i)=>`/images/product-thumbnail-image-${i+1}.jpg`)]:[`/images/product-image-${id}.jpg`,`/images/animated-hero/product-${id}.webp`];
  if(!product)return <main className="container shoexo-detail-loading"><p role="status">Loading product…</p></main>;
  return <main className="shoexo-detail">
    <div className="page-header"><div className="container"><div className="page-header-box"><h1>Product details</h1><nav aria-label="Breadcrumb"><ol className="breadcrumb"><li className="breadcrumb-item"><a href="/">Home</a></li><li className="breadcrumb-item"><a href="/products">Products</a></li><li className="breadcrumb-item active" aria-current="page">{product.name}</li></ol></nav></div></div></div>
    <div className="container shoexo-detail-content">
      <div className="shoexo-detail-grid">
        <section className="shoexo-detail-gallery" aria-label="Product images"><div className="shoexo-detail-main-image" style={{background:slide?.bgB}}><img key={images[image]} src={images[image]} alt={product.name}/><span className="shoexo-feature-discount">-{Math.round((1-product.price/product.original)*100)}%</span></div><div className="shoexo-detail-thumbs">{images.map((src,i)=><button key={src} type="button" aria-label={'View image '+(i+1)} aria-pressed={image===i} onClick={()=>setImage(i)}><img src={src} alt=""/></button>)}</div></section>
        <section className="shoexo-detail-info"><span className="section-sub-title">Premium Footwear</span><h2>{product.name}</h2><span className="shoexo-feature-rating" aria-label="5 out of 5 stars">★★★★★</span><p>{slide?.description}</p><div className="shoexo-feature-price"><strong>{money(product.price)}</strong><del>{money(product.original)}</del></div>
        <div className="shoexo-demo-product-meta"><span>{product.brand}</span><span>{product.material}</span><span>{product.sku}</span><span className="shoexo-demo-label">Demo inventory</span></div>
        <fieldset><legend>Size (UK)</legend><div className="shoexo-detail-sizes">{Object.entries(product.stock).map(([value,stock])=><button key={value} type="button" aria-pressed={size===value} disabled={!stock} onClick={()=>{setSize(value);setQuantity(1);}}>{value}</button>)}</div><p role="status" className="shoexo-demo-stock">{size ? (available>0 ? `In stock · ${available} pairs available` : 'Out of stock') : 'Select your size to see availability'}</p></fieldset>
        <div className="shoexo-detail-actions"><div className="shoexo-bag-qty"><button type="button" aria-label="Decrease quantity" disabled={quantity<=1} onClick={()=>setQuantity(n=>Math.max(1,n-1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" disabled={!size||quantity>=available} onClick={()=>setQuantity(n=>Math.min(available,n+1))}>+</button></div><button type="button" className="shoexo-bag-primary" disabled={!size||quantity>available} onClick={event=>cart.add(id,quantity,size,event.currentTarget)}>Add To Cart →</button></div><a className="shoexo-bag-secondary" href="/cart">View shopping bag ({cart.count})</a><DemoEnquiry product={product} size={size}/><p className="shoexo-detail-note">Sample stock and ordering flow for demonstration only.</p></section>
      </div>
      {id===1&&<section className="shoexo-detail-original-info" aria-label="Original product information"><div className={"product-single-review-box"}>
                  {" "}
                  {" "}
                  <div className={"product-single-review-tab tab-content"} id={"missionvision"}>
                    {" "}
                    {" "}
                    <div className={"product-step-nav"}>
                      {" "}
                      <ul className={"nav nav-tabs"} id={"mvTab"} role={"tablist"}>
                        {" "}
                        <li className={"nav-item"} role={"presentation"}>
                          {" "}
                          <button className={"nav-link active"} id={"first-tab"} data-bs-toggle={"tab"} data-bs-target={"#first"} type={"button"} role={"tab"} aria-controls={"first"} aria-selected={"true"}>{"Product Description"}</button>
                          {" "}
                        </li>
                        {" "}
                        <li className={"nav-item"} role={"presentation"}>
                          {" "}
                          <button className={"nav-link"} id={"second-tab"} data-bs-toggle={"tab"} data-bs-target={"#second"} type={"button"} role={"tab"} aria-controls={"second"} aria-selected={"false"}>{"Additional Information"}</button>
                          {" "}
                        </li>
                        {" "}
                        <li className={"nav-item"} role={"presentation"}>
                          {" "}
                          <button className={"nav-link"} id={"third-tab"} data-bs-toggle={"tab"} data-bs-target={"#third"} type={"button"} role={"tab"} aria-controls={"third"} aria-selected={"false"}>{"Sample Reviews"}</button>
                          {" "}
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"product-tab-item-box tab-pane fade show active"} id={"first"} role={"tabpanel"}>
                      {" "}
                      <div className={"product-tab-item-content"}>
                        {" "}
                        <p>{"Designed for everyday comfort, the Floral Print Casual Sneakers combine lightweight performance with elegant floral styling. The breathable upper allows continuous airflow, helping keep your feet cool throughout the day, while the cushioned insole provides superior support with every step."}</p>
                        {" "}
                        <p>{"Every detail has been thoughtfully crafted-from the premium stitching to the flexible sole-to ensure long-lasting durability and exceptional comfort. Whether you're spending hours on your feet or simply looking for a fashionable everyday sneaker, this pair is designed to move with you. Their versatile design pairs effortlessly with jeans, dresses, joggers, or shorts, adding a stylish touch to any outfit."}</p>
                        {" "}
                        <ul>
                          {" "}
                          <li>{"Clean your sneakers gently using a soft damp cloth and mild soap to remove dirt while preserving the material's finish"}</li>
                          {" "}
                          <li>{"Allow your shoes to air dry naturally in a shaded area, keeping them away from direct sunlight or heat."}</li>
                          {" "}
                          <li>{"Avoid harsh detergents or bleach, as they may damage the fabric, color, and overall quality of your footwear."}</li>
                          {" "}
                        </ul>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"product-tab-item-box tab-pane fade"} id={"second"} role={"tabpanel"}>
                      {" "}
                      <div className={"product-additional-content"}>
                        {" "}
                        {" "}
                        <div className={"product-additional-content-title"}>
                          {" "}
                          <h2>{"Additional Information"}</h2>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"product-additional-info-table"}>
                          {" "}
                          <table><tbody>
                              <tr>
                                <td>
                                  <b>{"Upper Material"}</b>
                                </td>
                                <td>{"Premium Canvas"}</td>
                              </tr>
                              <tr>
                                <td>
                                  <b>{"Inner Material"}</b>
                                </td>
                                <td>{"Soft Textile Fabric"}</td>
                              </tr>
                              <tr>
                                <td>
                                  <b>{"Pattern"}</b>
                                </td>
                                <td>{"Floral Print"}</td>
                              </tr>
                              <tr>
                                <td>
                                  <b>{"Fit"}</b>
                                </td>
                                <td>{"Regular"}</td>
                              </tr>
                            </tbody></table>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"product-tab-item-box tab-pane fade"} id={"third"} role={"tabpanel"}>
                      {" "}
                      <div className={"product-review-form-content"}>
                        {" "}
                        {" "}
                        <div className={"customer-review-list"}>
                          {" "}
                          {" "}
                          <div className={"customer-review-item"}>
                            {" "}
                            <div className={"icon-box"}>
                              {" "}
                              <img src={"/images/author-1.jpg"} alt={""} />
                              {" "}
                            </div>
                            {" "}
                            <div className={"customer-review-item-body"}>
                              {" "}
                              <div className={"customer-review-item-content"}>
                                {" "}
                                <p>
                                  <span>{"Author"}</span>
                                  {" - Jun 29, 2026"}
                                </p>
                                {" "}
                                <p>{"Extremely comfortable and lightweight."}</p>
                                {" "}
                              </div>
                              {" "}
                              <div className={"customer-review-item-rating"}>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          {" "}
                          {" "}
                          <div className={"customer-review-item"}>
                            {" "}
                            <div className={"icon-box"}>
                              {" "}
                              <img src={"/images/author-2.jpg"} alt={""} />
                              {" "}
                            </div>
                            {" "}
                            <div className={"customer-review-item-body"}>
                              {" "}
                              <div className={"customer-review-item-content"}>
                                {" "}
                                <p>
                                  <span>{"Author"}</span>
                                  {" - Apr 02, 2026"}
                                </p>
                                {" "}
                                <p>{"Stylish design with premium build quality."}</p>
                                {" "}
                              </div>
                              {" "}
                              <div className={"customer-review-item-rating"}>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                                <i className={"fa-solid fa-star"}></i>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"review-form"}>
                          {" "}
                          <div className={"review-form-content"}>
                            {" "}
                            <h3>{"Add a review"}</h3>
                            {" "}
                            <p>{"Your email address will not be published. Required field are marked Your rating"}</p>
                            {" "}
                          </div>
                          {" "}
                          <form onSubmit={event=>{event.preventDefault();setReviewNotice("Review submission is not connected yet.");}}> 
                            {" "}
                            <div className={"row"}>
                              {" "}
                              <div className={"form-group col-md-12 mb-4"}>
                                {" "}
                                <input type={"text"} name={"review"} className={"form-control"} id={"review"} placeholder={"Your review"} required />
                                {" "}
                                <div className={"help-block with-errors"}></div>
                                {" "}
                              </div>
                              {" "}
                              <div className={"form-group col-md-6 mb-4"}>
                                {" "}
                                <input type={"text"} name={"name"} className={"form-control"} id={"name"} placeholder={"Full Name"} required />
                                {" "}
                                <div className={"help-block with-errors"}></div>
                                {" "}
                              </div>
                              {" "}
                              <div className={"form-group col-md-6 mb-4"}>
                                {" "}
                                <input type={"email"} name={"email"} className={"form-control"} id={"email"} placeholder={"Email"} required />
                                {" "}
                                <div className={"help-block with-errors"}></div>
                                {" "}
                              </div>
                              {" "}
                              <div className={"form-group review-form-note"}>
                                {" "}
                                <input type={"checkbox"} id={"note"} name={"note"} />
                                {" "}
                                <label htmlFor={"note"} className={"form-label"}>{"Save my name, email & website in this browser for the next time I comment."}</label>
                                {" "}
                              </div>
                              {" "}
                              <div className={"col-md-12"}>
                                {" "}
                                <button type={"submit"} className={"btn-default btn-accent"}>{"Submit Message"}</button>
                                {" "}
                                <p role="status">{reviewNotice}</p>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </form>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                  </div>
                  {" "}
                  {" "}
                </div></section>}
      <section className="shoexo-bag-recommendations"><div className="shoexo-feature-heading"><div className="section-title"><span className="section-sub-title">Featured Products</span><h2>Shop Our Featured Shoes Today</h2></div><a href="/products">View all products →</a></div><ProductGrid ids={[1,2,3,4]} columns={4} /></section>
    </div>
  </main>;
}
