#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
function g(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function div(n,d){return d!==0&&n%d===0;}
const T=59*58,H=390;
let cells=0,split=0,quad=0,poly=0,tilt=0;
for(let y=1;y<=H;y++)for(let x=-H;x<=H;x++)if(g(x,y)===1){
 cells++;
 if(x&&x+y){
  const B=x*(x+y);
  A.equal(div(T*y*y,B),div(T,B));
  if(div(T,B)){split++;A.ok(div(T,x)&&div(T,x+y));}
 }
 const Q=x*x-2*y*y;
 A.ok(Q!==0);
 A.equal(div(T*y*y,Q),div(T,Q));
 if(div(T,Q))quad++;
 A.equal(div(T*x*x,y*y),div(T,y*y));
 if(div(T,y*y))poly++;
 if(x===1){A.ok(div(T*y,x));tilt++;}
}
A.equal(tilt,H);A.ok(split&&quad&&poly);
const actualPhi=[2022664646795926129675711n,47240273077852473939952018569n];
const d=actualPhi[0]*(actualPhi[0]+actualPhi[1]);
A.ok(BigInt(T)*actualPhi[1]**2n%d!==0n);
console.log(JSON.stringify({primitivePairs:cells,actualOldT:T,splitMatches:split,quadraticNormMatches:quad,polynomialMatches:poly,unboundedTiltExamples:tilt,actualC4SplitForecastRejected:true}));
