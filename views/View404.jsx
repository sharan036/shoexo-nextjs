// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function View404() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Page Not Found"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"404 Error Page"}</li>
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
      <div className={"error-page"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"error-page-box"}>
                {" "}
                {" "}
                <div className={"error-page-image wow fadeInUp"}>
                  {" "}
                  <img src={"/images/404-error-image.png"} alt={""} />
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"error-page-content"}>
                  {" "}
                  <div className={"section-title"}>
                    {" "}
                    <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Oops! Page Not Found"}</h2>
                    {" "}
                    <p className={"wow fadeInUp"} data-wow-delay={"0.2s"}>{"The page you are looking for does not exist."}</p>
                    {" "}
                  </div>
                  {" "}
                  <div className={"error-page-content-body"}>
                    {" "}
                    <a className={"btn-default wow fadeInUp"} data-wow-delay={"0.4s"} href={"/index.html"}>{"Back To Homepage"}</a>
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
