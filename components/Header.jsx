'use client';
import { useEffect, useRef } from 'react';

// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function Header() {
  const headerRef = useRef(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      header.classList.toggle('is-scrolled', window.scrollY > 0 && header.getBoundingClientRect().top <= 1);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <>
      <header ref={headerRef} className={"main-header"}>
        {" "}
        <div className={"header-sticky"}>
          {" "}
          <nav className={"navbar navbar-expand-lg"}>
            {" "}
            <div className={"container"}>
              {" "}
              {" "}
              <a className={"navbar-brand"} href={"/index.html"}>
                {" "}
                <img src={"/images/logo.svg"} alt={"Logo"} />
                {" "}
              </a>
              {" "}
              {" "}
              {" "}
              <div className={"main-menu"}>
                {" "}
                {" "}
                <div className={"collapse navbar-collapse"}>
                  {" "}
                  <div className={"nav-menu-wrapper"}>
                    {" "}
                    <ul className={"navbar-nav mr-auto"} id={"menu"}>
                      {" "}
                      <li className={"nav-item"}>
                        <a className={"nav-link"} href={"/index.html"}>{"Home"}</a>
                      </li>
                      {" "}
                      <li className={"nav-item"}>
                        <a className={"nav-link"} href={"/products.html"}>{"Shop"}</a>
                      </li>
                      {" "}
                      <li className={"nav-item"}>
                        <a className={"nav-link"} href={"/blog.html"}>{"Blog"}</a>
                      </li>
                      {" "}
                      <li className={"nav-item submenu"}>
                        <a className={"nav-link"} href={"#"}>{"My Account"}</a>
                        {" "}
                        <ul>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/login.html"}>{"Login / Register"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/forgot-password.html"}>{"Forgot Password"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/account-order.html"}>{"My Order"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/account-download.html"}>{"My Download"}</a>
                          </li>
                          {" "}
                        </ul>
                        {" "}
                      </li>
                      {" "}
                      <li className={"nav-item submenu"}>
                        <a className={"nav-link"} href={"#"}>{"Pages"}</a>
                        {" "}
                        <ul>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/checkout.html"}>{"Checkout"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/order-received.html"}>{"Order Received"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/about.html"}>{"About Us"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/testimonials.html"}>{"Testimonials"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/faqs.html"}>{"FAQs"}</a>
                          </li>
                          {" "}
                          <li className={"nav-item"}>
                            <a className={"nav-link"} href={"/404.html"}>{"404"}</a>
                          </li>
                          {" "}
                        </ul>
                        {" "}
                      </li>
                      {" "}
                      <li className={"nav-item"}>
                        <a className={"nav-link"} href={"/contact.html"}>{"Contact Us"}</a>
                      </li>
                      {" "}
                    </ul>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className={"navbar-toggle"}></div>
                {" "}
                {" "}
                {" "}
                <div className={"header-action-details"}>
                  {" "}
                  <ul>
                    {" "}
                    <li>
                      {" "}
                      {" "}
                      <button type={"button"} data-bs-toggle={"modal"} data-bs-target={"#exampleModal"}>
                        {" "}
                        <img src={"/images/icon-search-primary.svg"} alt={""} />
                        {" "}
                      </button>
                      {" "}
                      <div className={"modal fade"} id={"exampleModal"} tabIndex={-1} role={"dialog"} aria-labelledby={"exampleModalLabel"} aria-hidden={"true"}>
                        {" "}
                        <div className={"modal-dialog modal-dialog-centered"}>
                          {" "}
                          <div className={"modal-content"}>
                            {" "}
                            <button type={"button"} className={"close"} data-bs-dismiss={"modal"} aria-label={"Close"}>
                              {" "}
                              <i className={"fa-solid fa-xmark"}></i>
                              {" "}
                            </button>
                            {" "}
                            <div className={"modal-search-form"}>
                              {" "}
                              <input type={"text"} name={"search"} className={"form-control"} id={"search"} placeholder={"Search Your Product"} />
                              {" "}
                              <button type={"submit"} className={"modal-search-btn"}>
                                <i className={"fa-solid fa-magnifying-glass"}></i>
                              </button>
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
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-wishlist.html"}>
                        <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-dashboard.html"}>
                        <img src={"/images/icon-user-primary.svg"} alt={""} />
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/cart.html"}>
                        <img src={"/images/icon-cart-primary.svg"} alt={""} />
                      </a>
                    </li>
                    {" "}
                  </ul>
                  {" "}
                </div>
                {" "}
                {" "}
              </div>
              {" "}
              {" "}
            </div>
            {" "}
          </nav>
          {" "}
          <div className={"responsive-menu"}></div>
          {" "}
        </div>
        {" "}
      </header>
    </>
  );
}
