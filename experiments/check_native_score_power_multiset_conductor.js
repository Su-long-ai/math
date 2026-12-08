#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const modulo=(x,p)=>((x%p)+p)%p;
function bag(a,p) {return a.map(x=>String(modulo(x,p))).sort().join(",");}
function sums(a,j){return a.reduce((t,x)=>t+x**BigInt(j),0n);}
function val(x,p){let v=0; if(!x)return 100;while(x%p===0n){x/=p;v++;}return v;}
function f(x,k){return BigInt(x**3+k*x);}
let checks=0,lossSaturated=0;let seed=27631;
const rand=k=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%k;};
for(const p of [2n,3n,5n,7n,11n])for(let d=2;d<=4;d++)for(let j=1;j<=4;j++){
 const step=p**BigInt(j),off=3n;
 for(let run=0;run<100;run++){
  const a=Array.from({length:d},()=>off+step*BigInt(rand(60)));
  const b=Array.from({length:d-1},()=>off+step*BigInt(rand(60)));
  b.push(sums(a,1)-sums(b,1));
  const e=Math.min(40,...Array.from({length:d-1},(_,i)=>val(sums(a,i+2)-sums(b,i+2),p)));
  const factorial=d===4?24n:d===3?6n:2n,ep=Math.max(0,e-val(factorial,p));
  const match=BigInt(Math.ceil(ep/d));
  assert.equal(bag(a,p**match),bag(b,p**match));checks++;
  if(bag(a,p**(match+1n))!==bag(b,p**(match+1n)))lossSaturated++;
 }
}
let originals=0,originalChecks=0;
for(const k of [0,1,3]){
 const A=Array.from({length:14},(_,i)=>i+1), R=new Map();
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  if(new Set([a,b,c,d]).size!==4)continue;
  const t=f(a,k)+f(b,k)-f(c,k)-f(d,k);
  if(!t)continue;
  if(!R.has(t))R.set(t,[]);
  R.get(t).push([a,b,c,d]);
 }
 for(const rows of R.values())for(const e of rows)for(const z of rows){
  if(new Set(e.concat(z)).size!==8)continue;
  const a=[e[0],e[1],z[2],z[3]].map(x=>f(x,k)),b=[z[0],z[1],e[2],e[3]].map(x=>f(x,k));
  assert.equal(sums(a,1),sums(b,1));originals++;
  for(const p of [2n,3n,5n,7n,11n]){
   const e=Math.min(...[2,3,4].map(j=>val(sums(a,j)-sums(b,j),p)));
   if(e<=val(24n,p))continue;
   const ep=e-val(24n,p),match=BigInt(Math.ceil(ep/4));
   assert.equal(bag(a,p**match),bag(b,p**match));originalChecks++;
  }
 }
}
assert(checks&&originals&&originalChecks);
console.log(JSON.stringify({checks,lossSaturated,originals,originalChecks},null,2));