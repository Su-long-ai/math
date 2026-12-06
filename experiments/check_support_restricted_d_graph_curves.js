#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
let paths=0,quotients=0,lines=0,exceptions=0;
for(const p of [5,7,11,13])for(const k of [0,1,4]){
 const m=x=>(x%p+p)%p, A=Array.from({length:p},(_,i)=>i), coord=(i,j)=>i*8+j;
 const Q=(a,b)=>m(a*a+a*b+b*b+k);
 const ev=(r,s,t,u)=>m((u-s)*Q(r,t)-(t-r)*Q(s,u));
 const coefficients=(r,s)=>new Map([
  [coord(2,1),1],[coord(1,2),p-1],
  [coord(2,0),m(-s)],[coord(1,1),m(r-s)],[coord(0,2),r],
  [coord(1,0),m(-s*r-s*s-k)],[coord(0,1),m(r*r+k+r*s)],
  [coord(0,0),m(-(r*r+k)*s+r*(s*s+k))]
 ]);
 function divide(P,swap,ell0,ell1){
  const R=new Map;
  for(const [z,v] of P){const i=z>>3,j=z&7;R.set(swap?coord(j,i):z,v);}
  const C=new Map;
  for(let i=3;i>0;i--)for(let j=0;j<=3;j++){
   const v=R.get(coord(i,j))??0;if(!v)continue;
   C.set(swap?coord(j,i-1):coord(i-1,j),v);
   R.set(coord(i,j),0);
   for(const [h,e]of [[j,ell0],[j+1,ell1]])R.set(coord(i-1,h),m((R.get(coord(i-1,h))??0)+e*v));
  }
  if([...R.values()].some(Boolean))return null;
  return JSON.stringify([...C].sort((a,b)=>a[0]-b[0]));
 }
 const results=new Map,allowed=new Map;
 for(const r of A)for(const s of A){if(r===s)continue;const source=r+','+s,P=coefficients(r,s);paths++;
  for(const [swap,ell1]of [[false,0],[true,0],[false,1]])for(const h of A){
    const C=divide(P,swap,h,ell1);
    if(!C)continue;
    if(results.has(C))assert(results.get(C)===source);
    else results.set(C,source);quotients++;
    let hasOpen=false;
    for(const t0 of A){
      const t=swap?t0:m(h+ell1*t0),u=swap?h:t0;
      assert(ev(r,s,t,u)===0);lines++;
      if(t!==r&&u!==s&&t!==u)hasOpen=true;
    }
    if(!hasOpen)continue;
    const key=[swap,ell1,h].join('|');
    if(allowed.has(key))assert(allowed.get(key)===source);
    else allowed.set(key,source);exceptions++;
  }
 }
}
assert(quotients>0&&exceptions>0);
console.log('D-graph source pairs: '+paths+'; normalized conic quotient cases: '+quotients+'; line evaluations: '+lines+'; genuinely open line exceptions: '+exceptions);
