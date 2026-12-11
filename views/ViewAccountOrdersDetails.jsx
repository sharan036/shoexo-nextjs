// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewAccountOrdersDetails() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Order Details"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/account-dashboard.html"}>{"My Account"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/account-order.html"}>{"Order"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Order Details"}</li>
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
      <div className={"account-order-details"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-4"}>
              {" "}
              {" "}
              <div className={"page-single-sidebar"}>
                {" "}
                {" "}
                <div className={"my-account-sidebar-item wow fadeInUp"}>
                  {" "}
                  <ul>
                    {" "}
                    <li>
                      <a href={"/account-dashboard.html"}>
                        <img src={"/images/icon-dashboard-primary.svg"} alt={""} />
                        {"Dashboard"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-order.html"}>
                        <img src={"/images/icon-cart-primary.svg"} alt={""} />
                        {"Orders"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-download.html"}>
                        <img src={"/images/icon-downloads-primary.svg"} alt={""} />
                        {"Downloads"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-address.html"}>
                        <img src={"/images/icon-location-primary.svg"} alt={""} />
                        {"Addresses"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-details.html"}>
                        <img src={"/images/icon-user-primary.svg"} alt={""} />
                        {"Account details"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/account-wishlist.html"}>
                        <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                        {"Wishlist"}
                      </a>
                    </li>
                    {" "}
                    <li>
                      <a href={"/index-2.html"}>
                        <img src={"/images/icon-logout-primary.svg"} alt={""} />
                        {"Logout"}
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
            <div className={"col-lg-8"}>
              {" "}
              {" "}
              <div className={"view-order-content-box"}>
                {" "}
                {" "}
                <div className={"view-order-product-info-box wow fadeInUp"}>
                  {" "}
                  {" "}
                  <div className={"cart-item-header"}>
                    {" "}
                    <span className={"product-header-tag"}>{"Product"}</span>
                    {" "}
                    <span className={"quantity-header-tag"}>{"Quantity"}</span>
                    {" "}
                    <span className={"subtotal-header-tag"}>{"Total"}</span>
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
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"cart-item-quantity-total"}>
                      {" "}
                      <div className={"cart-item-quantity"}>
                        {" "}
                        <p>{"02"}</p>
                        {" "}
                      </div>
                      {" "}
                      <div className={"cart-item-subtotal"}>
                        {" "}
                        <p>{"₹1,700.00"}</p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  <ul className={"view-order-product-info-list"}>
                    {" "}
                    <li>
                      {"Subtotal: "}
                      <span>{"₹1,700.00"}</span>
                    </li>
                    {" "}
                    <li>
                      {"Shipping: "}
                      <span>{"Free shipping"}</span>
                    </li>
                    {" "}
                    <li>
                      {"Tax: "}
                      <span>{"₹100.00"}</span>
                    </li>
                    {" "}
                    <li>
                      {"Total: "}
                      <span>{"₹1,800.00"}</span>
                    </li>
                    {" "}
                    <li>
                      {"Payment method: "}
                      <span>{"Direct bank transfer"}</span>
                    </li>
                    {" "}
                  </ul>
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"view-order-address-item-list wow fadeInUp"} data-wow-delay={"0.2s"}>
                  {" "}
                  {" "}
                  <div className={"view-order-address-item"}>
                    {" "}
                    <h2>{"Billing address"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>{"Ava Thompson"}</li>
                      {" "}
                      <li>{"742 Evergreen Avenue, Apt 5B,NY 11215, United States"}</li>
                      {" "}
                      <li>
                        <a href={"tel:123456789"}>{"123-456-789"}</a>
                        {" "}
                        <a href={"mailto:info@domainname.com"}>{"info@domainname.com"}</a>
                      </li>
                      {" "}
                    </ul>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"view-order-address-item"}>
                    {" "}
                    <h2>{"Shipping address"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>{"Ava Thompson"}</li>
                      {" "}
                      <li>{"742 Evergreen Avenue, Apt 5B,NY 11215, United States"}</li>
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
