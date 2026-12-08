#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
let rawChecks=0,monthly=0,nonzero=0;
for(const [a,b,d,X] of [[1n,0n,0n,1n],[1n,0n,0n,3000n],[1n,0n,0n,40n],[2n,7n,13n,400n],[1n,-500n,19000n,30n]]){
const n=14;
const D=Array.from({length:n},(_,i)=>X+BigInt(X===1n?i:i*i+2*i));
const W=D[D.length-1]-X;
const f=x=>a*x*x*x+b*x*x+d*x;
const slope=3n*a*X*X+2n*b*X+d;
const abs=x=>x<0n?-x:x;
const err=D.reduce((m,x)=>{const e=abs(f(x)-f(X)-slope*(x-X));return e>m?e:m;},0n);
const A=new Map();
for(const x of D)for(const y of D)for(const u of D)for(const v of D){
 const z=f(x)+f(y)+f(u)+f(v),r=x+y+u+v;
 let F=A.get(z);if(!F)A.set(z,F=new Map());F.set(r,(F.get(r)||0)+1);
}
let counts=new Map(), all=0;
for(const F of A.values())for(const [a,m] of F)for(const [b,n] of F){
 const h=a-b;
 assert(abs(h)*abs(slope)<=8n*err);
 counts.set(h,(counts.get(h)||0)+m*n);
 rawChecks++; if(h)nonzero++;
 all+=m*n;
}
assert([...counts.values()].every(x=>x<=counts.get(0n)));
assert(all<=counts.size*counts.get(0n));monthly++;
}
assert(rawChecks&&monthly&&nonzero);
console.log(JSON.stringify({rawChecks,monthly,nonzero},null,2));