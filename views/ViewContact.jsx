// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewContact() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Contact Us"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Contact Us"}</li>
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
      <div className={"page-contact-us"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"contact-us-box"}>
                {" "}
                {" "}
                <div className={"contact-us-content-box"}>
                  {" "}
                  {" "}
                  <div className={"section-title"}>
                    {" "}
                    <span className={"section-sub-title wow fadeInUp"}>{"Contact Us"}</span>
                    {" "}
                    <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Get in touch with Us"}</h2>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"contact-us-info-item-list"}>
                    {" "}
                    {" "}
                    <div className={"contact-us-info-item wow fadeInUp"} data-wow-delay={"0.2s"}>
                      {" "}
                      <div className={"icon-box"}>
                        {" "}
                        <img src={"/images/icon-location-white.svg"} alt={""} />
                        {" "}
                      </div>
                      {" "}
                      <div className={"contact-us-info-item-content"}>
                        {" "}
                        <h3>{"Address"}</h3>
                        {" "}
                        <p>{"245 Oxford Street, Marylebone, London W1D 2HX, UK"}</p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"contact-us-info-item wow fadeInUp"} data-wow-delay={"0.4s"}>
                      {" "}
                      <div className={"icon-box"}>
                        {" "}
                        <img src={"/images/icon-mail-white.svg"} alt={""} />
                        {" "}
                      </div>
                      {" "}
                      <div className={"contact-us-info-item-content"}>
                        {" "}
                        <h3>{"Email Address"}</h3>
                        {" "}
                        <p>
                          <a href={"mailto:info@domain.com"}>{"info@domain.com"}</a>
                        </p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"contact-us-info-item wow fadeInUp"} data-wow-delay={"0.6s"}>
                      {" "}
                      <div className={"icon-box"}>
                        {" "}
                        <img src={"/images/icon-phone-white.svg"} alt={""} />
                        {" "}
                      </div>
                      {" "}
                      <div className={"contact-us-info-item-content"}>
                        {" "}
                        <h3>{"Phone Number"}</h3>
                        {" "}
                        <p>
                          <a href={"tel:123456789"}>{"123-456-789"}</a>
                        </p>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    {" "}
                    <div className={"contact-us-info-item wow fadeInUp"} data-wow-delay={"0.8s"}>
                      {" "}
                      <div className={"icon-box"}>
                        {" "}
                        <img src={"/images/icon-clock-white.svg"} alt={""} />
                        {" "}
                      </div>
                      {" "}
                      <div className={"contact-us-info-item-content"}>
                        {" "}
                        <h3>{"Opening Hours"}</h3>
                        {" "}
                        <p>{"Mon - Sat: 9 AM - 7 PM | Sun: 10 AM - 5 PM"}</p>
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
                {" "}
                <div className={"contact-us-form"}>
                  {" "}
                  {" "}
                  <div className={"section-title"}>
                    {" "}
                    <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Do You Have Any Questions?"}</h2>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"contact-form wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    <form id={"contactForm"} action={"#"} method={"POST"} data-toggle={"validator"}>
                      {" "}
                      <div className={"row"}>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"First name"}</label>
                          {" "}
                          <input type={"text"} name={"fname"} className={"form-control"} id={"fname"} placeholder={"Enter name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"Last name"}</label>
                          {" "}
                          <input type={"text"} name={"lname"} className={"form-control"} id={"lname"} placeholder={"Enter name"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"Email address"}</label>
                          {" "}
                          <input type={"email"} name={"email"} className={"form-control"} id={"email"} placeholder={"Enter e-mail"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-md-6"}>
                          {" "}
                          <label>{"Phone number"}</label>
                          {" "}
                          <input type={"text"} name={"phone"} className={"form-control"} id={"phone"} placeholder={"Enter number"} required />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"form-group col-md-12"}>
                          {" "}
                          <label>{"Message"}</label>
                          {" "}
                          <textarea name={"message"} className={"form-control"} id={"message"} rows={5} placeholder={"Write message here..."} />
                          {" "}
                          <div className={"help-block with-errors"}></div>
                          {" "}
                        </div>
                        {" "}
                        <div className={"contact-form-btn col-md-12"}>
                          {" "}
                          <button type={"submit"} className={"btn-default"}>
                            <span>{"Submit Message"}</span>
                          </button>
                          {" "}
                          <div id={"msgSubmit"} className={"h4 d-none mb-0"}></div>
                          {" "}
                        </div>
                        {" "}
                      </div>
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
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      <div className={"google-map"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row section-row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"section-title section-title-center"}>
                {" "}
                <span className={"section-sub-title wow fadeInUp"}>{"Visit Our Location"}</span>
                {" "}
                <h2 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Visit Our Footwear Store Today"}</h2>
                {" "}
              </div>
              {" "}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"google-map-iframe wow fadeInUp"} data-wow-delay={"0.2s"}>
                {" "}
                <iframe src={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3512.278209478427!2d-0.12231632580492868!3d51.503019584494716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sLondon%20Eye!5e0!3m2!1sen!2sin!4v1776256795824!5m2!1sen!2sin"} width={"600"} height={"600"} style={{border: 0}} allowFullScreen loading={"lazy"} referrerPolicy={"no-referrer-when-downgrade"}></iframe>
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
