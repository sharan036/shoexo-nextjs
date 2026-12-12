import HomeLowerSections from '../components/HomeLowerSections';
import ProductGrid from '../components/ProductGrid';
import AnimatedFeatured from '../components/AnimatedFeatured';
import AnimatedCategories from '../components/AnimatedCategories';
import AnimatedHero from '../components/AnimatedHero';
// Converted from the supplied Shoexo HTML template. Original classes and content retained.
export default function ViewIndex() {
  return (
    <>
      <AnimatedHero />
      <div className="our-category">
        <div className="container">
          <AnimatedCategories />
        </div>
      </div>
      <AnimatedFeatured />
      <div className={"intro-video dark-section"}>
        {" "}
        <div className={"container-fluid"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              {" "}
              <div className={"intro-video-content-box"}>
                {" "}
                {" "}
                <div className={"intro-video-bg-video"}>
                  {" "}
                  {" "}
                  {" "}
                  <video autoPlay muted playsInline loop id={"introvideo"}>
                    <source src={"/videos/shoexo-intro-video.mp4"} type={"video/mp4"} />
                  </video>
                  {" "}
                  {" "}
                  {" "}
                  {" "}
                  {" "}
                </div>
                {" "}
                {" "}
                {" "}
                <div className={"video-play-button"} data-cursor-text={"Play"}>
                  {" "}
                  <a href={"/videos/shoexo-intro-video.mp4"} className={"popup-video"}>
                    {" "}
                    <span className={"bg-effect"}>
                      <i className={"fa-solid fa-play"}></i>
                    </span>
                    {" "}
                  </a>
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
      <HomeLowerSections>
        <ProductGrid ids={[5,6,7,8]} columns={4} />
      </HomeLowerSections>
    </>
  );
}
