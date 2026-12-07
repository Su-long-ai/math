#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const f=(z,k=0n)=>z*z*z+k*z;
const mod=(a,p)=>((a%p)+p)%p;
let quartets=0, nonzeroCofactor=0, pureNorm=0, linearReverse=0;
for(const k of [-3n,0n,5n])for(let a=9n;a<=22n;a++)for(let b=9n;b<=22n;b++)
for(let c=9n;c<=22n;c++)for(let d=9n;d<=22n;d++){
 if(new Set([a,b,c,d]).size!==4)continue;
 const j=a-c,V=b-d,m=a+c,G=f(a,k)-f(c,k),t=G+f(b,k)-f(d,k);
 if(!t)continue;
 const W=G/j,gd=u=>t-f(d+u,k)+f(d,k);
 assert.equal(gd(V),G);
 assert.equal(4n*W,3n*m*m+j*j+4n*k);
 assert.ok(W>0n);nonzeroCofactor++;
 if(k===0n){
  // The true common-factor graph j=G(V)/W; its fixed W is a
  // positive definite integer norm level, never the constant-j flex.
  assert.equal(gd(V),j*W);
  assert.equal(j*j+3n*m*m,4n*W);pureNorm++;
 }
 for(const l of [-3n,-1n,0n,2n]){
  // Root-prescribed affine reverse graph V=P(j) through this quartet.
  const intercept=V-l*j;
  assert.equal(gd(intercept)%j,0n);linearReverse++;
 }
 quartets++;
}

const n=31, ps=[71,83,89,101,107,113,131,137];
const byLevel=new Map();
for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)for(let c=1;c<=n;c++)for(let d=1;d<=n;d++){
 if(new Set([a,b,c,d]).size!==4)continue;
 const j=a-c,V=b-d,G=a**3-c**3,t=G+b**3-d**3;
 if(!t||Math.abs(t)>5000)continue;
 const key=t+":"+mod(G,5);
 if(!byLevel.has(key))byLevel.set(key,[]);
 byLevel.get(key).push({a,b,c,d,j,V,G});
}
let modeledMarks=0, buckets=0, fibreTests=0, distinctGapAliases=0, verticalIneq=0;
const used=new Set();
for(const p of ps){
  assert.ok(p>2*n && p%3===2);
  for(let a=1;a<=n;a++)for(let b=1;b<a;b++){
   assert.ok(mod(a-b,p)&&mod(a+b,p));
   assert.ok(mod(a**3-b**3,p)&&mod(a**3+b**3,p));
  }
}
for(const [key,rows] of byLevel) {
 if(rows.length<2)continue;
 for(const p of ps){
  const bins=new Map();
  for(let i=0;i<rows.length;i++){
   const e=rows[i],b=mod(e.G,p);
   if(!bins.has(b))bins.set(b,[]);
   bins.get(b).push(i);
  }
  const roster=new Map();
  for(const is of bins.values())for(let k=0;k<is.length;k++)for(let l=0;l<k;l++){
    const [i,h]=[is[l],is[k]],E=rows[i],F=rows[h];
    if(!((E.G-F.G)%p===0)||E.G===F.G)continue;
    if(new Set([E.a,E.b,E.c,E.d,F.a,F.b,F.c,F.d]).size!==8)continue;
    const code=key+":"+i+":"+h;
    if(used.has(code))continue;
    used.add(code);modeledMarks++;
    for(const R of [E,F]){
     if(!roster.has(R.d))roster.set(R.d,new Set());
     roster.get(R.d).add(R);
    }
  }
  for(const rs of roster.values()){
   buckets++;
   const flex=new Map(),nv=new Map();
   for(const R of rs){
    if(!flex.has(mod(R.j,p)))flex.set(mod(R.j,p),new Map());
    const atom=flex.get(mod(R.j,p));
    atom.set(R.j,(atom.get(R.j)||0)+1);
    // Honest nonvertical native conic V^2 + j^2 + j - C=0.
    const C=mod(R.V**2+R.j**2+R.j,p), ind=C+":"+R.j;
    nv.set(ind,(nv.get(ind)||0)+1);
   }
   for(const z of nv.values()){assert.ok(z<=4);fibreTests++;}
   for(const as of flex.values()){
    const ar=[...as.values()], s=ar.reduce((u,v)=>u+v,0), sq=ar.reduce((u,v)=>u+v*v,0), m=Math.max(...ar);
    assert.ok((s-m)**2<=s*s-sq);verticalIneq++;
    if(ar.length>1)distinctGapAliases++;
   }
  }
 }
}
// Two actual private rows in the same exact level and old 5-box
// may have different integer first gaps at the same mod-47 vertical test.
const collision={"p":47,"A":[1,49,50,98,5,6,54,102,103,104,105,12,107,14,15,63,64,112,19,67,68,69],"d":1,"E":[112,68,105],"F":[68,63,14],"t":561734,"j":[7,54],"G":[247303,311688]};
const [r0,r1]=[collision.E,collision.F], q0=collision.p, A0=collision.A;
for(const a of A0)for(const b of A0)if(a!==b){
 assert.ok(mod(a-b,q0)&&mod(a+b,q0));
 assert.ok(mod(a**3-b**3,q0)&&mod(a**3+b**3,q0));
}
for(const r of [r0,r1]){
 assert.equal(new Set([...r,collision.d]).size,4);
 assert.equal(r[0]**3+r[1]**3-r[2]**3-collision.d**3,collision.t);
}
assert.ok(collision.j[0]!==collision.j[1]);
assert.equal((collision.j[0]-collision.j[1])%q0,0);
assert.equal((collision.G[0]-collision.G[1])%5,0);
assert.ok((collision.G[0]-collision.G[1])%q0!==0);
distinctGapAliases++;
assert.ok(modeledMarks>0);
console.log(JSON.stringify({quartets,nonzeroCofactor,pureNorm,linearReverse,modeledMarks,buckets,fibreTests,distinctGapAliases,verticalIneq}));
