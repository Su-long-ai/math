#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const cases=[
 {k:0,S:5207040,X:[402,899,-923],R:[[216,248,-272],[264,416,-440]],p:[31,23]},
 {k:1,S:-7902,X:[17,19,-27],R:[[10,54,-55],[2,14,-22]],p:[7,5]},
 {k:1,S:-9270,X:[1,2,-21],R:[[8,23,-28],[81,137,-146]],p:[7,5]}
];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
let total=0;
for(const {k,S,X,R,p} of cases){
 const f=x=>x*x*x+k*x, score=x=>x.reduce((s,v)=>s+f(v),0);
 assert.equal(score(X),S);
 for(let j=0;j<R.length;j++){
   const r=R[j];assert.equal(score(r),S);
   const d=X.map((x,i)=>x-r[i]),g=d.reduce(gcd,0), v=d.map(x=>x/g);
   assert(d.every(x=>x!==0&&x%p[j]===0));
   assert.equal(v.reduce(gcd,0),1);
   const H=Math.ceil(Math.sqrt(6*Math.max(...v.map(Math.abs))))+1;
   const seen=new Map();let n=null;
   for(let x=0;x<=H&&!n;x++)for(let y=0;y<=H&&!n;y++)for(let z=0;z<=H&&!n;z++){
     const u=[x,y,z],a=dot(u,v);
     if(seen.has(a)){
       n=u.map((h,i)=>h-seen.get(a)[i]);
       const c=n.reduce(gcd,0);n=n.map(i=>i/c);
     }else seen.set(a,u);
   }
   assert(n!==null&&n.some(x=>x!==0)&&Math.max(...n.map(Math.abs))<=H);
   assert.equal(dot(n,X),dot(n,r));total++;
 }
}
console.log("PASS:",total,"actual full raw matches imply a genuine short-normal plane through one early reference");
