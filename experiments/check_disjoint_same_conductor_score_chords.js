#!/usr/bin/env node
"use strict";
const assert=require('node:assert/strict');
function divs(d) {
 d=Math.abs(d);assert(d>0);
 const b=new Set();
 for(let k=1;k*k<=d;k++){if(d%k===0){b.add(k);b.add(d/k);}}
 return [...b].filter(k=>k>1).sort((x,y)=>x-y);
}
const md=(x,p)=>(x%p+p)%p;
let total=0,distinct=0,marked=0,power=0,notSame=0,checks=0,harmonic=0;
const examples={};
for(const k of [0,1,3]){
 const n=22,A=Array.from({length:n},(_,i)=>i+1),f=x=>x*x*x+k*x;
 const books=new Map(),pairMass=new Map();
 for(const x of A)for(const y of A)if(x!==y){
  for(const D of divs(f(x)-f(y)))pairMass.set(D,(pairMass.get(D)||0)+1);
 }
 for(const [D,u] of pairMass){
  const m=new Map();
  for(const x of A){const r=md(f(x),D);m.set(r,(m.get(r)||0)+1);}
  let m2=0,h=0,mass=0;
  for(const a of m.values())if(a>=2){m2+=a*(a-1);h+=a**1.25;mass+=a;}
  assert.equal(u,m2);
  assert(h**4<=mass**3*(m2+mass)*(1+1e-12));checks++;
 }
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const t=f(a)+f(b)-f(c)-f(d);if(!t)continue;
  if(!books.has(t))books.set(t,[]);
  books.get(t).push([a,b,c,d]);
 }
 for(const [t,B] of books)for(const e of B)for(const z of B){
  total++;
  if(new Set(e.concat(z)).size!==8)continue;
  distinct++;
  const gaps=[f(e[0])-f(z[0]),f(e[1])-f(z[1]),f(z[2])-f(e[2]),f(z[3])-f(e[3])];
  assert.equal(gaps.reduce((s,a)=>s+a,0),0);
  for(const D of divs(gaps[0])){
   const good=gaps.map(g=>g%D===0);
   if(good.filter(Boolean).length>=3)assert(good.every(Boolean));
   if(!good.every(Boolean))continue;
   marked++;
   for(let p=2;p*p<=D;p++)if(D%(p*p)===0){power++;examples.power??={k,t,D,e,z};break;}
   if(new Set(e.map(x=>md(f(x),D))).size>1){notSame++;examples.multi??={k,t,D,e,z};}
  }
 }
}
assert(marked&&power&&notSame);
console.log(JSON.stringify({total,distinct,marked,power,notSame,checks,examples},null,2));
