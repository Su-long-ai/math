#!/usr/bin/env node
const assert=require("node:assert/strict");
let state=20261207;
const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32;};
const C=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
const sub=(x,y)=>[x[0]-y[0],x[1]-y[1]];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const abs=([x,y])=>Math.hypot(x,y);
let checks=0,maxRatio=0;
for(const p of [17,31,67,127,251])for(let i=0;i<400;i++){
 const t=2*Math.PI*rnd(),a=C(0.2+2*rnd(),2*Math.PI*rnd()),b=C(abs(a)*(0.55+0.9*rnd()),2*Math.PI*rnd()),eps=10**(-3+2*rnd());
 let n=0;
 for(let j=0;j<p;j++)if(abs(add(mul(a,C(1,t+2*Math.PI*j/p)),b))<=eps)n++;
 const ratio=n/(1+p*eps/abs(a));maxRatio=Math.max(maxRatio,ratio);assert.ok(ratio<=2);checks++;
}
const primes=[101,103,107,109,113,127,131,137,139];
const grid=primes.map((p,i)=>Array.from({length:p},(_,j)=>C(1,2*Math.PI*j/p+(i+1)/5)));
const det=x=>add(
 sub(mul(x[0],sub(mul(x[4],x[8]),mul(x[5],x[7]))),mul(x[1],sub(mul(x[3],x[8]),mul(x[5],x[6])))),
 mul(x[2],sub(mul(x[3],x[7]),mul(x[4],x[6])))
);
const n=50000,thresholds=[0.01,0.03,0.1,0.3],hist=thresholds.map(()=>0);
for(let it=0;it<n;it++){
 const x=grid.map(g=>g[Math.floor(rnd()*g.length)]),d=abs(det(x));
 for(let j=0;j<hist.length;j++)if(d<=thresholds[j])hist[j]++;
}
assert.ok(hist[0]>0);assert.ok(hist[3]<0.2*n);
console.log("PASS",checks,"rotated circle-arc checks; max grid/count ratio",maxRatio.toFixed(3),"; rainbow determinant diagnostic",hist.join(","),"/",n);
