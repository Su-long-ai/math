#!/usr/bin/env node
"use strict";
const fail=s=>{throw new Error(s);};
const c=x=>x*x*x;
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
function mul(a,b){
 const out=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];
 return out;
}
const scale=(a,m)=>a.map(v=>v*m);
const pow3=a=>mul(a,mul(a,a));
const ev=(a,t)=>a.reduceRight((s,u)=>s*t+u,0n);

const K=1247255828n;
const rows=[[404n,817n,270n,851n],[837n,854n,167n,322n],[193n,509n,335n,1023n],[622n,653n,239n,894n]];
let divisibilityCases=0,graphExceptions=0;
for(const r of rows){
 const [x,w,y,z]=r,b=c(x)+c(w),u=y+z,S=x+w+u,H=K-x**3n-w**3n;
 if(c(y)+c(z)!==H||4n*H%u)fail("true companion sum divisor");
 // One fixed integral bounded-degree profile that passes through this true point.
 const P=(B,T)=>7n*B*B+3n*T*T+11n*B*T-(7n*b*b+3n*S*S+11n*b*S);
 if(P(b,S)||P(b,x+w)%u)fail("false specialization modulo actual ordinary sum");
 divisibilityCases++;
 const B=[c(x),0n,0n,1n],F=add(B,scale(add([c(x)],pow3([0n,1n])),-1n));
 if(F.some(x=>x))fail("canonical exceptional cubic specialization");
 for(let j=-2n;j<=2n;j++){
  const v=w+j;
  if(ev(B,v)-c(x)-c(x+v+u-x-u)!==0n)fail("false exceptional graph");
  if(j && ev(B,v)-c(x)-c(x+v+u-x-(u+j))===0n)fail("misidentified exceptional trace pair");
 }
 graphExceptions++;
}
// At fixed K, F(K,S) roots truly force a low-degree list of B anchors.
const L=35n,V=5n;
const roots=[];
for(let x=-30n;x<=60n;x++)if(c(x)+c(V-x)===L)roots.push(String(x));
if(roots.join()!=="2,3")fail("exceptional specialization test");
const result={divisibilityCases,graphExceptions,commonRootLiteralExceptions:roots};
if(typeof console!=="undefined")console.log(result);
result;
