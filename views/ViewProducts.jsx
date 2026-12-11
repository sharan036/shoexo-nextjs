// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewProducts() {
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
                <h1 className={"text-anime-style-3"} data-cursor={"-opaque"}>{"Our Products"}</h1>
                {" "}
                <nav className={"wow fadeInUp"}>
                  {" "}
                  <ol className={"breadcrumb"}>
                    {" "}
                    <li className={"breadcrumb-item"}>
                      <a href={"/index.html"}>{"Home"}</a>
                    </li>
                    {" "}
                    <li className={"breadcrumb-item active"} aria-current={"page"}>{"Products"}</li>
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
      <div className={"page-products"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-xl-3 col-lg-4"}>
              {" "}
              {" "}
              <div className={"page-single-sidebar"}>
                {" "}
                {" "}
                <div className={"product-category-filter-header wow fadeInUp"}>
                  {" "}
                  <div className={"product-category-filter-title"}>
                    {" "}
                    <img src={"/images/icon-filter.svg"} alt={""} />
                    {" "}
                    <h2>{"Filter By"}</h2>
                    {" "}
                  </div>
                  {" "}
                  <div className={"product-category-filter-clear-btn"}>
                    {" "}
                    <a href={"#"}>{"Clear All"}</a>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"product-category-item-list"}>
                  {" "}
                  {" "}
                  <div className={"product-category-item wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    <h2 className={"product-category-item-title"}>{"Categories"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Running_Shoes"} name={"Categories"} value={"Running_Shoes"} />
                        {" "}
                        <label htmlFor={"Running_Shoes"}>{"Running Shoes"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Casual_shoes"} name={"Categories"} value={"Casual_shoes"} />
                        {" "}
                        <label htmlFor={"Casual_shoes"}>{"Casual Shoes"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Sneakers"} name={"Categories"} value={"Sneakers"} />
                        {" "}
                        <label htmlFor={"Sneakers"}>{"Sneakers"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Slides"} name={"Categories"} value={"Slides"} />
                        {" "}
                        <label htmlFor={"Slides"}>{"Slides"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Sandals"} name={"Categories"} value={"Sandals"} />
                        {" "}
                        <label htmlFor={"Sandals"}>{"Sandals"}</label>
                        {" "}
                      </li>
                      {" "}
                    </ul>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-category-item wow fadeInUp"} data-wow-delay={"0.4s"}>
                    {" "}
                    <h2 className={"product-category-item-title"}>{"Size (UK)"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UK_3"} name={"Size"} value={"UK_3"} />
                        {" "}
                        <label htmlFor={"UK_3"}>{"UK 3"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UK_4"} name={"Size"} value={"UK_4"} />
                        {" "}
                        <label htmlFor={"UK_4"}>{"UK 4"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UK_5"} name={"Size"} value={"UK_5"} />
                        {" "}
                        <label htmlFor={"UK_5"}>{"UK 5"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UK_6"} name={"Size"} value={"UK_6"} />
                        {" "}
                        <label htmlFor={"UK_6"}>{"UK 6"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UK_7"} name={"Size"} value={"UK_7"} />
                        {" "}
                        <label htmlFor={"UK_7"}>{"UK 7"}</label>
                        {" "}
                      </li>
                      {" "}
                    </ul>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-category-item wow fadeInUp"} data-wow-delay={"0.4s"}>
                    {" "}
                    <h2 className={"product-category-item-title"}>{"Brands"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"SoleCraft"} name={"Brand"} value={"SoleCraft"} />
                        {" "}
                        <label htmlFor={"SoleCraft"}>{"SoleCraft"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"UrbanStride"} name={"Brand"} value={"UrbanStride"} />
                        {" "}
                        <label htmlFor={"UrbanStride"}>{"UrbanStride"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"StepEase"} name={"Brand"} value={"StepEase"} />
                        {" "}
                        <label htmlFor={"StepEase"}>{"StepEase"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"FlexWalk"} name={"Brand"} value={"FlexWalk"} />
                        {" "}
                        <label htmlFor={"FlexWalk"}>{"FlexWalk"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"StreetPulse"} name={"Brand"} value={"StreetPulse"} />
                        {" "}
                        <label htmlFor={"StreetPulse"}>{"StreetPulse"}</label>
                        {" "}
                      </li>
                      {" "}
                    </ul>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-category-item wow fadeInUp"} data-wow-delay={"0.6s"}>
                    {" "}
                    <h2 className={"product-category-item-title"}>{"Material"}</h2>
                    {" "}
                    <ul>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Leather"} name={"Material"} value={"Leather"} />
                        {" "}
                        <label htmlFor={"Leather"}>{"Leather"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Mesh"} name={"Material"} value={"Mesh"} />
                        {" "}
                        <label htmlFor={"Mesh"}>{"Mesh"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Canvas"} name={"Material"} value={"Canvas"} />
                        {" "}
                        <label htmlFor={"Canvas"}>{"Canvas"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Suede"} name={"Material"} value={"Suede"} />
                        {" "}
                        <label htmlFor={"Suede"}>{"Suede"}</label>
                        {" "}
                      </li>
                      {" "}
                      <li>
                        {" "}
                        <input type={"checkbox"} id={"Synthetic"} name={"Material"} value={"Synthetic"} />
                        {" "}
                        <label htmlFor={"Synthetic"}>{"Synthetic"}</label>
                        {" "}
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
              {" "}
            </div>
            {" "}
            <div className={"col-xl-9 col-lg-8"}>
              {" "}
              {" "}
              <div className={"product-item-list-box"}>
                {" "}
                {" "}
                <div className={"product-category-filter-header wow fadeInUp"}>
                  {" "}
                  <div className={"product-category-filter-title"}>
                    {" "}
                    <h2>{"Showing all results"}</h2>
                    {" "}
                  </div>
                  {" "}
                  <div className={"product-category-result-info"}>
                    {" "}
                    <div className={"product-category-result-pagination"}>
                      {" "}
                      <ul>
                        {" "}
                        <li>
                          <a href={"#"}>{"1"}</a>
                        </li>
                        {" "}
                        <li>
                          <a href={"#"}>{"9"}</a>
                        </li>
                        {" "}
                        <li>
                          <a href={"#"}>{"12"}</a>
                        </li>
                        {" "}
                        <li>
                          <a href={"#"}>{"15"}</a>
                        </li>
                        {" "}
                      </ul>
                      {" "}
                    </div>
                    {" "}
                    <div className={"product-category-sorting-list"}>
                      {" "}
                      <select name={"sorting_list"} className={"form-control form-select"} id={"sorting_list"} required defaultValue={""}>
                        <option value={""} disabled>{"Default Sorting"}</option>
                        <option value={"Low_to_High"}>{"Low to High"}</option>
                        <option value={"High_to_Low"}>{"High to Low"}</option>
                        <option value={"Popularity"}>{"Popularity"}</option>
                        <option value={"Best_Sellers"}>{"Best Sellers"}</option>
                        <option value={"Trending"}>{"Trending"}</option>
                        <option value={"Most_Reviewed"}>{"Most Reviewed"}</option>
                      </select>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"product-item-list"}>
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-1.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Floral Print Casual Sneakers"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹850.00 "}
                        <span>{"₹920.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"0.2s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-2.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Beige Comfort Slide Sandals"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹370.00 "}
                        <span>{"₹540.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"0.4s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-3.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Performance Running Shoes"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹1250.00 "}
                        <span>{"₹1500.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"0.6s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-4.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Kids Floral Garden Clogs"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹630.00 "}
                        <span>{"₹850.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"0.8s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-5.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Classic Black Ankle Boots"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹2,499.00 "}
                        <span>{"₹2,699.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"1s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-6.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Premium Casual Sneakers"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹1,899.00 "}
                        <span>{"₹1999.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"1.2s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-7.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Elegant Bow Block Heels"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹1,599.00 "}
                        <span>{"₹1,999.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"1.4s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-8.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Retro Orange Canvas Sneakers"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹1,299.00 "}
                        <span>{"₹1,699.00"}</span>
                      </h3>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {" "}
                  {" "}
                  <div className={"product-item wow fadeInUp"} data-wow-delay={"1.6s"}>
                    {" "}
                    <div className={"product-item-header"}>
                      {" "}
                      <div className={"product-item-image"}>
                        {" "}
                        <a href={"/product-single.html"}>
                          {" "}
                          <figure>
                            {" "}
                            <img src={"/images/product-image-9.jpg"} alt={""} />
                            {" "}
                          </figure>
                          {" "}
                        </a>
                        {" "}
                      </div>
                      {" "}
                      <div className={"product-item-action"}>
                        {" "}
                        <ul>
                          {" "}
                          <li>
                            <a href={"/account-wishlist.html"}>
                              <img src={"/images/icon-wishlist-primary.svg"} alt={""} />
                            </a>
                          </li>
                          {" "}
                          <li>
                            <a href={"#"}>
                              <img src={"/images/icon-preview-primary.svg"} alt={""} />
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
                    </div>
                    {" "}
                    <div className={"product-item-content"}>
                      {" "}
                      <span className={"product-item-rating"}>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                        <i className={"fa-solid fa-star"}></i>
                        {" "}
                      </span>
                      {" "}
                      <h2>
                        <a href={"/product-single.html"}>{"Classic Blue Slip Sneakers"}</a>
                      </h2>
                      {" "}
                      <h3>
                        {"₹1,499.00 "}
                        <span>{"₹1,899.00"}</span>
                      </h3>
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
                <div className={"product-learn-more-btn wow fadeInUp"} data-wow-delay={"0.2s"}>
                  {" "}
                  <a href={"#"} className={"btn-default btn-border"}>{"Load More"}</a>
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
