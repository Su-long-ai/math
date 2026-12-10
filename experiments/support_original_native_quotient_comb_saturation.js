// Run with Node or V8. The interval and cubes are actual, but are a finite normalization test, not an excess example.
const n=12,p=59,delta=1/20000,j=2,a=p*p-1,pow=p**(j+1), f=x=>x**3;
const mod=(x,m)=>((x%m)+m)%m, c=t=>t===0?1:Math.sin(2*Math.PI*t*delta)/(2*Math.PI*t*delta);
const e=(t,a,d=1)=>Math.cos(2*Math.PI*mod(t*a,d)/d);
const ch=[];for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y)ch.push({d:f(x)-f(y),x,y});
const r=new Map();for(const {d} of ch)r.set(d,(r.get(d)||0)+1);
const B=new Map();for(const [x,rx] of r)for(const [y,ry] of r)B.set(x-y,(B.get(x-y)||0)+rx*ry*c(x)*c(y));
const S=new Map([...B].map(([t,b])=>[t,b*b*c(t)]));
const sum=(iter,fn)=>[...iter].reduce((z,v)=>z+fn(v),0);
const H=sum(S,([t,w])=>t%p===0?w*e(t,a,pow):0);
const H0=sum(S,([t,w])=>t%p===0?w:0);
const comb=sum(Array.from({length:p},(_,b)=>b),b=>sum(S,([t,w])=>w*e(t,a+b*p**j,pow)))/p;
const b0=sum(S,([t,w])=>w*e(t,a,pow));
const sat=sum(S,([t,w])=>w*e(t,a+(p-1)*p**j,pow)), at0=sum(S,([t,w])=>w);
const bins = new Map();for(const u of ch)for(const v of ch){
  const C=u.d-v.d, name=C+':'+mod(u.d,p);
  if(!bins.has(name))bins.set(name,[]);
  bins.get(name).push([u,v]);
}
let physically=0;let witness=null;let signedAndPrivate=0;
for(const rows of bins.values())for(const [u,v] of rows)for(const [x,y] of rows){
  const t=u.d-x.d,C=u.d-v.d; const box=[u,v,x,y];
  const weight=box.reduce((z,o)=>z*c(o.d),1)*c(t);
  physically+=weight*e(t,a,pow);
  if(t&&C%p&&new Set(box.flatMap(o=>[o.x,o.y])).size===8){
    signedAndPrivate+=weight*e(t,a,pow);
    if(!witness && t%p**2!==0)witness={t,C,roots:box.map(o=>[o.x,o.y]),scores:box.map(o=>o.d)};
  }
}
const bdet=11+48,dot1=11+24*2,dot2=-24+24;
if(Math.abs(physically-H)>1e-6||Math.abs(comb-H)>1e-6||!witness||bdet!==p||dot1!==p||dot2!==0||sat<0.99*at0||b0>0.8*at0)throw new Error('regression failed '+JSON.stringify({H,physically,comb,sat,at0,b0,witness}));
const result={H,H0,comb,physically,sat,at0,b0,signedAndPrivate,witness};
if(typeof console!=='undefined')console.log(JSON.stringify(result));
