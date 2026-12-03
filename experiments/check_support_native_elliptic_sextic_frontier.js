#!/usr/bin/env node
"use strict";

const fail=s=>{throw new Error(s);};
const mod=(a,p)=>(a%p+p)%p;
const cube=(x,p)=>mod(x*x*x,p);
function arithmetic(p,C) {
 const f=x=>mod(x,p);
 function inv(x){
  x=f(x); if(!x)fail("zero inverse");
  let t=x,n=p-2,s=1;
  while(n){if(n&1)s=f(s*t);t=f(t*t);n>>=1;}
  return s;
 }
 function add(P,Q) {
  if(P===null)return Q;
  if(Q===null)return P;
  const [x,y]=P,[w,z]=Q;
  if(x===w&&f(y+z)===0)return null;
  const s=x===w?f(3*x*x*inv(2*y)):f((z-y)*inv(w-x));
  const a=f(s*s-x-w),b=f(s*(x-a)-y);
  return [a,b];
 }
 const neg=P=>P===null?null:[P[0],f(-P[1])];
 const fwd=([x,w])=>{
  if(f(cube(x,p)+cube(w,p))!==C)fail("false Fermat point");
  const S=f(x+w);
  if(!S)fail("zero pair sum");
  const P=[f(12*C*inv(S)),f(36*C*(x-w)*inv(S))];
  if(f(P[1]*P[1]-P[0]*P[0]*P[0])!==f(-432*C*C))fail("false model change");
  return P;
 };
 const invF=P=>{
  if(P===null)return null;
  const [X,Y]=P;
  const s=f(12*C*inv(X)),d=f(Y*inv(3*X));
  const a=[f((s+d)*inv(2)),f((s-d)*inv(2))];
  if(f(cube(a[0],p)+cube(a[1],p))!==C)fail("false inverse Fermat lift");
  return a;
 };
 return {add,neg,fwd,invF};
}
let graphCounts=[];
for(const p of [101,227,1019,2003,5003]){
 const C=1,{add,fwd,invF}=arithmetic(p,C);
 const invCube=new Map();
 for(let x=0;x<p;x++)invCube.set(cube(x,p),x);
 if(invCube.size!==p)fail("non-inert cube chart in test");
 const xi=fwd([0,1]);
 const used=new Set(), diff=new Set();let kept=0,cleanPoints=0;
 for(let x=0;x<p;x++){
  const U=[x,invCube.get(mod(C-cube(x,p),p))], P=fwd(U), Q=add(P,xi), V=invF(Q);
  if(V===null)continue;
  const r=[...U,...V], mask=r.map(a=>Math.min(a,p-a));
  if(mask.includes(0)||new Set(mask).size!==4)continue;
  cleanPoints++;
  if(mask.some(v=>used.has(v)))continue;
  kept++;for(const v of mask)used.add(v);
  diff.add(r[0]**3+r[1]**3-r[2]**3-r[3]**3);
 }
 if(kept<p/160 || diff.size<2)fail("no actual residue matching");
 graphCounts.push({p,cleanPoints,kept,exactCarryValues:diff.size});
}
// Genuine integer fixtures with the same exact p|t across two fields.
const p=227,t=2711969,q=919;
const rows=[[3,[[24,144,7,66],[81,238,139,205],[86,455,117,449],[119,464,365,369],[333,395,224,439]]],[7,[[102,140,8,103],[189,434,27,441],[197,336,71,349],[129,497,174,489],[134,317,147,305]]]];
const seen=new Set(), squares=new Set(), hist=[];
if(t%p||t%q)fail("missing native prime");
for(const [C,list] of rows){
 const sums=new Set(), carries=[], shifts=new Set();
 const {add,neg,fwd}=arithmetic(p,C);
 for(const [x,w,y,z] of list){
  const a=x**3+w**3,b=y**3+z**3;
  if(a-b!==t||a%p!==C||b%p!==C)fail("false literal fixed carry");
  for(const r of [x,w,y,z]){
   const s=mod(r,p),u=Math.min(s,p-s);
   if(!u||seen.has(u))fail("not full physical signed-score privacy");
   seen.add(u);
  }
  for(const s0 of [x+w,y+z]){
   const s=s0%p;if(sums.has(s))fail("ordinary sum alias within plane");
   sums.add(s);
  }
  for(const s0 of [x*x+w*w,y*y+z*z]){
   const s=s0%p;if(squares.has(s))fail("square sum alias across planes");
   squares.add(s);
  }
  carries.push([(a-C)/p,(b-C)/p]);
  shifts.add(JSON.stringify(add(fwd([x%p,w%p]),neg(fwd([y%p,z%p])))));
 }
 hist.push({C,cleanRecords:list.length,carries,ellipticTranslations:shifts.size});
}
const quadricCounts=[];
for(const p of [101,227,1019,2003,5003]){
 const C=1,lam=2, invCube=new Map(),atSum=new Map(),pairs=[];
 for(let x=0;x<p;x++)invCube.set(cube(x,p),x);
 for(let x=0;x<p;x++){
  const w=invCube.get(mod(C-cube(x,p),p)), S=mod(x+w,p);
  if(!S)continue;
  const u=[x,w];
  let a=atSum.get(S);if(!a)atSum.set(S,a=[]);a.push(u);pairs.push(u);
 }
 let clean=0,kept=0;const seen=new Set(),deltas=new Set();
 for(const U of pairs){
  const S=mod(U[0]+U[1],p);
  for(const V of atSum.get(mod(lam*S,p))??[]){
   const r=[...U,...V],D=U[0]-U[1],D1=V[0]-V[1];
   if(mod((lam**3-1)*S*S+3*lam*D1*D1-3*D*D,p))fail("false quadric residual");
   const mask=r.map(a=>Math.min(a,p-a));
   if(mask.includes(0)||new Set(mask).size!==4)continue;
   clean++;
   if(mask.some(v=>seen.has(v)))continue;
   kept++;for(const v of mask)seen.add(v);
   deltas.add(r[0]**3+r[1]**3-r[2]**3-r[3]**3);
  }
 }
 if(kept<p/200||deltas.size<2)fail("no clean ordinary-sum-ratio matching");
 quadricCounts.push({p,clean,kept,exactCarryValues:deltas.size});
}
const result={graphCounts,quadricCounts,t,integerOriginalRootCount:seen.size,hist};
if(typeof console!=="undefined")console.log(JSON.stringify(result));
result;
