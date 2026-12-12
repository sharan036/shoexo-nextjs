'use client';

import { useState, useMemo, useEffect } from 'react';
import ProductGrid from '../components/ProductGrid';
import { products } from '../components/product-data.mjs';
import { shopCategories, maxCatalogPrice, selectProducts } from '../components/shop-catalog.mjs';

const priceLabel = n => '₹' + n.toLocaleString('en-IN');
import { demoSizes, demoBrands, demoMaterials } from '../components/demo-data.mjs';

function Arrow() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function FilterIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M7 12h10m-7 5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>;
}

export default function ViewProducts() {
  const [categories, setCategories] = useState([]);
  const [sizes,setSizes]=useState([]),[brands,setBrands]=useState([]),[materials,setMaterials]=useState([]);
  const toggle=(setter,value)=>setter(old=>old.includes(value)?old.filter(x=>x!==value):[...old,value]);
  const [query, setQuery] = useState('');
  useEffect(() => { setQuery(new URLSearchParams(window.location.search).get('q') || ''); }, []);
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice);
  const [sort, setSort] = useState('default');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const results = useMemo(() => selectProducts({ categories, query, maxPrice, sort, sizes, brands, materials }), [categories, query, maxPrice, sort, sizes, brands, materials]);
  const activeCount = sizes.length + brands.length + materials.length + categories.length + Number(maxPrice < maxCatalogPrice) + Number(!!query.trim());
  const clear = () => { setCategories([]); setSizes([]); setBrands([]); setMaterials([]); setQuery(''); setMaxPrice(maxCatalogPrice); setSort('default'); };
  const toggleCategory = name => setCategories(old => old.includes(name) ? old.filter(x => x !== name) : [...old,name]);

  return (
    <main className="shoexo-shop" id="main-content">
      <section className="shoexo-shop-hero" aria-labelledby="shop-title">
        <div className="container shoexo-shop-hero-grid">
          <div className="shoexo-shop-intro">
            <nav className="shoexo-shop-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Products</span></nav>
            <div className="section-title">
              <span className="section-sub-title">Walk Better, Live Better Daily</span>
              <h1 id="shop-title">Our Products<span>Find your perfect pair.</span></h1>
              <p>Explore premium footwear for everyday style, comfort and every occasion.</p>
            </div>
            <a className="shoexo-shop-hero-cta" href="#shop-catalog">Explore Collection <Arrow /></a>
          </div>
          <div className="shoexo-shop-hero-art" aria-hidden="true">
            <div className="shoexo-shop-halo"/>
            <img src="/images/animated-hero/product-8.webp" alt="" className="shoexo-shop-shoe shoexo-shop-shoe-back" />
            <img src="/images/animated-hero/product-3.webp" alt="" className="shoexo-shop-shoe shoexo-shop-shoe-front" />
            <span className="shoexo-shop-art-label">THE FOOTWEAR COLLECTION</span>
          </div>
        </div>
      </section>
      <div className="container shoexo-shop-content" id="shop-catalog">
        <section aria-labelledby="shop-category-title" className="shoexo-shop-categories">
          <div className="shoexo-shop-heading">
            <div><span className="shoexo-shop-kicker">Shop By Category</span><h2 id="shop-category-title">Find your style</h2></div>
            <span>{products.length} styles to explore</span>
          </div>
          <div className="shoexo-shop-category-grid">
            {shopCategories.map((category,index) => {
              const selected = index === 0 ? !categories.length : categories.includes(category.name);
              return <button type="button" key={category.name} aria-pressed={selected} className="shoexo-shop-category" style={{ '--shop-tint': category.tint, '--shop-index': index }} onClick={() => index === 0 ? setCategories([]) : toggleCategory(category.name)}>
                <img src={`/images/animated-hero/product-${category.image}.webp`} alt="" loading="lazy" decoding="async"/>
                <span>{category.name}</span>
                <small>{category.ids.length}</small>
              </button>;
            })}
          </div>
        </section>
        <section className="shoexo-shop-layout" aria-labelledby="shop-results-title">
          <div className="shoexo-shop-results-top">
            <div className="shoexo-shop-heading shoexo-shop-results-heading">
              <div><span className="shoexo-shop-kicker">The Collection</span><h2 id="shop-results-title">Shop our shoes</h2></div>
              <p role="status" aria-live="polite">Showing {results.length} of {products.length} products</p>
            </div>
            <div className="shoexo-shop-toolbar">
              <label className="shoexo-shop-search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.6"/><path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg><input aria-label="Search products" type="search" placeholder="Search shoes..." value={query} onChange={e => setQuery(e.target.value)}/></label>
              <label className="shoexo-shop-sort"><span>Sort by</span><select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="default">Default sorting</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A–Z</option><option value="discount">Biggest discount</option></select></label>
              <button type="button" className="shoexo-shop-filter-toggle" aria-expanded={filtersOpen} aria-controls="shop-filters" onClick={() => setFiltersOpen(v => !v)}><FilterIcon /> Filters{activeCount ? ` (${activeCount})` : ''}</button>
            </div>
            {activeCount > 0 && <div className="shoexo-shop-active" aria-label="Active filters">
              {categories.map(name => <button key={name} onClick={() => toggleCategory(name)} type="button">{name} <span aria-hidden="true">×</span></button>)}
              {[[sizes,setSizes],[brands,setBrands],[materials,setMaterials]].flatMap(([values,setter])=>values.map(value=><button key={value} type="button" onClick={()=>toggle(setter,value)}>{value} <span aria-hidden="true">×</span></button>))}
              {maxPrice < maxCatalogPrice && <button type="button" onClick={() => setMaxPrice(maxCatalogPrice)}>Up to {priceLabel(maxPrice)} <span aria-hidden="true">×</span></button>}
              {query.trim() && <button type="button" onClick={() => setQuery('')}>Search: {query} <span aria-hidden="true">×</span></button>}
              <button type="button" onClick={clear}>Clear All</button>
            </div>}
          </div>
          <aside className="shoexo-shop-filter" id="shop-filters" aria-label="Product filters" data-open={filtersOpen} data-lenis-prevent>
            <div className="shoexo-shop-filter-head"><h2><FilterIcon /> Filter By</h2><button type="button" onClick={clear}>Clear All</button></div>
            <div className="shoexo-shop-filter-body">
              <fieldset><legend>Categories</legend>
                {shopCategories.slice(1).map(category => <label className="shoexo-shop-check" key={category.name}><input type="checkbox" checked={categories.includes(category.name)} onChange={() => toggleCategory(category.name)}/><span>{category.name}</span><small>{category.ids.length}</small></label>)}
              </fieldset>
              <fieldset><legend>Price range</legend>
                <div className="shoexo-shop-price-label"><span>₹0</span><strong>{priceLabel(maxPrice)}</strong></div>
                <input className="shoexo-shop-range" type="range" min="0" max={maxCatalogPrice} step="1" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} aria-label="Maximum price"/>
              </fieldset>
              <p className="shoexo-demo-caption">Demo inventory · sample stock and brands</p>
              {[['Size (UK)',demoSizes,sizes,setSizes],['Brands',demoBrands,brands,setBrands],['Material',demoMaterials,materials,setMaterials]].map(([label,options,selected,setter])=><fieldset key={label}><legend>{label}</legend>{options.map(option=><label className="shoexo-shop-check" key={option}><input type="checkbox" checked={selected.includes(option)} onChange={()=>toggle(setter,option)}/><span>{option}</span></label>)}</fieldset>)}

              <button className="shoexo-shop-apply" type="button" onClick={() => setFiltersOpen(false)}>Show {results.length} products <Arrow /></button>
            </div>
          </aside>
          <div className="shoexo-shop-results">
            {results.length ? <ProductGrid ids={results.map(p => p.id)} columns={3} /> : <div className="shoexo-shop-empty"><h3>No matching shoes</h3><p>Try a different search or reset your filters.</p><button type="button" onClick={clear}>Clear filters <Arrow /></button></div>}
            <p className="shoexo-shop-end">{results.length > 0 ? 'You’ve explored all matching products.' : 'Explore the full collection by clearing filters.'}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
