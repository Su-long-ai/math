#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict"), f=x=>x*x*x+x;
const E0=[2,3,1,6,12,13,4,9], qs=[131,151], Z=[44,1], K=["265195779546610113","9892280637852344566496774624899809043049304990165124820000000000000038","14838420956778516849745161937349713564573957485247687230000000000000126","19784561275704689132993549249799618086098609980330249640000000000000083","24730701594630861416241936562249522607623262475412812050000000055289245"].map(BigInt);
const mod=(x,q)=>(x%q+q)%q;
const key=(x,q)=>Math.min(mod(x,q),mod(-x,q));
const sta=qs.map(q=>({R:new Set(E0.map(x=>key(x,q))),F:new Set(E0.map(x=>key(f(x),q)))}));
for(const x of sta)A(x.R.size===8&&x.F.size===8&&!x.R.has(0)&&!x.F.has(0));
const X=[...E0];
for(let x=1;x<80&&X.length<28;x++)if(qs.every((q,i)=>key(x,q)&&key(f(x),q)&&!sta[i].R.has(key(x,q))&&!sta[i].F.has(key(f(x),q)))){
  X.push(x);qs.forEach((q,i)=>{sta[i].R.add(key(x,q));sta[i].F.add(key(f(x),q));});
}
const pow=(x,t,q)=>{let z=1;for(x=mod(x,q);t;t>>=1,x=mod(x*x,q))if(t&1)z=mod(z*x,q);return z;};
const rho=qs.map(q=>Array.from({length:q},(_,x)=>{
 let a=1,b=1;
 for(const r0 of K){const r=Number(r0%BigInt(q));a=mod(a*(r+x),q);b=mod(b*(r-x),q);}
 return a&&b?mod(a*pow(b,q-2,q),q):0;
}));
const eps=[1,-1,-1,1,-1,1,1,-1], phases=(E,i)=>{
 const q=qs[i], V=[0,2,4,6].map(k=>f(E[k])-f(E[k+1]));
 if(V.some(g=>!key(g,q))||new Set(V.map(g=>key(g,q))).size!==4)return 0;
 const [a,b,c,d]=V.map(g=>rho[i][mod(g,q)]);
 return a&&b&&c&&d?mod(a*d*pow(mod(b*c,q),q-2,q),q):0;
};
const prof=E=>[0,2,4,6].map(k=>Math.abs(f(E[k])-f(E[k+1]))).sort((a,b)=>a-b).join("/");
const p0=prof(E0);
A(phases(E0,0)===Z[0]&&phases(E0,1)===Z[1]);
const idx=(s,t)=>(s===1?2:0)+(t===1?1:0), B=Array.from({length:4},()=>new Map());
for(const x of X)for(const y of X)if(x!==y)for(const s of [-1,1])for(const t of [-1,1]){
 const M=B[idx(s,t)],g=s*f(x)+t*f(y);
 if(!M.has(g))M.set(g,[]);M.get(g).push([x,y]);
}
const I=[0,1,2,3,4,5,6,7];
let cuts=0,single=0,max=0;
for(let mask=0;mask<256;mask++){
 const b=I.filter(i=>mask&(1<<i)), c=I.filter(i=>!(mask&(1<<i)));
 if(b.length!==4)continue;
 const T=-b.reduce((s,i)=>s+eps[i]*f(E0[i]),0);
 let survivors=0;
 for(const x of X)for(const y of X)if(x!==y){
   const r=T-eps[c[0]]*f(x)-eps[c[1]]*f(y);
   for(const [a,d] of B[idx(eps[c[2]],eps[c[3]])].get(r)||[]){
    const E=E0.slice();[x,y,a,d].forEach((v,j)=>E[c[j]]=v);
    if(new Set(E).size!==8)continue;
    A.equal(E.reduce((s,v,i)=>s+eps[i]*f(v),0),0);
    if(phases(E,0)!==Z[0])continue;
    if(phases(E,1)!==Z[1]){if(prof(E)!==p0)single++;continue;}
    A.equal(prof(E),p0);++survivors;
   }
 }
 A(survivors>0);max=Math.max(max,survivors);cuts++;
}
A.equal(cuts,70);A(single>0);
console.log("two real fixed-phase prime marks decode the same exact profile at all",cuts,"four-root cuts; q131 alone keeps",single,"different-profile fills; max pair-fills",max,"stock",X.length);
