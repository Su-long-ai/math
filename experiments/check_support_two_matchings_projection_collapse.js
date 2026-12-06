#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];};
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const power=(a,n)=>n<0?power([a[1],a[0]],-n):Q(a[0]**BigInt(n),a[1]**BigInt(n));
const ratio=mul(mul(power(Q(-1n,3n),2),power(Q(4n,3n),2)),mul(power(Q(1n,6n),4),power(Q(-1n,3n),-11)));
assert(ratio[0]===-27n&&ratio[1]===1n); // c^4 (nu^2/((g-t)/Z))^2/6^4 / (ab)^11.
let all=0, native=0;
for(const p of [7,11,13,17,23,29]){
 const md=x=>(x%p+p)%p;
 for(const k of [0,4])for(const t of [0,1,3]){
  const f=x=>md(x*x*x+k*x),M=new Map;
  for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(x!==y){
   const g=md(f(x)-f(y));if(!M.has(g))M.set(g,[]);M.get(g).push([x,y,md(x-y)]);
  }
  let count=0;
  for(const [g,A] of M){
   if(!g || !md(g-t))continue;
   for(const [x,y,j] of A)for(const [u,v,h] of M.get(md(g-t))??[]){
    const Z=md(j*h);
    if(md(g*(g-t)-Z*(Z*Z+Z+1)))continue;
    const r=md(x-u),s=md(y-v),W=md(r*s),b=md(f(x)-f(u));
    if(!W||!b||!md(b-t)||md(b*(b-t)-W*(W*W+2*W+1)))continue;
    assert(md(f(x)-f(u)-f(y)+f(v))===t);
    assert(count<100*p);count++;
   }
  }
  all+=count;if(t===0)native+=count;
 }
}
assert(all>0 && native>0);
console.log('Symbolic constant −27 verified; '+all+' simultaneous finite raw records, '+native+' at genuine native t=0.');
console.log('These finite-field cases are geometric regression, not an asymptotic supply of simultaneous curves.');
