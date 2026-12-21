import { products } from './product-data.mjs';

// Fictional fixture data for the Shoexo website demonstration only.
const inventory = [
  ['SoleCraft','Canvas',6,[7,12,8,0]],
  ['StepEase','Synthetic',5,[8,14,11,5]],
  ['FlexWalk','Mesh',6,[5,18,24,9,3]],
  ['StepEase','Synthetic',3,[6,9,0,4]],
  ['UrbanStride','Leather',6,[0,2,1,0]],
  ['UrbanStride','Suede',6,[6,10,15,8,3]],
  ['SoleCraft','Synthetic',4,[3,8,7,0]],
  ['StreetPulse','Canvas',6,[5,11,6,2]],
  ['StreetPulse','Canvas',6,[0,3,0,1]],
];
export const demoCatalog = products.map((product,index)=>{
  const [brand,material,first,counts]=inventory[index];
  const stock=Object.fromEntries(counts.map((count,i)=>['UK '+(first+i),count]));
  return {...product,sku:'SHX-'+String(product.id).padStart(3,'0'),brand,material,stock,units:counts.reduce((a,b)=>a+b,0)};
});
export const demoSizes = Array.from({length:8},(_,i)=>'UK '+(i+3));
export const demoBrands = [...new Set(demoCatalog.map(p=>p.brand))].sort();
export const demoMaterials = [...new Set(demoCatalog.map(p=>p.material))].sort();
export const demoStock = (id,size) => demoCatalog.find(p=>p.id===id)?.stock[size] ?? 0;

// Seven fictional days of orders; the dashboard derives totals from these records.
const orderFixtures = [
  ['06 Dec','Aarav S.','Delivered',[[3,2],[2,1]]],
  ['06 Dec','Meera K.','Delivered',[[1,1],[7,1]]],
  ['07 Dec','Rohan M.','Delivered',[[6,2]]],
  ['07 Dec','Ananya V.','Delivered',[[2,2],[4,1]]],
  ['08 Dec','Kabir P.','Delivered',[[8,2],[9,1]]],
  ['08 Dec','Ishita R.','Delivered',[[3,1],[1,2]]],
  ['09 Dec','Neha D.','Shipped',[[5,1],[6,1]]],
  ['09 Dec','Vikram J.','Shipped',[[3,3]]],
  ['10 Dec','Diya B.','Shipped',[[7,2],[2,1]]],
  ['10 Dec','Arjun N.','Processing',[[8,1],[1,1],[4,1]]],
  ['11 Dec','Kavya T.','Processing',[[3,2],[6,1]]],
  ['11 Dec','Aditya G.','Processing',[[9,1],[2,3]]],
  ['12 Dec','Riya S.','New',[[1,1],[3,1]]],
  ['12 Dec','Dev M.','New',[[6,2],[8,1]]],
];
// Deterministic synthetic sales history for a larger established-store showcase.
const dailyVolumes=[238,312,275,386,341,294,184];
const names=['Aarav S.','Meera K.','Rohan M.','Ananya V.','Kabir P.','Ishita R.','Neha D.','Vikram J.','Diya B.','Arjun N.','Kavya T.','Aditya G.','Riya S.','Dev M.','Priya A.','Rahul B.','Simran K.','Nikhil R.'];
const history=dailyVolumes.flatMap((volume,day)=>Array.from({length:volume},(_,i)=>{
  const seed=day*997+i*37;
  const first=1+seed%9;
  const items=[[first,1+(seed%11===0?1:0)]];
  if(seed%5<2)items.push([1+(first+seed%7)%9,1]);
  const status=day<4?'Delivered':day<6?(i%7===0?'Shipped':'Delivered'):i%5===0?'Processing':i%3===0?'Shipped':'Delivered';
  return [String(day+6).padStart(2,'0')+' Dec',names[(i+day*3)%names.length],status,items];
}));
const recentDate=label=>{const day=Number(label.split(' ')[0]);const date=new Date();date.setDate(date.getDate()-(12-day));return date.toLocaleDateString('en-GB',{day:'2-digit',month:'short'});};
export const demoOrders=[...history,...orderFixtures].sort((a,b)=>a[0].localeCompare(b[0])).map(([date,customer,status,items],index)=>{
  const lines=items.map(([id,quantity])=>({id,quantity,product:products.find(p=>p.id===id)}));
  return {id:'SHX-'+(1041+index),date:recentDate(date),customer,status,payment:['UPI','Card','Cash on delivery'][index%3],lines,total:lines.reduce((n,l)=>n+l.product.price*l.quantity,0)};
});
export function demoMetrics(orders=demoOrders,catalog=demoCatalog){
  const revenue=orders.reduce((n,o)=>n+o.total,0);
  const units=orders.reduce((n,o)=>n+o.lines.reduce((a,l)=>a+l.quantity,0),0);
  const days=[...new Set(orders.map(o=>o.date))].sort((a,b)=>{const now=new Date();const stamp=s=>{const d=new Date(s+' '+now.getFullYear());if(d>now)d.setFullYear(d.getFullYear()-1);return d.getTime();};return stamp(a)-stamp(b);}); const daily=days.map(day=>({day,total:orders.filter(o=>o.date===day).reduce((n,o)=>n+o.total,0)}));
  const popular=catalog.map(p=>({...p,sold:orders.reduce((n,o)=>n+o.lines.filter(l=>l.id===p.id).reduce((a,l)=>a+l.quantity,0),0)})).sort((a,b)=>b.sold-a.sold);
  return {revenue,units,average:orders.length?revenue/orders.length:0,daily,popular,low:catalog.filter(p=>p.units<=5)};
}
export const demoCustomer={fname:'Riya',lname:'Sharma',company:'',country:'India',city:'Ahmedabad',district:'Ahmedabad',address:'24 Demo Market Road',pincode:'380009',phone:'00000 00000',email:'riya.sharma@example.com'};

// Preserve stable internal IDs and old receipt URLs; expose sequential order numbers.
export function numberedOrders(saved){
 const base=1041+demoOrders.length;
 return saved.map((order,index)=>({...order,orderNumber:'SHX-'+(base+index)}));
}
export function nextOrderNumber(saved){return 'SHX-'+(1041+demoOrders.length+saved.length);}

export function availableInventory(orders){return demoCatalog.map(p=>{const stock={...p.stock};for(const o of orders){if(!o.createdAt)continue;for(const l of o.lines){if(l.id!==p.id)continue;const size=l.size&&Object.hasOwn(stock,l.size)?l.size:Object.keys(stock).find(k=>stock[k]>0);if(size)stock[size]=Math.max(0,stock[size]-l.quantity);}}return {...p,stock,units:Object.values(stock).reduce((a,b)=>a+b,0)};});}
