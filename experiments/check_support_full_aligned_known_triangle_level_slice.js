#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const stocks=[
 {k:0,S:-46584,X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],Y:[1,5,37,3,46],p:13},
 {k:1,S:-98018,X:[[1,18,47],[6,37,53],[16,80,85],[26,43,58]],Y:[2,5,65,48,64],p:17},
 {k:7,S:-10352,X:[[5,15,24],[8,11,23],[25,65,67],[28,44,49]],Y:[1,3,9,16,19],p:19}
];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
let Fourier=0,raw=0,same=0,cross=0,supportChecks=0;
for(const {k,S,X,Y,p} of stocks){
 const f=x=>x*x*x+k*x,W=Y.map((y,j)=>f(y)*(j<3?1:-1));
 assert.equal(W.reduce((a,b)=>a+b,0),S);
 const T=X.map(t=>t.map((x,j)=>f(x)*(j<2?1:-1)));
 for(const t of T)assert.equal(t.reduce((a,b)=>a+b,0),S);
 const all=T.flatMap((t,i)=>t.flatMap(x=>[[x,i],[-x,i]]));
 for(const [i,t] of T.entries())for(const x of t)for(const e of [-1,1])
 for(const [y,j] of all)for(const [z,h] of all){
    supportChecks++;
    if(y+z!==e*(x-S))continue;
    if(i===j&&j===h)same++;
    else cross++;
 }
 const I=Array.from({length:p},(_,i)=>i), mod=x=>((x%p)+p)%p, score=I.map(x=>mod(f(x)));
 const dft=F=>I.map(x=>I.reduce(([a,b],y)=>{
   const v=2*Math.PI*(x*y%p)/p;return [a+F[y]*Math.cos(v),b+F[y]*Math.sin(v)];
 },[0,0]));
 const chi=I.map(x=>x===0?0:-1);for(let i=1;i<p;i++)chi[i*i%p]=1;
 const kprod=sites=>x=>sites.reduce((a,s)=>a*chi[mod(x-s)],1);
 const old=[
    kprod(X.map(t=>t[0])),
    x=>kprod(T.map(t=>t[1]))(f(x)),
    kprod(X.map(t=>-t[2])),
    x=>kprod(T.map(t=>t[0]))(f(x)),
    kprod(X.map(t=>t[1]))
 ];
 const C=[0,1,2].map(j=>kprod(T.map(t=>t[j])));
 const D4=I.map(()=>0),D5=I.map(()=>0);
 for(const x of I){D4[score[x]]+=old[3](x);D5[score[x]]+=old[4](x);}
 const outside=I.map(z=>I.reduce((s,v)=>s+D4[v]*D5[mod(S-z-v)],0));
 for(const e1 of [1,-1])for(const e2 of [1,-1])for(const e3 of [1,-1]){
  const eps=[e1,e2,e3], inside=[];
  for(const z of I){
   const F=C.map((Cj,j)=>{
    const m=I.map(()=>0);
    for(const x of I)m[score[x]]+=old[j](x)*Cj(eps[j]*(z-score[x])+S);
    return m;
   });
   const direct=I.reduce((s,u)=>s+I.reduce((v,w)=>v+F[0][u]*F[1][w]*F[2][mod(z-u-w)],0),0);
   const H=F.map(dft);
   const FourierSum=I.reduce((s,x)=>{
    const zeta=2*Math.PI*mod(-z*x)/p;
    return s+mul(mul(mul(H[0][x],H[1][x]),H[2][x]),[Math.cos(zeta),Math.sin(zeta)])[0]/p;
   },0);
   assert(Math.abs(FourierSum-direct)<1e-5);
   inside.push(direct);Fourier++;
  }
  const grouped=I.reduce((q,z)=>q+(z===mod(S)||z===mod(-S)?0:inside[z]*outside[z]),0);
  let direct=0;
  for(const u of I)for(const v of I)for(const w of I){
    const z=mod(score[u]+score[v]+score[w]);
    if(z===mod(S)||z===mod(-S))continue;
    const inside=old[0](u)*old[1](v)*old[2](w)*
      C[0](e1*(score[v]+score[w])+S)*C[1](e2*(score[w]+score[u])+S)*C[2](e3*(score[u]+score[v])+S);
    let o=0;
    for(const v4 of I)for(const v5 of I)if(mod(z+score[v4]+score[v5]-S)===0)o+=old[3](v4)*old[4](v5);
    direct+=inside*o;
  }
  assert.equal(grouped,direct);raw++;
 }
}
assert.equal(cross,0);assert.equal(same,144);
console.log("PASS:",Fourier,"fixed inside Fourier planes;",raw,
 "original true five-raw grouped/cut completions;",supportChecks,
 "exact wild support equations, including",same,"real same-tester matches");
