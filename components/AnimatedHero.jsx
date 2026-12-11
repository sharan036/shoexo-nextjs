'use client';
import { useEffect, useRef, useState } from 'react';
import { slides } from './hero-data.mjs';
import { mountHero } from './hero-motion.mjs';

export default function AnimatedHero() {
  const root = useRef(null);
  const [headline, setHeadline] = useState(slides[0].label);
  useEffect(() => mountHero(root.current, setHeadline), []);
  const headlineWords = headline.split(' ');
  const headlineEnd = headlineWords.pop();
  const initial = slides[0];
  return (
    <section ref={root} className="shoe-hero" aria-label="Featured footwear" style={{'--hero-a':initial.bgA,'--hero-b':initial.bgB,'--hero-deep':initial.bgDeep,'--hero-glow':initial.glow,'--hero-ink':initial.ink}}>
      <div className="container shoe-hero-grid">
        <div className="hero-content shoe-hero-copy">
          <div className="section-title">
            <span className="section-sub-title">Walk Better, Live Better Daily</span>
            <h1>{headlineWords.join(' ')} <span>{headlineEnd}</span></h1>
            <p>Step into confidence with premium footwear crafted for quality timeless style. Explore versatile designs.</p>
          </div>
          <div className="hero-content-btn shoe-hero-cta">
            <a href="/products.html" className="btn-default">Explore Collection</a>
            <div className="shoe-hero-offer"><strong>75% OFF</strong><span>Limited Offer</span></div>
          </div>
        </div>
        <div className="shoe-hero-picker" role="region" aria-roledescription="carousel" aria-label="Footwear selector" tabIndex={0} data-lenis-prevent-wheel>
          <div className="shoe-hero-art">
            <div className="shoe-hero-word-wrap" aria-hidden="true">
              {slides.map((s,i) => <div key={s.id} className="shoe-hero-word" data-word={i} hidden={i!==0} style={{'--word-scale':Math.min(1, 13/s.label.length)}}>{s.label.split(' ').map((word,w) => <span key={w} className="shoe-hero-word-mask">{Array.from(word).map((ch,j)=><span key={j} className="shoe-hero-letter">{ch}</span>)}</span>)}</div>)}
            </div>
            <div className="shoe-hero-shadow" aria-hidden="true" />
            <div className="shoe-hero-perspective"><div className="shoe-hero-float">
              {slides.map((s,i) => <div key={s.id} className="shoe-hero-layer" data-shoe={i} hidden={i!==0}><img src={s.image} alt={s.name} draggable={false} fetchPriority={i===0?'high':'auto'} /></div>)}
            </div></div>
          </div>
          <div className="shoe-hero-selector">
            <button type="button" className="shoe-hero-arrow" data-prev aria-label="Previous footwear" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg></button>
            <div className="shoe-hero-rail"><div className="shoe-hero-track">
              <div className="shoe-hero-pill" aria-hidden="true"><span className="shoe-hero-glyph"/><span className="shoe-hero-select-label">Select</span></div>
              {slides.map((s,i)=><button key={s.id} type="button" className="shoe-hero-thumb" data-thumb={i} aria-label={s.name} aria-pressed={i===0} title={s.name}><span className="shoe-hero-disc"><img src={s.image} alt="" draggable={false} /></span></button>)}
            </div></div>
            <button type="button" className="shoe-hero-arrow" data-next aria-label="Next footwear"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg></button>
          </div>
          <span className="shoe-hero-sr" role="status" aria-live="polite">{initial.name}</span>
        </div>
      </div>
    </section>
  );
}
