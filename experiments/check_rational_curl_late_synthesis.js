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


function rgcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function rat(a,b){const g=rgcd(a,b);return b>0n?[a/g,b/g]:[-a/g,-b/g];}
function radd([a,b],[c,d]){return rat(a*d+b*c,b*d);}
const rneg=([a,b])=>[-a,b];
const rsub=(a,b)=>radd(a,rneg(b)),sc=([a,b],c)=>rat(a*c,b),
 rdiv=([a,b],[c,d])=>rat(a*d,b*c);
const rows=[[97,75,90,62],[171,160,248,243],[226,225,57,32],[131,89,213,201]].map(a=>a.map(BigInt));
const f=x=>x*x*x, q=(x,y)=>x*x+x*y+y*y;
const lev=([x,y,X,Y])=>f(x)-f(y)-f(X)+f(Y);
A.equal(new Set(rows.flat()).size,16);
for(const R of rows)A.equal(lev(R),126n);
function mu([x,y,X,Y],[u,v,U,V]){
 return [[y,x],[X,Y]].flatMap(([b,d])=>[[u,v],[V,U]].map(([a,c])=>rat((a-d)*(b-c),q(a,c)*q(b,d)))).reduce(radd,[0n,1n]);
}
const [E,Ep,F,Fp]=rows, u=rsub(mu(E,F),mu(E,Fp)), v=rsub(mu(Ep,Fp),mu(Ep,F)),
 omega=radd(rat(62n,59n),rat(21n,58n));
A.ok(v[0]!==0n);
for(const p of [11743n,1987n]){A.equal(v[1]%p,0n);A.ok(v[0]%p!==0n);}
function R1(x){return rsub(rdiv(v,rsub(x,u)),omega);}
function R2(x){return rsub(rdiv(sc(v,60n),radd(rsub(x,u),v)),omega);}
let good1=0,good2=0;
for(let s=1n;s<=4096n;s++){
 const phi=radd(u,sc(v,s));
 const S1=radd(R1(phi),omega),S2=radd(R2(phi),omega);
 A.deepEqual(S1,rat(1n,s));A.deepEqual(S2,rat(60n,s+1n));
 if(S1[1]===1n)good1++;
 if(S2[1]===1n)good2++;
}
A.equal(good1,1);A.equal(good2,11);
console.log(JSON.stringify({movingActualOldPrime:59,privateCompanionUnitSlopes:[11743,1987],movingScalars:4096,reciprocalMatches:good1,divisorTiltMatches:good2}));

let evenPowerPoleChecks=0;
for(let d=2;d<=7;d++)for(let x=-60;x<=60;x++)for(let y=1;y<=90;y++){
 if(g(x,y)!==1||x+y===0)continue;
 const a=BigInt(x),b=BigInt(y),den=(a+b)**BigInt(d);
 // R=1/(1+X)^d, homogeneous resultant unit at all old primes.
 const R=rat(b**BigInt(d),den);
 const s=radd(R,omega);
 A.ok(s[1]!==1n);
 evenPowerPoleChecks++;
}
console.log(JSON.stringify({nativeP59TamePeriodSquarefree:58,staticTiltPowerChecks:evenPowerPoleChecks}));
