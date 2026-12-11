// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewAccountDetails() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Account details"}</h1>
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
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Account details"}</li>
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
      <div className={"page-account-details"}>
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
              <div className={"account-details-content-box"}>
                {" "}
                <form className={"checkout-bill-address-form"} id={"addressForm"} action={"#"} method={"POST"}>
                  {" "}
                  {" "}
                  <div className={"account-details-content-item wow fadeInUp"}>
                    {" "}
                    {" "}
                    <div className={"checkout-bill-address-title"}>
                      {" "}
                      <h2>{"Account details"}</h2>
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
                          <label>{"Display name *"}</label>
                          {" "}
                          <input type={"text"} name={"dname"} className={"form-control"} id={"dname"} placeholder={"Enter Name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                          <div className={"checkout-form-checkbox different-address-note"}>
                            {" "}
                            <p>{"This will be how your name will be displayed in the account section and in reviews"}</p>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Email address *"}</label>
                          {" "}
                          <input type={"email"} name={"email"} className={"form-control"} id={"email"} placeholder={"Enter e-mail"} required />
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
                  {" "}
                  <div className={"account-details-content-item wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    {" "}
                    <div className={"checkout-bill-address-title"}>
                      {" "}
                      <h2>{"Password change"}</h2>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"checkout-bill-address-form"}>
                      {" "}
                      <div className={"row"}>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Current password (leave blank to leave unchanged)"}</label>
                          {" "}
                          <input type={"text"} name={"cpassword"} className={"form-control"} id={"cpassword"} placeholder={"Enter current password"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"New password (leave blank to leave unchanged)"}</label>
                          {" "}
                          <input type={"text"} name={"npassword"} className={"form-control"} id={"npassword"} placeholder={"Enter new password"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-lg-12"}>
                          {" "}
                          <label>{"Confirm new password"}</label>
                          {" "}
                          <input type={"text"} name={"cnpassword"} className={"form-control"} id={"cnpassword"} placeholder={"Enter Confirm new password"} required />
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
                  {" "}
                  <div className={"checkout-login-btn"}>
                    {" "}
                    <button type={"submit"} className={"btn-default"}>{"Save Address"}</button>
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
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </>
  );
}
