#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const p=30029,t=1681624,height=420;
const raw=[
 [12,148,10,116],[84,217,4,209],[27,207,77,189],[249,295,50,340],
 [164,415,314,351],[1,191,72,170],[130,318,231,273],[104,349,132,341],
 [40,379,288,307],[54,316,160,296],[45,319,111,309],[16,262,184,216]
];
const m=a=>(a%p+p)%p,P=x=>m(x**3);
function exp(a,k){let u=1;for(a=m(a);k;k>>=1,a=m(a*a))if(k&1)u=m(u*a);return u;}
const div=(a,b)=>{assert(m(b));return m(m(a)*exp(m(b),p-2));};
const Q=(x,y)=>m(x*x+x*y+y*y);
assert.equal(t%p,0);
assert(raw.every(([x,w,y,v])=>x**3+w**3-y**3-v**3===t));
const ambient=Array.from({length:height},(_,i)=>i+1);
for(const F of [x=>x,P])assert.equal(new Set(ambient.flatMap(x=>[m(F(x)),m(-F(x))])).size,2*height);
assert.equal(new Set(raw.flat()).size,4*raw.length);
const g=([x,w,y,v])=>m(P(x)-P(y));
assert.equal(new Set(raw.map(g)).size,raw.length);
const N=new Int32Array(p);
for(const x of ambient)for(const y of ambient)if(x!==y)N[m(P(x)-P(y))]++;
function port(x,y,a,b){
 const j=m(x-y),r=m(a-b),rg=m(a-x),sg=m(b-y),G=m(P(x)-P(y)),D=m(P(a)-P(b));
 if([j,r,rg,sg,G,D,m(j-r),m(G-D)].some(x=>!x))return null;
 const u=m((P(a)-P(x))*m(j*j*Q(a,b)-G*r)),v=m(m(j*G)*m(rg*Q(b,y)-sg*Q(a,x)));
 if(!u||!v)return null;
 return {z:div(r*m(G-D),j-r),th:div(u,v),a,b};
}
function choose(center,outer,portTag){
 for(const a of outer.slice(0,2))for(const b of outer.slice(2)){
   const F=port(center[0],center[2+portTag],a,b);if(F)return F;
 }
}
function primeFactors(n){const O=[];for(let z=2;z*z<=n;z++)if(n%z===0){O.push(z);while(n%z===0)n/=z;}if(n>1)O.push(n);return O;}
const f=primeFactors(p-1),gen=Array.from({length:p-1},(_,i)=>i+1).find(a=>f.every(q=>exp(a,(p-1)/q)!==1));
const log=new Int32Array(p);
for(let i=0,x=1;i<p-1;i++,x=m(x*gen))log[x]=i;
function test(K){
 const selected=raw.slice(0,K),B=new Map();
 for(let r=0;r<K;r++)for(let s=0;s<K;s++)for(let u=0;u<K;u++){
   if(new Set([r,s,u]).size!==3)continue;
   const l=choose(selected[r],selected[s],0),h=choose(selected[r],selected[u],1);
   if(!l||!h)continue;
   const key=l.a+':'+h.a, bucket=B.get(key)??[],rw=N[g(selected[r])],sw=N[g(selected[s])],uw=N[g(selected[u])];
   bucket.push({r,s,u,Z:m(h.z-l.z),Q:div(h.th,l.th),w:1/(rw*rw*sw*uw)});B.set(key,bucket);
 }
 let D=0,Theta=0,off=0,rootPrivateWords=0;
 for(const a of B.values()){
    assert.equal(new Set(a.map(v=>v.r)).size,a.length);
    assert(a.every(v=>v.s===a[0].s&&v.u===a[0].u));
    const M=a.reduce((S,v)=>S+v.w,0);Theta+=M*M;
    for(const l of a){D+=l.w*l.w;for(const r of a)if(l.r!==r.r){
     assert.equal(new Set([l.r,r.r,l.s,l.u]).size,4);
     off+=l.w*r.w;rootPrivateWords++;
    }}
 }
 assert(rootPrivateWords>0 && Math.abs(Theta-D-off)<1e-12*Theta,`consistency: off=${off}, mixed=${Theta-D}, words=${rootPrivateWords}`);
 let best=null;
 for(const h of [1,3,5,7,11,13,17,19,23,29,31])if(f.every(q=>h%q!==0))for(let xi=1;xi<=240;xi++){
   let F=0;for(const bucket of B.values()){
    let re=0,im=0;for(const a of bucket){
     const z=2*Math.PI*(m(xi*a.Z)/p+((h*log[a.Q])%(p-1))/(p-1));
     re+=a.w*Math.cos(z);im+=a.w*Math.sin(z);
    }
    F+=re*re+im*im;
   }
   if(best===null||F>best.F)best={xi,h,F};
 }
 assert(best.F>D*1.02);
 let bothN=0,bothAtMode=0;
 for(const a of B.values())for(const u of a)for(const v of a){
   if(u.r===v.r||u.Z===v.Z||u.Q===v.Q)continue;
   bothN++;
   const y=2*Math.PI*(m(best.xi*(u.Z-v.Z))/p+((best.h*(log[u.Q]-log[v.Q]))%(p-1))/(p-1));
   bothAtMode+=u.w*v.w*Math.cos(y);
 }
 assert(bothAtMode>0);
 const local=[...B.values()].find(a=>a.length>=2), W1=local[0],W2=local[1];
 const phase=a=>2*Math.PI*(m(best.xi*a.Z)/p+((best.h*log[a.Q])%(p-1))/(p-1));
 let coefficient=0;
 for(let mask=0;mask<16;mask++){
  let X=0;
  for(const a of B.values()){
   let rr=0,ii=0,dd=0;
   for(const w of a){
    if(!(mask&1)||!(mask&2)||w.s!==W1.s||w.u!==W1.u)continue;
    if(w.r===W1.r?!(mask&4):w.r===W2.r?!(mask&8):true)continue;
    const z=phase(w);rr+=w.w*Math.cos(z);ii+=w.w*Math.sin(z);dd+=w.w*w.w;
   }
   X+=rr*rr+ii*ii-dd;
  }
  const ones=[1,2,4,8].filter(m=>m&mask).length;
  coefficient+=ones%2?-X:X;
 }
 const expected=2*W1.w*W2.w*Math.cos(phase(W1)-phase(W2));
 assert(Math.abs(coefficient-expected)<1e-13*(1+Math.abs(expected)));
 return {K,p,bothN,walshPhysicalTuple:[W1.s,W1.u,W1.r,W2.r],bothOverPhysicalDiagonal:bothAtMode/D,relativeBadAxisSize:K**4/p,rootPrivateWords,D,Theta,mode:{xi:best.xi,primitiveExponent:best.h},valueOverPhysicalDiagonal:best.F/D};
}
console.log(JSON.stringify([test(6),test(8),test(10)]));
