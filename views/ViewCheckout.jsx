'use client';
import { useState } from 'react';
import { useCart } from '../components/CartProvider';
import { demoCustomer } from '../components/demo-data.mjs';
import { money } from '../components/cart-model.mjs';
// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewCheckout() {
  const cart=useCart(); const [shipping,setShipping]=useState(0); const [notice,setNotice]=useState(''); const [confirmation,setConfirmation]=useState(null);
  function previewOrder(){if(!cart.count)return;const reference='SHX-DEMO-1055';setConfirmation({count:cart.count,total:cart.subtotal+shipping,reference});try{sessionStorage.setItem('shoexo-demo-order',JSON.stringify({id:reference,shipping,lines:cart.lines.map(({id,quantity})=>({id,quantity}))}));}catch{}}

  return (
    <>
      <div className={"page-header parallaxie"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-xl-8"}>
              {" "}
              {" "}
              <div className={"page-header-box"}>
                {" "}
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Checkout"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Checkout"}</li>
                    {" "}
                  </ol>
                  {" "}
                </nav>
                {" "}
              </div>
              {" "}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      <div className={"page-checkout"}>
        {" "}
        <div className={"container"}>
          {" "}
          <form action={"#"} onSubmit={event=>{event.preventDefault();setNotice("Demo only — no information was sent.");}}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-xl-7"}>
                {" "}
                {" "}
                <div className={"checkout-form-box"}>
                  {" "}
                  {" "}
                  <div className={"checkout-login-box wow fadeInUp"} id={"login_accordion"}>
                    {" "}
                    {" "}
                    <div className={"checkout-login-accordion"}>
                      {" "}
                      <h2 className={"checkout-accordion-header"} id={"login_heading1"}>
                        {" "}
                        <button className={"checkout-accordion-button collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#login_collapse1"} aria-expanded={"false"} aria-controls={"login_collapse1"}>
                          {" Returning customer? "}
                          <b>{"Click here to login"}</b>
                          {" "}
                        </button>
                        {" "}
                      </h2>
                      {" "}
                      <div id={"login_collapse1"} className={"accordion-collapse collapse"} role={"region"} aria-labelledby={"login_heading1"} data-bs-parent={"#login_accordion"}>
                        {" "}
                        {" "}
                        <div className={"checkout-accordion-body"}>
                          {" "}
                          {" "}
                          <div className={"checkout-accordion-body-content"}>
                            {" "}
                            <p>{"If you have shopped with us before, please enter your details below. If you are a new customer, please proceed to the Billing section."}</p>
                            {" "}
                          </div>
                          {" "}
                          {" "}
                          {" "}
                          <div className={"checkout-login-form"}>
                            {" "}
                            <div className={"form-group"}>
                              {" "}
                              <label>{"Account username *"}</label>
                              {" "}
                              <input type={"text"} name={"name"} className={"form-control"} id={"name"} placeholder={"Enter user name"} required />
                              {" "}
                              <div className={"help-block with-errors"}></div>
                              {" "}
                            </div>
                            {" "}
                            <div className={"form-group"}>
                              {" "}
                              <label>{"Create account password *"}</label>
                              {" "}
                              <input type={"password"} name={"password"} className={"form-control"} id={"password"} placeholder={"Password"} required />
                              {" "}
                              <div className={"help-block with-errors"}></div>
                              {" "}
                            </div>
                            {" "}
                            {" "}
                            <div className={"checkout-login-form-footer"}>
                              {" "}
                              <div className={"checkout-login-btn"}>
                                {" "}
                                <button type={"submit"} className={"btn-default btn-accent"}>{"Login"}</button>
                                {" "}
                              </div>
                              {" "}
                              <div className={"checkout-form-checkbox"}>
                                {" "}
                                <input type={"checkbox"} id={"remember"} name={"rememberme"} value={"remember"} />
                                {" "}
                                <label htmlFor={"remember"}>{"Remember Me"}</label>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            {" "}
                          </div>
                          {" "}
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
                  {" "}
                  <div className={"checkout-bill-address-box wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    {" "}
                    <div className={"checkout-bill-address-title"}>
                      {" "}
                      <h2>{"Billing address"}</h2>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"checkout-bill-address-form"}>
                      {" "}
                      <div className={"row"}>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"First name *"}</label>
                          {" "}
                          <input type={"text"} name={"fname"} className={"form-control"} id={"fname"} defaultValue={demoCustomer.fname} placeholder={"Enter first name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"Last name *"}</label>
                          {" "}
                          <input type={"text"} name={"lname"} className={"form-control"} id={"lname"} defaultValue={demoCustomer.lname} placeholder={"Enter last name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Company name (optional)"}</label>
                          {" "}
                          <input type={"text"} name={"company"} className={"form-control"} id={"company"} defaultValue={demoCustomer.company} placeholder={"Enter company name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Country / Region *"}</label>
                          {" "}
                          <select name={"country"} className={"form-control form-select"} id={"country"} required defaultValue={demoCustomer.country}>
                            <option value={""} disabled>{"Select country"}</option>
                            <option value={"India"}>{"India"}</option>
                            <option value={"China"}>{"China"}</option>
                            <option value={"USA"}>{"USA"}</option>
                          </select>
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Town / City *"}</label>
                          {" "}
                          <input type={"text"} name={"city"} className={"form-control"} id={"city"} defaultValue={demoCustomer.city} placeholder={"Enter city"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"District *"}</label>
                          {" "}
                          <select name={"district"} className={"form-control form-select"} id={"district"} required defaultValue={demoCustomer.district}>
                            <option value={""} disabled>{"Select District"}</option>
                            <option value={"Delhi"}>{"Delhi"}</option>
                            <option value={"Ahmedabad"}>{"Ahmedabad"}</option>
                            <option value={"Bengaluru"}>{"Bengaluru"}</option>
                            <option value={"Mumbai"}>{"Mumbai"}</option>
                          </select>
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Street address *"}</label>
                          {" "}
                          <input type={"text"} name={"address"} className={"form-control"} id={"address"} defaultValue={demoCustomer.address} placeholder={"Enter address"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Postcode / ZIP (optional)"}</label>
                          {" "}
                          <input type={"text"} name={"pincode"} className={"form-control"} id={"pincode"} defaultValue={demoCustomer.pincode} placeholder={"Enter pin code"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Phone (optional)"}</label>
                          {" "}
                          <input type={"text"} name={"phone"} className={"form-control"} id={"phone"} defaultValue={demoCustomer.phone} placeholder={"Enter number"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Email address *"}</label>
                          {" "}
                          <input type={"email"} name={"email"} className={"form-control"} id={"email"} defaultValue={demoCustomer.email} placeholder={"Enter e-mail"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                          <div className={"checkout-form-checkbox different-address-note"}>
                            {" "}
                            <input type={"checkbox"} id={"differentaddress"} name={"differentaddress"} value={"differentaddress"} />
                            {" "}
                            <label htmlFor={"differentaddress"}>{"Ship to a different address?"}</label>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Order notes (optional)"}</label>
                          {" "}
                          <textarea name={"notes"} className={"form-control"} id={"notes"} rows={7} placeholder={"Notes about your order, e.g. special notes for delivery."} />
                          {" "}
                          <div className={"help-block with-errors"}></div>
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
                </div>
                {" "}
                {" "}
              </div>
              {" "}
              <div className={"col-xl-5"}>
                {" "}
                {" "}
                <div className={"page-single-sidebar right-side-sidebar"}>
                  {" "}
                  {" "}
                  <div className={"checkout-sidebar-box wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    {" "}
                    <div className={"product-total-order-box"}>
                      {" "}
                      {" "}
                      <div className={"checkout-coupon-accordion"}>
                        {" "}
                        <h2 className={"coupon-accordion-header"} id={"coupon_heading1"}>
                          {" "}
                          <button className={"coupon-accordion-button collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#coupon_collapse1"} aria-expanded={"false"} aria-controls={"coupon_collapse1"}>
                            {" Have a coupon? "}
                            <b>{"Click here to enter your code"}</b>
                            {" "}
                          </button>
                          {" "}
                        </h2>
                        {" "}
                        <div id={"coupon_collapse1"} className={"accordion-collapse collapse"} role={"region"} aria-labelledby={"coupon_heading1"}>
                          {" "}
                          <div className={"coupon-accordion-body"}>
                            {" "}
                            <div className={"coupon-accordion-body-content"}>
                              {" "}
                              <p>{"If you have a coupon code, please apply it below."}</p>
                              {" "}
                            </div>
                            {" "}
                            <div className={"coupon-apply-form"}>
                              {" "}
                              <div className={"form-group"}>
                                {" "}
                                <input type={"text"} name={"promo"} className={"form-control"} id={"promo"} placeholder={"Add promo code"} required />
                                {" "}
                              </div>
                              {" "}
                              <div className={"coupon-apply-btn"}>
                                {" "}
                                <button type={"submit"} className={"btn-default btn-accent"}>{"Apply Coupon"}</button>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      {" "}
                      {" "}
                      <div className={"product-total-order-title"}>
                        {" "}
                        <h3>{"Your Order"}</h3>
                        {" "}
                      </div>
                      {" "}
                      {" "}
                      {" "}
                      <div className={"product-total-order-list"}>
                      <div className="shoexo-checkout-live">
                        {!cart.ready?<p role="status">Loading bag…</p>:cart.lines.length===0?<p>Your cart is empty. <a href="/products">Continue shopping</a>.</p>:cart.lines.map(line=><div className="shoexo-checkout-line" key={line.key}><img src={`/images/product-image-${line.id}.jpg`} alt=""/><div><strong>{line.product.name}</strong><p>{line.quantity} × {money(line.product.price)}{line.size?' · '+line.size:''}</p></div><strong>{money(line.quantity*line.product.price)}</strong></div>)}
                        <div className="shoexo-bag-total"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
                        <div className="shoexo-bag-total"><span>Shipping</span><strong>{money(cart.count?shipping:0)}</strong></div>
                        <div className="shoexo-bag-total"><span>Total (before tax)</span><strong>{money(cart.subtotal+(cart.count?shipping:0))}</strong></div>
                      </div>
                      <div className={"order-summary-shipment-info"}>
                          {" "}
                          <h3>{"Shipment 1:"}</h3>
                          {" "}
                          <ul>
                            {" "}
                            <li>
                              {" "}
                              <span>
                                {" "}
                                <input type={"radio"} id={"Local_pickup"} name={"interest"} value={"Local_pickup"} checked={shipping===100} onChange={()=>setShipping(100)} />
                                {" "}
                                <label htmlFor={"Local_pickup"}>{"Local pickup:"}</label>
                                {" "}
                              </span>
                              {" "}
                              <label htmlFor={"Local_pickup"}>{"₹100.00"}</label>
                              {" "}
                            </li>
                            {" "}
                            <li>
                              {" "}
                              <span>
                                {" "}
                                <input type={"radio"} id={"Free_shipping"} name={"interest"} value={"Free_shipping"} checked={shipping===0} onChange={()=>setShipping(0)} />
                                {" "}
                                <label htmlFor={"Free_shipping"}>{"Free shipping"}</label>
                                {" "}
                              </span>
                              {" "}
                              <label htmlFor={"Local_pickup"}></label>
                              {" "}
                            </li>
                            {" "}
                            <li>
                              {" "}
                              <span>
                                {" "}
                                <input type={"radio"} id={"Flat_rate"} name={"interest"} value={"Flat_rate"} checked={shipping===200} onChange={()=>setShipping(200)} />
                                {" "}
                                <label htmlFor={"Flat_rate"}>{"Flat rate:"}</label>
                                {" "}
                              </span>
                              {" "}
                              <label htmlFor={"Flat_rate"}>{"₹200.00"}</label>
                              {" "}
                            </li>
                            {" "}
                          </ul>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"order-payment-info"}>
                          {" "}
                          {" "}
                          <div className={"order-payment-info-item"}>
                            {" "}
                            <span>
                              {" "}
                              <input type={"radio"} id={"check_payments"} name={"payment"} value={"check_payments"} defaultChecked />
                              {" "}
                              <label htmlFor={"check_payments"}>{"Check payments"}</label>
                              {" "}
                            </span>
                            {" "}
                            <p>{"Please send a check to Store Name, Store Street, Store Town, Store State / County, Store Postcode."}</p>
                            {" "}
                          </div>
                          {" "}
                          {" "}
                          {" "}
                          <div className={"order-payment-info-item"}>
                            {" "}
                            <span>
                              {" "}
                              <input type={"radio"} id={"cash_on_delivery"} name={"payment"} value={"cash_on_delivery"} />
                              {" "}
                              <label htmlFor={"cash_on_delivery"}>{"Cash on delivery"}</label>
                              {" "}
                            </span>
                            {" "}
                          </div>
                          {" "}
                          {" "}
                        </div>
                        {" "}
                        {" "}
                      </div>
                      {" "}
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"place-order-button"}>
                      {" "}
                      <p className="shoexo-demo-caption">Demo checkout · no payment or real order</p><button type="button" className="shoexo-bag-primary" disabled={!cart.count} onClick={previewOrder}>Place Demo Order</button><p role="status">{notice}</p>{confirmation&&<section className="shoexo-demo-confirm" role="status"><span className="shoexo-demo-confirm-check">✓</span><h3>Order confirmed</h3><p>{confirmation.reference} · {confirmation.count} items</p><strong>{money(confirmation.total)}</strong><p>Simulated confirmation. No order was submitted or payment collected.</p><a className="shoexo-bag-secondary" href="/admin">View Demo Dashboard →</a><button type="button" className="shoexo-bag-remove" onClick={()=>setConfirmation(null)}>Close preview</button></section>}
                      {" "}
                      <div id={"msgSubmit"} className={"h4 d-none mb-0"}></div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                  </div>
                  {" "}
                  {" "}
                </div>
                {" "}
                {" "}
              </div>
              {" "}
            </div>
            {" "}
          </form>
          {" "}
        </div>
        {" "}
      </div>
    </>
  );
}
