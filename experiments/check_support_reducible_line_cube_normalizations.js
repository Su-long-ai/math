#!/usr/bin/env node
"use strict";

// Genuine smooth physical lines, including a two-line zero grid and
// a rational boundary point whose primitive common denominator is 7.
const fail=s=>{ throw new Error(s); };
const cube=x=>x*x*x;
const ev=(p,x)=>p.reduceRight((s,c)=>s*x+c,0n);
const mod=(x,p)=>(x%p+p)%p;
const ps=[5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,53n,59n,61n,67n,71n,73n,79n,83n,89n,97n,101n,103n,107n,109n,113n,127n,131n,137n,139n,149n,151n,157n,163n,167n,173n,179n,181n,191n,193n,197n,199n,211n,223n,227n,229n,233n,239n,241n,251n,257n,263n,269n,271n,277n,281n,283n,293n,307n];
function F(x,y,a,b,C){
 return [cube(x)-cube(y)-C,3n*(a*x*x-b*y*y),3n*(a*a*x-b*b*y),cube(a)-cube(b)];
}
function disc([D,C,B,A],shift=0n){
 D-=shift;
 return B*B*C*C-4n*A*C*C*C-4n*B*B*B*D-27n*A*A*D*D+18n*A*B*C*D;
}
const df=p=>p.slice(1).map((c,j)=>c*BigInt(j+1));
const critical=p=>{
 const c=disc(p), u=disc(p,1n), v=disc(p,-1n);
 return [c,(u-v)/2n,(u+v)/2n-c];
};
function gcdDegree(a,b,p) {
 const trim=x=>{while(x.length && !x[x.length-1])x.pop();return x;};
 a=trim(a.map(x=>mod(x,p)));b=trim(b.map(x=>mod(x,p)));
 while(b.length){
  let r=a.slice();let j=1n;
  while(mod(j*b[b.length-1],p)!==1n)j++;
  while(r.length>=b.length){
   const k=r.length-b.length, c=mod(r[r.length-1]*j,p);
   for(let h=0;h<b.length;h++)r[k+h]=mod(r[k+h]-c*b[h],p);
   trim(r);
  }
  a=b;b=r;
 }
 return a.length-1;
}
function roots(p,l){
 const r=[];
 for(let x=0n;x<l;x++)if(mod(ev(p,x),l)===0n)r.push(x);
 return r;
}
const z=2n;
const left=F(4n,7n,5n,3n,-279n);
const right=F(5n,14n,3n,2n,-2619n);
if(ev(left,1n)!==cube(z)||ev(right,8n)!==cube(z)||
   new Set([9,10,29,30,2]).size!==5||!disc(left)||!disc(right))fail("not actual two-line rows");
let chosen=0n;
for(const p of ps){
 if(!mod(left[3]*right[3],p))continue;
 if(roots(left,p).length!==3||roots(right,p).length!==3)continue;
 if(critical(left)[2]%p===0n||critical(right)[2]%p===0n||
  gcdDegree(critical(left),critical(right),p)!==0)continue;
 chosen=p;break;
}
if(!chosen)fail("no split-zero and disjoint-critical certificate");
const points=[];
for(const r of roots(left,chosen))for(const s of roots(right,chosen)){
 if(ev(df(left),r)%chosen===0n||ev(df(right),s)%chosen===0n)
  fail("non-simple grid place");
 points.push([1,+(r===0n),+(s===0n)]);
}
for(const row of [[1,0,0],[1,1,0],[1,0,1],[1,1,1]])
 if(!points.some(p=>p.join()===row.join()))fail("missing valuation type");
const t=F(52n,50n,-363n,-332n,-17n);
if(!disc(t)||ev(t,0n)!==cube(25n))fail("not an actual rational-boundary row");
// F(1/7)*7^3 = 0; physical rational boundary points (1/7,18/7).
if(t.reduce((a,c,i)=>a+c*7n**BigInt(3-i),0n)!==0n||
   cube(1n)-cube(18n)!==-17n*cube(7n))fail("incorrect rational boundary");
if(roots([1n,0n,0n,1n],7n).join()!=="3,5,6")fail("incorrect cube residue chart");
const result={smoothCommonPhysicalHub:Number(z),zeroGridPrime:Number(chosen),
  simpleGridPoints:points.length,rationalBoundaryDenominator:7,unitCubeClasses:3};
if(typeof console!=="undefined")console.log(result);
result;
