#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const f=x=>x**3n, m=(x,p)=>((x%p)+p)%p;
const K=(x,y,k=0n)=>x*x+x*y+y*y+k;
const score=([x,y])=>f(x)-f(y), gap=([x,y])=>x-y;
const N=(a,b)=>gap(a)*K(...b)-gap(b)*K(...a);
const D=([x,y],[z,w])=>(z-x)*K(w,y)-(w-y)*K(z,x);
const vp=(x,p)=>{assert(x);let e=0;while(x%p===0n){x/=p;e++;}return e;};
const phi=(a,b,p)=>vp(f(b[0])-f(a[0]),p)+vp(N(a,b),p)-vp(D(a,b),p);
function actual(X,expected) {
 const [a,b,c,d,pE,pF,q,sz]=X;
 const raw=[a,b,c,d].flat().map(BigInt), E=[a,b,c,d].map(a=>a.map(BigInt)), P=[pE,pF,q].map(BigInt);
 assert.equal(new Set(raw).size,8);
 const [A,B,C,F]=E,t=score(A)-score(B);
 assert.equal(score(C)-score(F),t);
 for(const p of P)for(const f of [x=>x,x=>x**3n]) {
  assert.equal(new Set(raw.flatMap(x=>[m(f(x),p),m(-f(x),p)])).size,16);
  assert(raw.every(x=>m(f(x),p)!==0n));
 }
 for(const p of P)assert(m(t,p)!==0n);
 const v=p=>[phi(A,C,p),phi(B,F,p),phi(A,B,p),phi(C,F,p)];
 const vals=P.map(v);
 const exact=vals.map(([a,b,c,d])=>a+b-c-d);
 assert.deepEqual(exact,expected);assert.deepEqual([vals[2][2],vals[2][3]],[0,0]);
 assert.equal(N(A,C)%P[2],0n);
 assert.equal(D(B,F)%P[2]===0n,sz);
 return {t:String(t),pE,pF,q,vals,exact};
}
const live=actual([[249,34],[54,52],[36,369],[327,465],7517,58511,14813,false],[-1,-1,1]);
const compensating=actual([[47,3],[43,2],[81,88],[40,62],181,4079,71,true],[-1,-1,0]);
function checkGraph(p,k) {
 const mod=x=>((x%p)+p)%p,K=(x,y)=>mod(x*x+x*y+y*y+k),pairs=[];
 for(let x=1;x<p;x++)for(let y=1;y<p;y++)
  if(x!==y&&mod(3*x*x+k)&&mod(3*y*y+k))pairs.push([x,y]);
 const n=pairs.length, count=new Uint8Array(n*n);let max=0,edges=0;
 for(let i=0;i<n;i++){
  const [z,w]=pairs[i], A=[];
  for(let j=0;j<n;j++){ if(i===j)continue;
    const [x,y]=pairs[j];
    if(mod((z-x)*K(w,y)-(w-y)*K(z,x))===0) A.push(j);
  }
  edges+=A.length;
  for(let u=0;u<A.length;u++)for(let v=u+1;v<A.length;v++){
   const k=A[u]*n+A[v], Z=++count[k];
   assert(Z<=9);
   if(Z>max)max=Z;
  }
 }
 assert(max>0);
 return {p,k,n,edges,max};
}
const g=[[17,0],[23,2],[29,-3],[37,0],[41,7],[53,0]].map(d=>checkGraph(...d));
console.log(JSON.stringify({live,compensating,g}));
