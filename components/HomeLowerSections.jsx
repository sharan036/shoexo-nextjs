'use client';

import { useEffect, useRef, useState } from 'react';

const benefits = [
  ['Premium Quality','Crafted from premium materials for lasting comfort.','/products','#eee7de'],
  ['Fast Delivery','Explore our shipping and delivery policy.','/delivery-policy','#e0edf2'],
  ['Easy Returns','Read our return and exchange policy.','/refund-return','#e5eee5'],
  ['Secure Payments','Learn how your information is handled.','/privacy-policy','#f1e3e1'],
];
const campaigns = ['RUN YOUR OWN WAY','STYLE THAT MOVES YOU','CHIC LOOKS ALL DAY LONG'];
const reviewers = [
  ['Emily Carter','Fashion Enthusiast'],
  ['Aarav Sharma','Digital Marketing Specialist'],
  ['Neha Verma','Operations Manager'],
  ['Arjun Malhotra','Business Consultant'],
  ['Arjun Mehta','Software Engineer'],
];
const reviewCopy = ['Comfortable cushioning and a clean design for everyday walks.','A versatile pair that works well with casual outfits.','Lightweight footwear with a neat, understated finish.','A classic look that pairs nicely with office wear.','An easy everyday style with a comfortable fit.'];
const articles = [
  ['Everyday Style','Walking Shoes That Deliver Ultimate Everyday Comfort'],
  ['Workwear','Office Footwear Styles For Professional Everyday Wear'],
  ['Fashion Trends','Step Into Style With Trending Footwear Collections'],
];
const offerEnd = new Date(2027, 6, 30, 23, 59, 59);
function remaining(now) {
  const seconds = Math.max(0, Math.floor((offerEnd.getTime() - now) / 1000));
  return [Math.floor(seconds/86400), Math.floor(seconds/3600)%24, Math.floor(seconds/60)%60, seconds%60];
}
function Arrow({ reverse = false }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={reverse ? {transform:'rotate(180deg)'} : undefined}><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function Heading({ id, kicker, title, href, link }) {
  return <div className="shoexo-story-heading" data-story-reveal="0">
    <div className="section-title"><span className="section-sub-title">{kicker}</span><h2 id={id}>{title}</h2></div>
    {href && <a href={href} className="shoexo-story-link">{link}<span className="shoexo-story-arrow"><Arrow/></span></a>}
  </div>;
}
function Countdown() {
  const [time,setTime] = useState(null);
  useEffect(() => {
    const update=()=>setTime(remaining(Date.now()));
    update();
    const timer=setInterval(update,1000);
    return()=>clearInterval(timer);
  },[]);
  const ended=time?.every(n=>n===0);
  return <>
    <div className="shoexo-story-countdown" role="group" aria-label="Time remaining until 30 July 2027">
      {['Days','Hrs','Min','Sec'].map((label,i)=><div key={label}><strong>{time ? String(time[i]).padStart(2,'0') : '—'}</strong><span>{label}</span></div>)}
    </div>
    <p className="shoexo-story-deadline">{ended?'Offer countdown ended':'Offer ends 30 July 2027'}</p>
    <a href="/products" className="shoexo-story-cta">{ended?'Explore Collection':'Shop Now'}<Arrow/></a>
  </>;
}
function Reviews() {
  const rail=useRef(null);
  const [position,setPosition]=useState({start:true,end:false});
  useEffect(()=>{
    const el=rail.current;
    if(!el)return;
    const update=()=>setPosition({start:el.scrollLeft<=3,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-3});
    update();
    el.addEventListener('scroll',update,{passive:true});
    const resize=new ResizeObserver(update);
    resize.observe(el);
    return()=>{el.removeEventListener('scroll',update);resize.disconnect();};
  },[]);
  function move(dir) {
    const el=rail.current;
    if(!el)return;
    const width=el.firstElementChild?.getBoundingClientRect().width||el.clientWidth;
    const gap=parseFloat(getComputedStyle(el).columnGap)||0;
    el.scrollBy({left:dir*(width+gap),behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <section className="shoexo-story-section" aria-labelledby="story-review-title">
    <Heading id="story-review-title" kicker="Customer Review" title="Footwear Experiences" href="/testimonials" link="View All Reviews"/>
    <div className="shoexo-story-review-panel" data-story-reveal="0">
      <div className="shoexo-story-review-toolbar">
        <div className="shoexo-story-google"><img src="/images/icon-google.svg" alt="" width="40" height="40"/><div><span className="shoexo-story-stars" aria-label="5 out of 5 stars">★★★★★</span><p>Sample customer feedback</p><small>Illustrative reviews for this demo</small></div></div>
        <div className="shoexo-story-review-controls"><button type="button" className="shoexo-story-arrow" disabled={position.start} onClick={()=>move(-1)} aria-label="Previous review" aria-controls="shoexo-review-rail"><Arrow reverse/></button><button type="button" className="shoexo-story-arrow" disabled={position.end} onClick={()=>move(1)} aria-label="Next review" aria-controls="shoexo-review-rail"><Arrow/></button></div>
      </div>
      <div id="shoexo-review-rail" className="shoexo-story-review-rail" ref={rail} tabIndex={0} role="region" aria-label="Customer review carousel" data-lenis-prevent>
        {reviewers.map(([name,role],i)=><article key={name} className="shoexo-story-review-card"><span className="shoexo-story-quote" aria-hidden="true">“</span><span className="shoexo-story-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>{reviewCopy[i]}</blockquote><div className="shoexo-story-author"><img src={`/images/author-${i+1}.jpg`} alt="" loading="lazy" width="48" height="48"/><div><h3>{name}</h3><p>{role}</p></div></div></article>)}
      </div>
      <div className="shoexo-story-review-bottom"><span>Swipe or use the arrows to explore</span><a href="/testimonials">Read more reviews <Arrow/></a></div>
    </div>
    <div className="shoexo-story-brands" data-story-reveal="1" aria-label="Partner logos">
      {[1,2,3,4,5].map(i=><a href="/products" key={i} aria-label={`Explore collection ${i}`}><img src={`/images/company-logo-image-${i}.svg`} alt="" loading="lazy"/></a>)}
    </div>
  </section>;
}
export default function HomeLowerSections({children}) {
  const root=useRef(null);
  useEffect(()=>{
    const el=root.current;
    if(!el||!('IntersectionObserver' in window))return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(reduced.matches)return;
    const running=new Set();
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        observer.unobserve(entry.target);
        if(reduced.matches||!entry.target.animate)continue;
        const animation=entry.target.animate([{opacity:0,transform:'translateY(24px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:750,delay:Number(entry.target.dataset.storyReveal||0)*75,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
        running.add(animation);
        animation.finished.catch(()=>{}).finally(()=>running.delete(animation));
      }
    },{threshold:.12});
    el.querySelectorAll('[data-story-reveal]').forEach(item=>observer.observe(item));
    const onChange=()=>{if(reduced.matches){observer.disconnect();running.forEach(a=>a.cancel());}};
    reduced.addEventListener('change',onChange);
    return()=>{observer.disconnect();reduced.removeEventListener('change',onChange);running.forEach(a=>a.cancel());};
  },[]);
  return <div ref={root} className="shoexo-home-story">
    <div className="container">
      <section className="shoexo-story-section" aria-labelledby="story-benefit-title">
        <Heading id="story-benefit-title" kicker="Why Choose Us" title="Why Customers Love Shopping With Us"/>
        <div className="shoexo-story-benefits">
          {benefits.map(([name,description,href,tint],i)=><div key={name} data-story-reveal={i}><a href={href} className="shoexo-story-benefit" style={{'--story-tint':tint}}><span className="shoexo-story-benefit-icon"><img src={`/images/icon-why-choose-us-item-${i+1}.svg`} alt="" loading="lazy"/></span><h3>{name}</h3><p>{description}</p><span className="shoexo-story-arrow"><Arrow/></span></a></div>)}
        </div>
        <div className="shoexo-story-campaigns">
          {campaigns.map((title,i)=><div key={title} data-story-reveal={i}><a href="/products" className="shoexo-story-campaign"><img src={`/images/why-choose-highlighted-item-image-${i+1}.jpg`} alt="" loading="lazy"/><div className="shoexo-story-campaign-copy"><span>Explore Collection</span><h3>{title}</h3><span className="shoexo-story-arrow"><Arrow/></span></div></a></div>)}
        </div>
      </section>
      <section className="shoexo-story-section" aria-labelledby="story-rated-title">
        <Heading id="story-rated-title" kicker="Best Rated Product" title="Shop Our Best Rated Shoes Today" href="/products" link="View All Products"/>
        {children}
      </section>
      <section className="shoexo-story-section" aria-labelledby="story-offer-title">
        <div className="shoexo-story-offer" data-story-reveal="0">
          <div className="shoexo-story-offer-copy"><span className="section-sub-title">Limited Time Offer</span><h2 id="story-offer-title">Save Big Before The Offer Ends</h2><p>Don't miss your chance to save on premium footwear. Shop stylish sneakers, boots and loafers at exclusive prices before this limited-time offer ends.</p><Countdown/></div>
          <figure className="shoexo-story-offer-image"><img src="/images/limited-offer-image.jpg" alt="Featured footwear collection" loading="lazy"/></figure>
        </div>
      </section>
      <Reviews/>
      <section className="shoexo-story-section" aria-labelledby="story-blog-title">
        <Heading id="story-blog-title" kicker="Latest Blog" title="Read Our Latest Fashion Blogs" href="/blog" link="View All Blogs"/>
        <div className="shoexo-story-blogs">{articles.map(([label,title],i)=><div key={title} data-story-reveal={i}><article className="shoexo-story-blog"><a className="shoexo-story-blog-image" href="/blog-single" aria-label={title}><img src={`/images/post-${i+1}.jpg`} alt="" loading="lazy"/></a><div className="shoexo-story-blog-copy"><span>{label}</span><h3><a href="/blog-single">{title}</a></h3><a href="/blog-single" className="shoexo-story-link" aria-label={`Read more: ${title}`}>Read More<span className="shoexo-story-arrow"><Arrow/></span></a></div></article></div>)}</div>
      </section>
    </div>
  </div>;
}
