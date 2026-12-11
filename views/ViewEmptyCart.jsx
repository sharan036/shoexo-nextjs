// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewEmptyCart() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Nothing in Here!"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Empty Cart"}</li>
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
      <div className={"empty-cart-page"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"empty-cart-page-box"}>
                {" "}
                {" "}
                <div className={"empty-cart-page-image wow fadeInUp"}>
                  {" "}
                  <img src={"/images/empty-cart-image.png"} alt={""} />
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"empty-cart-page-content"}>
                  {" "}
                  <div className={"section-title"}>
                    {" "}
                    <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Your Cart Is Empty"}</h2>
                    {" "}
                    <p className={"wow fadeInUp"} data-wow-delay={"0.2s"}>{"The page you are looking for does not exist"}</p>
                    {" "}
                  </div>
                  {" "}
                  <div className={"empty-cart-page-content-body"}>
                    {" "}
                    <a className={"btn-default wow fadeInUp"} data-wow-delay={"0.4s"} href={"/products.html"}>
                      <span>{"Back To Shop"}</span>
                    </a>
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
          </div>
          {" "}
        </div>
        {" "}
      </div>
    </>
  );
}
