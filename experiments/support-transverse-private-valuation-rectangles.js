#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const f=x=>x*x*x, m=(x,p)=>(x%p+p)%p;
const Q=(x,y)=>x*x+x*y+y*y, r=([x,y])=>x-y, score=([x,y])=>f(x)-f(y);
const N=(A,B)=>r(A)*Q(...B)-r(B)*Q(...A);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const vp=(x,p)=>{assert(x);let v=0;while(x%p===0n){x/=p;v++;}return v;};
const vphi=(A,B,p)=>vp(f(B[0])-f(A[0]),p)+vp(N(A,B),p)-vp(D(A,B),p);
const vV=(E,F,p)=>vphi(E[0],F[0],p)+vphi(E[1],F[1],p)-vphi(...E,p)-vphi(...F,p);
const h=(E,F,p)=>vphi(E[0],F[0],p)+vphi(E[1],F[1],p);
const E=[[249,34],[54,52]], G=[[1,20],[208,290]], F=[[36,369],[327,465]], H=[[8,309],[251,393]];
const X=[E,G,F,H].map(e=>e.map(c=>c.map(BigInt))), pOwn=[7517n,196193n,58511n,96353n], q=[14813n,1109n,13757n,26297n];
const t=15382089n, real=X.flat(2), U=[X.slice(0,2),X.slice(2)], prime=p=>{
 for(let i=2n;i*i<=p;i++)if(p%i===0n)return false; return p>1n;
};
assert.equal(new Set(real).size,16);assert(real.every(z=>z>0n));
for(const x of X)assert.equal(score(x[0])-score(x[1]),t);
for(const p of [...pOwn,...q]){
 assert(prime(p)); assert(m(t,p));
 for(const Y of [z=>z,f]){
   assert.equal(new Set(real.flatMap(z=>[m(Y(z),p), m(-Y(z),p)])).size,32);
   assert(real.every(z=>m(Y(z),p)));
 }
}
const stats=[];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const A=U[0][i],B=U[1][j],Q0=q[2*i+j],pE=pOwn[i],pF=pOwn[2+j];
 assert.equal(m(N(A[0],B[0]),Q0),0n);assert(m(D(A[0],B[0]),Q0)&&m(D(A[1],B[1]),Q0));
 assert.equal(vphi(...A,Q0),0);assert.equal(vphi(...B,Q0),0);
 assert(vV(A,B,Q0)>0);assert(vV(A,B,pE)<0);assert(vV(A,B,pF)<0);
 stats.push({q:String(Q0),both:[vV(A,B,pE),vV(A,B,pF)],ownQ:vV(A,B,Q0),atFirstQ:h(A,B,q[0])});
}
assert(stats[0].atFirstQ>0&&stats.slice(1).every(x=>x.atFirstQ===0));
const privateExp=stats[0].atFirstQ-stats[1].atFirstQ-stats[2].atFirstQ+stats[3].atFirstQ;
assert.equal(privateExp,1);
const order=43, average=Array.from({length:order},(_,j)=>Math.cos(2*Math.PI*j*privateExp/order)).reduce((a,b)=>a+b,0)/order;
assert(Math.abs(average)<1e-13);
console.log(JSON.stringify({t:String(t),pOwn:pOwn.map(String),stats,privateExp}));
