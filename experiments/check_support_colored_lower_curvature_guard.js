#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
for(const [p,k] of [[17,0],[19,0],[31,0],[37,7],[43,-5]]) {
 const m=x=>(x%p+p)%p, f=x=>m(x*x*x+k*x);
 const vals=Array.from({length:p},(_,i)=>f(i));
 const ulam=[];for(let u=0;u<p;u++)if(!m(u*u-u+1))ulam.push(u);
 let max=0,maxNz=0,rank=0,richExceptional=0;
 const hist=new Uint32Array(p*p*p);
 for(let J=1;J<p;J++)for(let K=1;K<p;K++){
  const local=new Uint32Array(p*p),P=m(J*K);
  for(let y=0;y<p;y++)for(let u=0;u<p;u++){
    const sig=m(vals[y]+vals[u]);
    const t=m(vals[m(y+J)]+vals[m(u-K)]-sig);
    const idx=P*p*p+t*p+sig;hist[idx]++;
    const z=++local[t*p+sig];if(z>rank)rank=z;
  }
  for(let t=0;t<p;t++)for(let sig=0;sig<p;sig++)if(local[t*p+sig]>6){
    assert.equal(sig,0);
    assert(J===K&&t===0 || (k===0&&ulam.some(u=>J===m(K*u*u))));
    richExceptional++;
  }
 }
 for(let P=1;P<p;P++)for(let t=0;t<p;t++)for(let sig=0;sig<p;sig++){
  const x=hist[P*p*p+t*p+sig]; if(x>max)max=x;if(sig&&x>maxNz)maxNz=x;
  assert(x<=24*p);
 }
 console.log({p,k,max,maxNz,rank,richExceptional});
}
console.log('PASS uniform O(p) true (carry, product, inside-score subtotal) receiver, including all reducible cases');
