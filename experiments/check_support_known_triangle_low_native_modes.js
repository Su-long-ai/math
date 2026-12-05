#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const runs=[
 {k:0,p:17,S:-46584,X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],Y:[1,5,37,3,46]},
 {k:0,p:23,S:-46584,X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]],Y:[1,5,37,3,46]},
 {k:1,p:19,S:-98018,X:[[1,18,47],[6,37,53],[16,80,85],[26,43,58]],Y:[2,5,65,48,64]}
];
let signs=0, inverse=0, contractions=0, liftFailure=0;
for(const {k,p,S,X,Y} of runs){
 const f=x=>x*x*x+k*x,W=Y.map((x,j)=>f(x)*(j<3?1:-1));
 assert.equal(W.reduce((a,b)=>a+b,0),S);
 const T=X.map(a=>a.map((x,j)=>f(x)*(j<2?1:-1)));
 for(const a of T)assert.equal(a.reduce((x,y)=>x+y,0),S);
 for(let bits=0;bits<64;bits++){
  const [a,b,c,d,e,g]=Array.from({length:6},(_,j)=>bits&(1<<j)?-1:1);
  const [u,v,w]=W, h=[a*u+b*v,c*v+d*w,e*w+g*u], det=a*c*e+b*d*g;
  const [q1,q2,q3]=[1,-a/b,(-c/d)*(-a/b)];
  if(!det){
    assert.equal(e*q3+g*q1,0);
    assert([1,3].includes(Math.abs(q1+q2+q3)));
    const [x,y,z]=[q1*u,q2*v,q3*w];
    assert.equal(h[0],a*q1*(x-y));assert.equal(h[1],c*q2*(y-z));
    assert.equal(h[2],e*q3*(z-x));
  }else{
    const adj=[[c*e,-b*e,b*d],[d*g,a*e,-a*d],[-c*g,b*g,a*c]];
    for(let j=0;j<3;j++)assert.equal(adj[j].reduce((z,c,i)=>z+c*h[i],0)*2/det,W[j]*2);
    inverse++;
  }
  signs++;
 }
 const I=Array.from({length:p},(_,i)=>i), m=x=>((x%p)+p)%p, r=I.map(x=>m(f(x)));
 const chi=I.map(x=>x===0?0:-1);for(let i=1;i<p;i++)chi[i*i%p]=1;
 const kprod=sites=>x=>sites.reduce((a,s)=>a*chi[m(x-s)],1);
 const a0=kprod(X.flatMap(t=>[t[0],-t[2]])),b0=kprod(T.flatMap(t=>[t[1],t[2]]));
 const A=I.map(()=>0),B=I.map(()=>0);
 for(const x of I){A[r[x]]+=a0(x);B[r[x]]+=b0(r[x]);}
 for(const e1 of [-1,1])for(const e2 of [-1,1])for(const e3 of [-1,1]){
   const h1=kprod(T.map(t=>t[0])),h2=kprod(T.map(t=>t[1])),h3=kprod(T.map(t=>t[2]));
   const g1=x=>h1(e1*x+S),g2=x=>h2(e2*x+S),g3=x=>h3(e3*x+S);
   let direct=0,unif=0;
   for(const u of I)for(const v of I)if(u!==v)for(const w of I){
     direct+=A[u]*B[v]*g1(m(u-v))*g2(m(v-r[w]))*g3(m(r[w]-u));
     unif+=A[u]*B[v]*g1(m(u-v))*g2(m(v-w))*g3(m(w-u));
   }
   const sum=I.slice(1).reduce((x,s)=>{
    const a=I.reduce((y,u)=>y+A[u]*B[m(u-s)],0);
    const b=I.reduce((y,w)=>y+g2(w)*g3(m(-s-w)),0);
    return x+g1(s)*a*b;
   },0);
   assert.equal(sum,unif);
   if(!k) assert.equal(sum,direct);else if(sum!==direct)liftFailure++;
   contractions++;
 }
}
assert(liftFailure>0);
console.log("PASS:",signs,"actual triangle orientation checks;",inverse,
  "independent score inversions;",contractions,"difference-triangle exact convolution checks;",
  liftFailure,"nonpure examples where the real lift cannot be replaced by uniform");
