#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const S=-46584, X=[[2,4,36],[9,71,74],[11,54,59],[15,17,38]], Y=[1,5,37,3,46];
const f=x=>x*x*x;
for(const [a,b,c] of X)assert.equal(f(a)+f(b)-f(c),S);
assert.equal(f(Y[0])+f(Y[1])+f(Y[2])-f(Y[3])-f(Y[4]),S);
for(const p of [257,503,1013]) {
 assert(p%3===2);
 const m=x=>(x%p+p)%p, root=X.map(([, ,c])=>m(-f(c)));
 const dif=[];for(let i=0;i<root.length;i++)for(let j=0;j<root.length;j++)if(i!==j)dif.push(m(root[i]-root[j]));
 assert.equal(new Set(dif).size,12);
 const chi=new Int8Array(p).fill(-1);chi[0]=0;for(let a=1;a<p;a++)chi[m(a*a)]=1;
 const C=Array.from({length:p},(_,s)=>root.reduce((a,b)=>a*chi[m(s-b)],1));
 const L=C.reduce((a,b)=>a+b*b,0), corr=[];
 assert.equal(L,p-4);
 let diag=0,cut=0;
 for(let t=0;t<p;t++){
  let z=0,d=0;
  for(let s=0;s<p;s++){const a=C[s]*C[m(s+t)];z+=a;d+=a*a;}
  corr.push(z);diag+=d;if(t!==0)cut+=z*z-d;
 }
 const mass=corr.reduce((a,b)=>a+b*b,0);
 assert.equal(diag,L*L);assert.equal(corr[0]*corr[0],L*L);
 assert.equal(cut,mass-2*L*L+L);
 assert.equal(new Set(Array.from({length:p},(_,a)=>m(f(a)))).size,p);
 console.log(JSON.stringify({p,S,roots:root,mass,center:L*L,equal_endpoint_score:diag,
                             intersection:L,cut,cutOverP15:cut/p**1.5}));
}
console.log('PASS actual overlapping subtotal resonance, literal shifted score centers and both exact completion subtractions');
