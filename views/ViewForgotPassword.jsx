// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewForgotPassword() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Forgot Password"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Forgot Password"}</li>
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
      <div className={"page-forgot-password"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-xl-12"}>
              {" "}
              {" "}
              <div className={"forgot-password-content-box"}>
                {" "}
                {" "}
                <div className={"login-content-form-item"}>
                  {" "}
                  <form id={"forgotForm"} action={"#"} method={"POST"} data-toggle={"validator"}>
                    {" "}
                    {" "}
                    <div className={"login-form-content"}>
                      {" "}
                      {" "}
                      <div className={"section-title"}>
                        {" "}
                        <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Forgot Your Password"}</h2>
                        {" "}
                        <p className={"wow fadeInUp"}>{"Forgot your password? Please enter your username or email address. You will receive a link to create a new password via email. "}</p>
                        {" "}
                      </div>
                      {" "}
                      {" "}
                      {" "}
                      <div className={"checkout-login-form wow fadeInUp"} data-wow-delay={"0.2s"}>
                        {" "}
                        <div className={"form-group"}>
                          {" "}
                          <label>{"Username or email address *"}</label>
                          {" "}
                          <input type={"text"} name={"name"} className={"form-control"} id={"name"} placeholder={"Enter username"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        <div className={"checkout-login-btn reset-password-btn"}>
                          {" "}
                          <button type={"submit"} className={"btn-default"}>{"Reset Password"}</button>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"login-content-form-btn login-now-btn"}>
                          {" "}
                          <a href={"/login.html"}>{"Have Account? Login now"}</a>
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
