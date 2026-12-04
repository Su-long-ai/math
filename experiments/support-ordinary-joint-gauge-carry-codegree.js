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
console.log(JSON.stringify({prime:p,j0,genericCases:cases,genericComparisons:matches,exceptionalShapes:['affine','quadratic']}));
