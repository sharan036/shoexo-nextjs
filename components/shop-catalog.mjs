import { products } from './product-data.mjs';
import { demoCatalog } from './demo-data.mjs';

// Categories are derived from the existing product names, not inventory claims.
export const shopCategories = [
  { name: 'All Shoes', ids: products.map(p => p.id), tint: '#eae4dc', image: 6 },
  { name: 'Sneakers', ids: [1,6,8,9], tint: '#e8e0dc', image: 1 },
  { name: 'Running Shoes', ids: [3], tint: '#e0edf5', image: 3 },
  { name: 'Casual Shoes', ids: [1,6,8,9], tint: '#e1e7ef', image: 9 },
  { name: 'Slides & Sandals', ids: [2], tint: '#f3e5d7', image: 2 },
  { name: 'Clogs', ids: [4], tint: '#e2eee0', image: 4 },
  { name: 'Boots', ids: [5], tint: '#e3e3e5', image: 5 },
  { name: 'Heels', ids: [7], tint: '#efe0e1', image: 7 },
];
export const maxCatalogPrice = Math.max(...products.map(p => p.price));
export function selectProducts({ categories = [], query = '', maxPrice = maxCatalogPrice, sort = 'default', sizes = [], brands = [], materials = [] } = {}) {
  const term = query.trim().toLowerCase();
  const selected = new Set(shopCategories.filter(c => categories.includes(c.name)).flatMap(c => c.ids));
  const results = demoCatalog.filter(p => (!sizes.length || sizes.some(size => p.stock[size]>0)) && (!brands.length || brands.includes(p.brand)) && (!materials.length || materials.includes(p.material)) && (!categories.length || selected.has(p.id)) && p.price <= maxPrice && p.name.toLowerCase().includes(term));
  if (sort === 'price-asc') results.sort((a,b) => a.price-b.price);
  if (sort === 'price-desc') results.sort((a,b) => b.price-a.price);
  if (sort === 'name') results.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === 'discount') results.sort((a,b) => (1-b.price/b.original)-(1-a.price/a.original));
  return results;
}
