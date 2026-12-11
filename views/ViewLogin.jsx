// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewLogin() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Login & Sign Up"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Login & Sign Up"}</li>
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
      <div className={"page-login"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-xl-12"}>
              {" "}
              {" "}
              <div className={"login-content-box"}>
                {" "}
                {" "}
                <div className={"login-content-form-item"}>
                  {" "}
                  <form id={"LoginForm"} action={"#"} method={"POST"} data-toggle={"validator"}>
                    {" "}
                    {" "}
                    <div className={"login-form-content"}>
                      {" "}
                      {" "}
                      <div className={"section-title"}>
                        {" "}
                        <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Login Your Account"}</h2>
                        {" "}
                        <p className={"wow fadeInUp"}>{"Access your account to explore our latest collections, track your orders shopping experience. Enter your details below to continue your journey "}</p>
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
                          <input type={"text"} name={"name"} className={"form-control"} id={"name"} placeholder={"Enter user name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group"}>
                          {" "}
                          <label>{"Password *"}</label>
                          {" "}
                          <input type={"password"} name={"loginpassword"} className={"form-control"} id={"loginpassword"} placeholder={"Enter password"} required />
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
                            <button type={"submit"} className={"btn-default btn-accent"}>
                              <span>{"Login"}</span>
                            </button>
                            {" "}
                          </div>
                          {" "}
                          <div className={"checkout-form-checkbox"}>
                            {" "}
                            <input type={"checkbox"} id={"remember"} name={"#"} />
                            {" "}
                            <label htmlFor={"remember"}>{"Remember Me"}</label>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"login-content-form-btn"}>
                          {" "}
                          <a href={"/forgot-password.html"}>{"Forgot your password?"}</a>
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
                {" "}
                <div className={"login-content-form-item"}>
                  {" "}
                  <form id={"SignupForm"} action={"#"} method={"POST"} data-toggle={"validator"}>
                    {" "}
                    {" "}
                    <div className={"login-form-content"}>
                      {" "}
                      {" "}
                      <div className={"section-title"}>
                        {" "}
                        <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Sign Up Your Account"}</h2>
                        {" "}
                        <p className={"wow fadeInUp"}>{"Sign up to explore our exclusive Footwear collections, track your orders experience. Create your account in just a few steps and stay updated ."}</p>
                        {" "}
                      </div>
                      {" "}
                      {" "}
                      {" "}
                      <div className={"checkout-login-form wow fadeInUp"} data-wow-delay={"0.2s"}>
                        {" "}
                        <div className={"form-group"}>
                          {" "}
                          <label>{"Email address *"}</label>
                          {" "}
                          <input type={"email"} name={"email"} className={"form-control"} id={"email"} placeholder={"Enter your e-mail"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group"}>
                          {" "}
                          <label>{"Password *"}</label>
                          {" "}
                          <input type={"password"} name={"signuppassword"} className={"form-control"} id={"signuppassword"} placeholder={"Enter password"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        <div className={"login-form-info"}>
                          {" "}
                          <p>
                            {"Your personal data will be used to support your experience throughout this access to your account & for other purposes as in our "}
                            <a href={"/privacy-policy.html"}>{"privacy policy."}</a>
                          </p>
                          {" "}
                        </div>
                        {" "}
                        {" "}
                        {" "}
                        <div className={"checkout-login-btn signup-form-btn"}>
                          {" "}
                          <button type={"submit"} className={"btn-default btn-accent"}>{"Register"}</button>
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
