#!/usr/bin/env node
"use strict";
const check=(v,what)=>{if(!v)throw Error(what);};
const q=47, P=23, A=[1,2,3,4,5,7,8,9,10,11,12,13,14,16], K=[22,28,34];
const f=x=>x**3, mod=x=>(x%q+q)%q;
function pow(x,k){let z=1;x=mod(x);while(k){if(k%2)z=z*x%q;k=Math.floor(k/2);x=x*x%q;}return z;}
let g=2;while(new Set(Array.from({length:q-1},(_,i)=>pow(g,i))).size!==q-1)g++;
const log=new Map(Array.from({length:q-1},(_,i)=>[pow(g,i),i]));
check(new Set(A.map(x=>mod(f(x)))).size===A.length,"native raw isolation");
const r=new Map();
for(const x of A)for(const y of A)if(x!==y){
  const d=f(x)-f(y);let c=1,ok=true;
  for(const k of K){
    const u=mod(k+d),v=mod(k-d);if(!u||!v){ok=false;break;}
    c=c*u%q*pow(v,q-2)%q;
  }
  if(ok)r.set(d,{u:c,ell:log.get(c),w:(r.get(d)?.w||0)+1});
}
const L=Math.max(...[...r.values()].map(o=>o.w));
const bins=new Map();
for(const [a,x] of r)for(const [e,y] of r){
  const s=a+e;let bin=bins.get(s);if(!bin){bin=[];bins.set(s,bin);}
  bin.push({pair:[a,e],ell:(x.ell+y.ell)%(q-1),w:x.w*y.w});
}
const phaseHist=Array(q-1).fill(0), privateHist=Array(q-1).fill(0), classes=new Map();
let mass=0, chiprivate=0;
for(const bin of bins.values())for(const x of bin)for(const y of bin){
  const ell=(x.ell-y.ell+q-1)%(q-1),w=x.w*y.w;
  mass+=w;phaseHist[ell]+=w;
  const Rs=[...x.pair,...y.pair].map(x=>mod(x));
  const S=Rs.map(x=>Math.min(x,q-x)).sort((a,b)=>a-b);
  if(S[0]&&new Set(S).size===4){
    chiprivate+=w;privateHist[ell]+=w;
    const k=S.join(",");classes.set(k,(classes.get(k)||0)+w);
  }
}
const Pmode=phaseHist.filter((x,j)=>j%((q-1)/P)===0).reduce((a,b)=>a+b,0);
const cap=24*16*L*A.length**3;
check(Math.max(...classes.values())<=cap,"four native score classes exceptional size");
let maxErr=0, maxPrivate=0, allModes=0, weakModes=0;
for(let k=0;k<q-1;k++){
  const angle=2*Math.PI*k/(q-1);
  let byTraceR=0,byTraceI=0,bySquare=0,pR=0,pI=0;
  for(let j=0;j<q-1;j++){
    byTraceR+=phaseHist[j]*Math.cos(angle*j);
    byTraceI+=phaseHist[j]*Math.sin(angle*j);
    pR+=privateHist[j]*Math.cos(angle*j);pI+=privateHist[j]*Math.sin(angle*j);
  }
  if(k){allModes+=byTraceR;if(k%P===0)weakModes+=byTraceR;}
  if(k)maxPrivate=Math.max(maxPrivate,Math.hypot(pR,pI));
  for(const bin of bins.values()){
    let R=0,I=0;
    for(const u of bin){R+=u.w*Math.cos(angle*u.ell);I+=u.w*Math.sin(angle*u.ell);}
    bySquare+=R*R+I*I;
  }
  check(bySquare>=0,"nonnegative fourth moment");
  maxErr=Math.max(maxErr,Math.abs(byTraceR-bySquare),Math.abs(byTraceI));
  if(k===P)check(Math.abs(Pmode-0.5*(mass+bySquare))<1e-7,"subgroup exact projector");
}
check(maxErr<1e-7 && chiprivate>0,"Fourier exact Fourier/positivity");
const center=Pmode-phaseHist[0]-(P-1)/(q-1)*mass;
check(Math.abs(center-(P/(q-1)*weakModes-allModes/(q-1)))<1e-7,"centered exact-order projector");
console.log(JSON.stringify({q,P,n:A.length,physical:mass,private:chiprivate,
  supportClasses:classes.size,characters:q-1,maxErr,maxPrivate,Pmode,center}));
