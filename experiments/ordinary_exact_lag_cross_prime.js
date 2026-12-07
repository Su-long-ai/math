#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(a,p)=>((a%p)+p)%p;
const f=x=>x**3+2*x*x+x, A=Array.from({length:13},(_,i)=>1+i+(i%4)**2).filter((x,i,R)=>i===R.indexOf(x)), M=Math.max(...A);
const bank=[5,7,11,13], rows=new Map(), le=new Map();
for(const x of A)for(const y of A)for(const u of A)for(const v of A){
 const C=f(x)-f(y)-f(u)+f(v), G=f(x)-f(y), h=x-y-u+v;
 if(!rows.has(C))rows.set(C,new Map());if(G!==0&&!rows.get(C).has(G))rows.get(C).set(G,h);
 if(C!==0){if(!le.has(C))le.set(C,new Map());const R=le.get(C);R.set(h,(R.get(h)||0)+1);}
}
let exact=0;for(const v of le.values())for(const n of v.values())exact+=n*n;
let exams=0, bins=0, removed=0;
for(const m of [1,2,5,15]) {
 let A0=0,B0=0, maxDiv=0;
 for(const [t,v] of le)if(t%m===0)maxDiv=Math.max(maxDiv,bank.filter(p=>t%p===0).length);
 for(const p of bank)for(const [t,v] of le)if(t%m===0&&t%p===0){
    const R=new Float64Array(p);let total=0,E=0;
    for(const [h,n] of v){R[mod(h,p)]+=n;total+=n;E+=n*n;}
    const col=R.reduce((s,n)=>s+n*n,0);A0+=col;
    assert.ok(col<=(1+Math.floor(4*M/p))*E);
    let rhs=0;for(let s=1;s<p;++s){let x=0,y=0;for(let a=0;a<p;++a){
       x+=R[a]*Math.cos(2*Math.PI*s*a/p);y+=R[a]*Math.sin(2*Math.PI*s*a/p);
    }rhs+=(x*x+y*y)/p;}
    assert.ok(Math.abs(rhs-col+total*total/p)<1e-8);++exams;
   }
 assert.ok(A0<=maxDiv*(1+Math.floor(4*M/bank[0]))*exact);
}
for(const p of bank)for(const N of rows.values()){
 const bins0=Array.from({length:p},()=>[]);
 for(const [G,h] of N)bins0[mod(G,p)].push(h);
 for(const H of bins0){
   if(H.length<2)continue;++bins;
   const kept=[...new Set(H)], cnt=new Map();for(const h of H)cnt.set(h,(cnt.get(h)||0)+1);
   let bad=0;for(const n of cnt.values())bad+=n*(n-1);
   const loss=H.length*(H.length-1)-kept.length*(kept.length-1);
   assert.ok(loss<=H.length*bad);removed+=loss;
   for(const h of kept){const D=kept.map(x=>h-x);assert.equal(new Set(D).size,D.length);}
 }
}
console.log('cross-prime ordinary exact mark PASS:',exams,'true (p,t) bins;',bins,'old injective bins;',removed,'repeat-h incident edges.');
