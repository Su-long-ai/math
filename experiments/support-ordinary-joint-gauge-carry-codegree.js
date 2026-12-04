#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=53, m=a=>(a%p+p)%p;
function inv(a){a=m(a);assert(a);let x=1;for(let h=p-2;h;h>>=1,a=a*a%p)if(h&1)x=x*a%p;return x;}
const j0=6,P=x=>m(x*x-j0*x);
const W=(x,z,c,d)=>{const h=m(c*(x+z)+d);return h?m((P(x)-P(z))*inv(h)):null;};
let cases=0, matches=0;
for(const c of [1,5,17,52])for(const d of [0,1,7,8,21,31,40,49,51,52])if(m(d+c*j0))for(let x=1;x<p;x+=3)for(let xx=x+1;xx<p;xx+=3){
 const bins=Array.from({length:p},()=>[]);
 for(let z=1;z<p;z++){const v=W(x,z,c,d),vv=W(xx,z,c,d);
   if(v===null||vv===null)continue;const w=m(v-vv);bins[w].push(z);matches++;
 }
 assert(bins.every(list=>list.length<=2));cases++;
}
for(const mode of ['linear','quadratic']){
 const c=mode==='linear'?5:0,d=mode==='linear'?m(-c*j0):11,
    xx=[4,9], zz=[12,18,23,31,37], dL=1, dR=m(d-dL);
 const carry=x=>mode==='linear'?m(x*inv(c)+13):m(P(x)*inv(d)+13);
 for(const x of xx)for(const z of zz){
  const S=m(c*(x+z)+d);
  if(!S||!m(carry(x)-carry(z)))continue;
  const u=m(c*x+dL),v=m(c*z+dR),A=m(x*dR+x*u),B=m(-z*dL-z*v);
  assert.equal(m(u+v),S);assert.equal(m(A+B),m((x-z)*S));
  assert.equal(m(carry(x)-carry(z)),W(x,z,c,d));
 }
}

const R=Array.from({length:p-1},(_,i)=>i+1).filter(x=>x!==j0&&x<m(j0-x));
const pts=R.map(x=>({x,A:m(x*x*x+2*x*x+1)}));
let pairlabels=0, exlabels=0;
function labels(U,V){const dx=m(U.x-V.x), da=m(U.A-V.A), a=m(P(U.x)-P(V.x));
 if(!dx||!da||!a)return null;const S=m(a*inv(da));return [S,m(dx*S)];}
for(let i=0;i<pts.length;i++)for(let j2=i+1;j2<pts.length;j2++){
 const a=pts[i],b=pts[j2],bins=new Map;
 for(const Z of pts){const L=labels(a,Z),R=labels(b,Z);if(!L||!R)continue;
  const h=m(L[0]-R[0]),t=m(L[1]-R[1]),key=h+':'+t;
  if(!bins.has(key))bins.set(key,[]);bins.get(key).push(Z);
 }
 let exc=0;
 for(const [key,ls] of bins){const [h,t]=key.split(':').map(Number),c=m(h*inv(a.x-b.x)),
 d=m((t-b.x*h)*inv(a.x-b.x)-c*a.x);pairlabels++;
 if(c&&m(d+c*j0))assert(ls.length<=2);
 else {
  exc++; exlabels++;
  for(const z of ls)assert.equal(z.A,c?m(a.A+(z.x-a.x)*inv(c)):m(a.A+(P(z.x)-P(a.x))*inv(d)));
 }
 }
 assert(exc<=2);
}
console.log(JSON.stringify({prime:p,j0,genericCases:cases,genericComparisons:matches,pairlabels,exlabels,exceptionalShapes:['affine','quadratic']}));
