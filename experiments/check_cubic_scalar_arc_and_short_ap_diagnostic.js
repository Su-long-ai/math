#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const TAU=2*Math.PI;
const mod=(a,m)=>(a%m+m)%m;
function isPrime(n) {
  if(n<2)return false;
  for(let d=2; d*d<=n; d++)if(n%d===0)return false;
  return true;
}
function nextPrime(n) { while(!isPrime(n))n++; return n; }
function windowMax(sorted,q,K){
  const a=sorted.concat(sorted.map(x=>x+q));
  let j=0,out=0;
  for(let i=0;i<sorted.length;i++){
    if(j<i)j=i;
    while(j<i+sorted.length&&a[j]-a[i]<K)j++;
    out=Math.max(out,j-i);
  }
  return out;
}
let steps=0, markerCases=0, arcEndpointChecks=0; const table=[];
for(const n of [7,9,11]){
 const q=nextPrime(100*n**3), H=200*n**3;
 const cubes=Array.from({length:n},(_,i)=>(i+1)**3);
 const R=new Map();
 for(const x of cubes)for(const y of cubes)for(const z of cubes)for(const w of cubes){
    const d=x+y-z-w; R.set(d,(R.get(d)||0)+1);
 }
 for(const p of [3,5,7,11]){
   const use=[...R].filter(([t])=>t!==0&&t%p===0);
   const lags=use.map(([t])=>t);
   const Sp=use.reduce((s,[t,r])=>s+r,0);
   assert.ok(Sp+(R.get(0)||0)>=n**4/p);
   assert.ok(Math.max(...lags)-Math.min(...lags)<q);
   assert.ok(lags.every(t=>t%q!==0));
   markerCases++;
   const chosen=new Set();
   for(let m=0;m<p;m++){
      const a=m===0?1:Math.round(q*m/p); chosen.add(a);
      assert.ok(a>0&&a<q);
      for(const z of [-0.5,0,0.5]){
         const theta=a/q+z/(q*H);
         assert.ok(Math.abs(theta-m/p)<=2/q);
         assert.ok(use.reduce((s,[t,r])=>s+r*Math.cos(TAU*t*theta),0)>0.5*Sp);
         arcEndpointChecks++;
      }
   }
   assert.equal(chosen.size,p);
 }
 const windows=[1,Math.floor(q/1200),Math.floor(q/120)]; const max=windows.map(()=>0);
 for(let a=1;a<q;a++){
   const sorted=cubes.map(x=>mod(a*x,q)).sort((x,y)=>x-y);
   for(const [i,K] of windows.entries()){
      const r=windowMax(sorted,q,K); max[i]=Math.max(max[i],r);
      if(a<11){
         const naive=Math.max(...sorted.map(s=>sorted.filter(x=>mod(x-s,q)<K).length));
         assert.equal(r,naive);
      }
   }
   steps++;
 }
 assert.equal(max[0],1); table.push({n,q,windows,max});
}
console.log(JSON.stringify({steps,markerCases,arcEndpointChecks,table}));
