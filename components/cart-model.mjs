import { products } from './product-data.mjs';
export const CART_KEY = 'shoexo-cart-v1';
export const money = n => '₹' + n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
export const lineKey = (id,size='') => `${id}:${size}`;
const validSize = value => typeof value === 'string' && /^UK (?:[3-9]|10)$/.test(value) ? value : '';
export function normalizeCart(raw) {
  const map=new Map();
  for(const item of Array.isArray(raw)?raw:[]) {
    if(!item || !products.some(p=>p.id===item.id) || !Number.isInteger(item.quantity) || item.quantity<1) continue;
    const size=validSize(item.size), key=lineKey(item.id,size);
    map.set(key,{id:item.id,size,quantity:Math.min(99,(map.get(key)?.quantity||0)+item.quantity)});
  }
  return [...map.values()];
}
export function changeCart(items, action) {
  const cart=normalizeCart(items);
  if(action.type==='clear') return [];
  if(action.type==='add') return normalizeCart([...cart,{id:action.id,size:action.size,quantity:action.quantity??1}]);
  if(action.type==='remove') return cart.filter(item=>lineKey(item.id,item.size)!==action.key);
  if(action.type==='quantity' && Number.isInteger(action.quantity)) return normalizeCart(cart.map(item=>lineKey(item.id,item.size)===action.key?{...item,quantity:action.quantity}:item));
  return cart;
}
export function summarizeCart(items) {
  const lines=normalizeCart(items).map(item=>({...item,key:lineKey(item.id,item.size),product:products.find(p=>p.id===item.id)}));
  return {lines,count:lines.reduce((n,l)=>n+l.quantity,0),subtotal:lines.reduce((n,l)=>n+l.quantity*l.product.price,0)};
}
