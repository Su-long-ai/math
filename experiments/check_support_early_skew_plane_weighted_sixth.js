#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const A=Array.from({length:19},(_,i)=>i-9), norms=[
 [1,2,-3],[0,1,4],[1,4,0],[1,1,0],[1,-1,0],[2,0,1],[0,0,5]
];
let exactCounts=0, sum=0,zeroNormReal=0,zeroScore=0,nonzeroNorm=0,reflection=0;
for(const k of [0,1,7]){
  const f=x=>x*x*x+k*x;
  for(const a of norms){
   const slots=a.map((v,i)=>v?i:-1).filter(i=>i>=0);
   const M=new Map();
   for(const x of A)for(const y of A)for(const z of A){
      const v=[x,y,z],S=v.reduce((r,u)=>r+f(u),0),h=a.reduce((r,u,i)=>r+u*v[i],0);
      const key=S+"|"+h;if(!M.has(key))M.set(key,[]);M.get(key).push(v);
   }
   const e=[...M.values()].reduce((r,g)=>r+g.length**2,0);sum+=e;exactCounts++;
   if(slots.length!==2)continue;
   let tested=0; const [i,j]=slots, u=[0,1,2].find(t=>!slots.includes(t));
   const aa=a[i],bb=a[j];
   for(const G of M.values())for(const X of G)for(const Y of G){
    tested++;const W=f(Y[u])-f(X[u]);
    const dx=X[i]-Y[i],dy=X[j]-Y[j];
    assert.equal(aa*dx+bb*dy,0);
    if(W===0){
      assert.equal(X[u],Y[u]);zeroScore++;
      if(aa===bb&&aa*X[i]+bb*X[j]===0){
       assert.equal(X[i],-X[j]);assert.equal(Y[i],-Y[j]);reflection++;
      }
      continue;
    }
    const d=dx/bb;
    assert(Number.isInteger(d)&&d!==0);assert.equal(dy,-aa*d);assert.equal(W%d===0,true);
    const rhs=4*W/d-4*k*(bb-aa)-(bb**3-aa**3)*d*d;
    assert.equal(3*bb*(X[i]+Y[i])**2-3*aa*(X[j]+Y[j])**2,rhs);
    if(rhs===0)zeroNormReal++;else nonzeroNorm++;
   }
   assert.equal(tested,e);
  }
}
assert(zeroNormReal>0&&nonzeroNorm>0&&reflection>0);
console.log("PASS:",exactCounts,"real combined linear+cubic sixth moments;",sum,
 "paired tuples;",zeroNormReal,"nonzero-score zero-norm branches;",zeroScore,
 "zero-score branches including",reflection,"reflection cases");
