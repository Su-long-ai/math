#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
// Variable ordinary defect on an actual real full-level line for kappa != 0.
{
 const k=10374n,f=x=>x**3n+k*x,t=4469465n,D=new Set();
 for(let s=100n;s<170n;s++){
  const r=[s+144n,12n*s-1n,9n*s,10n*s];
  assert(new Set(r).size===4&&r.every(x=>x>0n));
  assert.equal(f(r[0])+f(r[1])-f(r[2])-f(r[3]),t);
  const d=r[0]+r[1]-r[2]-r[3];assert.equal(d,143n-6n*s);D.add(d);
 }
 assert.equal(D.size,70);
}
const rows=[[3,15,27,44],[33,16,38,44],[33,177,192,233],[81,120,225,233],[81,90,100,108],[105,91,117,108],[105,9,174,161],[21,29,160,161],[21,35,64,71],[3,48,57,71]];
const A=rows.slice(0,8),B=rows.slice(2),aw=A.map((_,i)=>BigInt(1+i%3)),bw=B.map((_,j)=>BigInt(1+(2*j)%5));
const sub=(x,y)=>x.map((a,i)=>a-y[i]),key=x=>x.join(","),sum=x=>[...x].reduce((s,r)=>s+r,0n);
const add=(m,k,w)=>m.set(k,(m.get(k)||0n)+w);
const r=new Map(), fibers=new Map();let W=0n,beta=0n;
for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){
 if(((i+2*j)%5===0)||new Set(A[i].concat(B[j])).size!==8)continue;
 const s=key(sub(B[j],A[i])),c=aw[i]*bw[j];
 W+=c;if(c>beta)beta=c;add(r,s,c);
 if(!fibers.has(s))fibers.set(s,[]);
 fibers.get(s).push([A[i],c]);
}
const E=sum([...r.values()].map(n=>n*n)),M=new Map();
for(const [s,f] of fibers){
 const g=new Map();
 for(const [x,w] of f)for(const [y,z] of f)add(g,key(sub(y,x)),w*z);
 assert.equal(sum(g.values()),r.get(s)**2n);
 for(const [u,w] of g)add(M,u,w);
}
const auto=(X,W)=>{
 const h=new Map();for(let i=0;i<X.length;i++)for(let j=0;j<X.length;j++)add(h,key(sub(X[j],X[i])),W[j]*W[i]);return h;
};
const da=auto(A,aw),db=auto(B,bw);let C=0n;
for(const f of fibers.values()){
 const g=new Map();for(const [x,w] of f)for(const [y,z] of f)add(g,key(sub(y,x)),w*z);
 C+=sum([...g.values()].map(n=>n*n));
}
for(const [u,w] of M) assert(w<=(da.get(u)||0n)*(db.get(u)||0n));
const AB=sum(aw)*sum(bw);
assert(64n*C*W*W*AB*AB>=E**4n);
console.log({varyingDefectLineRoots:70,left:A.length,right:B.length,actualMaskedShifts:fibers.size,
  W:String(W),E:String(E),C3:String(C),envelopeProduct:String(AB),pairWeightCap:String(beta)});
