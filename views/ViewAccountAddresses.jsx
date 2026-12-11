// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewAccountAddresses() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Billing Address"}</h1>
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
                      <a href={"/account-address.html"}>{"Addresses"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Billing Address"}</li>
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
      <div className={"page-account-addresses"}>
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
              <div className={"account-addresses-content-box"}>
                {" "}
                {" "}
                <div className={"checkout-bill-address-title wow fadeInUp"}>
                  {" "}
                  <h2>{"Billing address"}</h2>
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <form className={"checkout-bill-address-form wow fadeInUp"} data-wow-delay={"0.2s"} id={"addressForm"} action={"#"} method={"POST"}>
                  {" "}
                  <div className={"row"}>
                    {" "}
                    <div className={"form-group col-md-6"}>
                      {" "}
                      <label>{"First name *"}</label>
                      {" "}
                      <input type={"text"} name={"fname"} className={"form-control"} id={"fname"} placeholder={"Enter first name"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-md-6"}>
                      {" "}
                      <label>{"Last name *"}</label>
                      {" "}
                      <input type={"text"} name={"lname"} className={"form-control"} id={"lname"} placeholder={"Enter last name"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"Company name (optional)"}</label>
                      {" "}
                      <input type={"text"} name={"company"} className={"form-control"} id={"company"} placeholder={"Enter company Name"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"Country / Region *"}</label>
                      {" "}
                      <select name={"country"} className={"form-control form-select"} id={"country"} required defaultValue={""}>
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
                      <input type={"text"} name={"city"} className={"form-control"} id={"city"} placeholder={"Enter city"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"District *"}</label>
                      {" "}
                      <select name={"district"} className={"form-control form-select"} id={"district"} required defaultValue={""}>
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
                      <input type={"text"} name={"address"} className={"form-control"} id={"address"} placeholder={"Enter address"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"PIN Code *"}</label>
                      {" "}
                      <input type={"text"} name={"pincode"} className={"form-control"} id={"pincode"} placeholder={"Enter pin code"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"Phone (optional)"}</label>
                      {" "}
                      <input type={"text"} name={"phone"} className={"form-control"} id={"phone"} placeholder={"Enter number"} required />
                      {" "}
                      <div className={"help-block with-errors"}></div>
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <label>{"Email address *"}</label>
                      {" "}
                      <input type={"email"} name={"email"} className={"form-control"} id={"email"} placeholder={"Enter e-mail"} required />
                      {" "}
                    </div>
                    {" "}
                    <div className={"form-group col-lg-12"}>
                      {" "}
                      <div className={"checkout-login-btn account-address-form-btn"}>
                        {" "}
                        <button type={"submit"} className={"btn-default"}>{"Save Address"}</button>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </form>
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
