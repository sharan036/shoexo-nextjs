import ProductGrid from '../components/ProductGrid';
// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewCart() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Cart"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Cart"}</li>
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
      <div className={"page-cart"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-xl-8"}>
              {" "}
              {" "}
              <div className={"cart-content-box"}>
                {" "}
                {" "}
                <div className={"cart-item-table-box"}>
                  {" "}
                  {" "}
                  <div className={"cart-item-table wow fadeInUp"}>
                    {" "}
                    {" "}
                    <div className={"cart-item-header"}>
                      {" "}
                      <span className={"product-header-tag"}>{"Product"}</span>
                      {" "}
                      <span className={"price-header-tag"}>{"Price"}</span>
                      {" "}
                      <span className={"quantity-header-tag"}>{"Quantity"}</span>
                      {" "}
                      <span className={"subtotal-header-tag"}>{"Subtotal"}</span>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"cart-item"}>
                      {" "}
                      <div className={"cart-item-image-content"}>
                        {" "}
                        <div className={"cart-item-image"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-1.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-info-content"}>
                          {" "}
                          <div className={"cart-item-title"}>
                            {" "}
                            <p>{"Floral Print Casual Sneakers"}</p>
                            {" "}
                          </div>
                          {" "}
                          <div className={"cart-item-price"}>
                            {" "}
                            <p>{"₹850.00"}</p>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className={"cart-item-quantity-total"}>
                        {" "}
                        <div className={"cart-item-quantity"}>
                          {" "}
                          <div className={"qty-box"}>
                            {" "}
                            <button className={"qty-btn minus"}>
                              <i className={"fa-solid fa-minus"}></i>
                            </button>
                            {" "}
                            <input type={"text"} className={"qty-input"} defaultValue={"01"} readOnly />
                            {" "}
                            <button className={"qty-btn plus"}>
                              <i className={"fa-solid fa-plus"}></i>
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-subtotal"}>
                          {" "}
                          <p>{"₹850.00"}</p>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"cart-item"}>
                      {" "}
                      <div className={"cart-item-image-content"}>
                        {" "}
                        <div className={"cart-item-image"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-2.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-info-content"}>
                          {" "}
                          <div className={"cart-item-title"}>
                            {" "}
                            <p>{"Beige Comfort Slide Sandals"}</p>
                            {" "}
                          </div>
                          {" "}
                          <div className={"cart-item-price"}>
                            {" "}
                            <p>{"₹370.00"}</p>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className={"cart-item-quantity-total"}>
                        {" "}
                        <div className={"cart-item-quantity"}>
                          {" "}
                          <div className={"qty-box"}>
                            {" "}
                            <button className={"qty-btn minus"}>
                              <i className={"fa-solid fa-minus"}></i>
                            </button>
                            {" "}
                            <input type={"text"} className={"qty-input"} defaultValue={"01"} readOnly />
                            {" "}
                            <button className={"qty-btn plus"}>
                              <i className={"fa-solid fa-plus"}></i>
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-subtotal"}>
                          {" "}
                          <p>{"₹370.00"}</p>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"cart-item"}>
                      {" "}
                      <div className={"cart-item-image-content"}>
                        {" "}
                        <div className={"cart-item-image"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-3.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-info-content"}>
                          {" "}
                          <div className={"cart-item-title"}>
                            {" "}
                            <p>{"Performance Running Shoes"}</p>
                            {" "}
                          </div>
                          {" "}
                          <div className={"cart-item-price"}>
                            {" "}
                            <p>{"₹1250.00"}</p>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className={"cart-item-quantity-total"}>
                        {" "}
                        <div className={"cart-item-quantity"}>
                          {" "}
                          <div className={"qty-box"}>
                            {" "}
                            <button className={"qty-btn minus"}>
                              <i className={"fa-solid fa-minus"}></i>
                            </button>
                            {" "}
                            <input type={"text"} className={"qty-input"} defaultValue={"01"} readOnly />
                            {" "}
                            <button className={"qty-btn plus"}>
                              <i className={"fa-solid fa-plus"}></i>
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-subtotal"}>
                          {" "}
                          <p>{"₹1250.00"}</p>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"cart-item"}>
                      {" "}
                      <div className={"cart-item-image-content"}>
                        {" "}
                        <div className={"cart-item-image"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-4.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-info-content"}>
                          {" "}
                          <div className={"cart-item-title"}>
                            {" "}
                            <p>{"Kids Floral Garden Clogs"}</p>
                            {" "}
                          </div>
                          {" "}
                          <div className={"cart-item-price"}>
                            {" "}
                            <p>{"₹630.00"}</p>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div className={"cart-item-quantity-total"}>
                        {" "}
                        <div className={"cart-item-quantity"}>
                          {" "}
                          <div className={"qty-box"}>
                            {" "}
                            <button className={"qty-btn minus"}>
                              <i className={"fa-solid fa-minus"}></i>
                            </button>
                            {" "}
                            <input type={"text"} className={"qty-input"} defaultValue={"01"} readOnly />
                            {" "}
                            <button className={"qty-btn plus"}>
                              <i className={"fa-solid fa-plus"}></i>
                            </button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"cart-item-subtotal"}>
                          {" "}
                          <p>{"₹630.00"}</p>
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
                  <div className={"cart-item-buttons wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    <a href={"/products"} className={"btn-default btn-update"}>{"Update Cart"}</a>
                    {" "}
                    <a href={"/empty-cart"} className={"btn-default btn-clear"}>{"Clear Cart"}</a>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"interested-products-box"}>
                  {" "}
                  {" "}
                  <div className={"interested-products-box-title wow fadeInUp"}>
                    {" "}
                    <h2>{"You May be interested:"}</h2>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <ProductGrid ids={[1,2,3]} columns={3} />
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
            <div className={"col-xl-4"}>
              {" "}
              {" "}
              <div className={"page-single-sidebar right-side-sidebar"}>
                {" "}
                {" "}
                <div className={"order-summary-box wow fadeInUp"} data-wow-delay={"0.2s"}>
                  {" "}
                  <form id={"promocodeForm"} action={"#"} method={"POST"}>
                    {" "}
                    {" "}
                    <div className={"order-summary-content-box"}>
                      {" "}
                      <div className={"order-summary-box-title"}>
                        {" "}
                        <h2>{"Order Summary"}</h2>
                        {" "}
                      </div>
                      {" "}
                      <div className={"order-summary-promocode-box"}>
                        {" "}
                        <div className={"order-summary-promocode-form"}>
                          {" "}
                          <div className={"form-group"}>
                            {" "}
                            <input type={"text"} name={"promo"} className={"form-control"} id={"promo"} placeholder={"Add promo code"} required />
                            {" "}
                            <button type={"submit"} className={"btn-default btn-accent promocode-btn"}>{"Apply"}</button>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"order-summary-total"}>
                          {" "}
                          <h3>{"Subtotal"}</h3>
                          {" "}
                          <h3>{"₹3100.00"}</h3>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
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
                              <input type={"radio"} id={"Local_pickup"} name={"interest"} value={"Local_pickup"} />
                              {" "}
                              <label htmlFor={"Local_pickup"}>{"Local pickup:"}</label>
                              {" "}
                            </span>
                            {" "}
                            <label htmlFor={"Local_pickup"}>{"₹130.00"}</label>
                            {" "}
                          </li>
                          {" "}
                          <li>
                            {" "}
                            <span>
                              {" "}
                              <input type={"radio"} id={"Free_shipping"} name={"interest"} value={"Free_shipping"} defaultChecked />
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
                              <input type={"radio"} id={"Flat_rate"} name={"interest"} value={"Flat_rate"} />
                              {" "}
                              <label htmlFor={"Flat_rate"}>{"Flat rate:"}</label>
                              {" "}
                            </span>
                            {" "}
                            <label htmlFor={"Flat_rate"}>{"₹150.00"}</label>
                            {" "}
                          </li>
                          {" "}
                        </ul>
                        {" "}
                        <p>
                          {"Shipping to "}
                          <span>{"Dhaka"}</span>
                        </p>
                        {" "}
                        <a href={"/account-address"}>{"Change Address"}</a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"order-summary-total"}>
                        {" "}
                        <h3>{"Total"}</h3>
                        {" "}
                        <h3>{"₹3100.00"}</h3>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"order-checkout-button"}>
                      {" "}
                      <a href={"/checkout"} className={"btn-default btn-accent"}>{"Proceed To Checkout"}</a>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                  </form>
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
        </div>
        {" "}
      </div>
    </>
  );
}
