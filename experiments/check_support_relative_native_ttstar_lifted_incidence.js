
"use strict";
// Run: node experiments/check_support_relative_native_ttstar_lifted_incidence.js
const p=47, M=23, mod=x=>(x%p+p)%p;
const I=Array(p).fill(0);I[1]=1;
for(let i=2;i<p;i++)I[i]=mod(-Math.floor(p/i)*I[p%i]);
const A=Array.from({length:M},(_,j)=>j+1), f=x=>mod(x**3), phi=x=>mod(3*x*x);
const assert=(y,m)=>{if(!y)throw Error(m);};
assert(new Set(A.flatMap(x=>[x,p-x])).size===2*M&&new Set(A.flatMap(x=>[f(x),f(-x)])).size===2*M,"true signed-injective pure input");
const rows=Array.from({length:p},()=>[]);
for(const x of A)for(const y of A)if(x!==y)rows[mod(f(x)-f(y))].push([x,y]);
const Q=[];
for(let g=1;g<p;g++)for(const [x,y] of rows[g])for(const [u,v] of rows[g]){
 const roots=[x,y,u,v];if(new Set(roots).size!==4)continue;
 Q.push({roots,g,j:mod(x-y),s:mod(u-v),m:mod((x+y)*I[2]),n:mod((u+v)*I[2]),a:mod(phi(x)+phi(v)),b:mod(phi(y)+phi(u))});
}
let seed=177;
const next=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed;};
for(let i=Q.length-1;i>0;i--){const j=next()%(i+1);[Q[i],Q[j]]=[Q[j],Q[i]];}
const V=Q.slice(0,1000);
const sep=(q,d)=>new Set([...q.roots,...d.roots]).size===8;
function labels(q,d) {
 const jr=mod(q.j-d.j), st=mod(q.s-d.s), gh=mod(q.g-d.g);
 const W=mod((d.a-q.a)*(d.b-q.b));
 if(!jr||!st||!gh||!W||!sep(q,d))return null;
 return [mod(gh*((d.m-q.m)*I[jr]-(d.n-q.n)*I[st])),W];
}
const H=(a,b)=>labels(a,b)?.[0], W=(a,b)=>labels(a,b)?.[1];
const key=(a,b)=>a+":"+b;

function mobius(X,Y) {
 assert(new Set(X).size===3&&new Set(Y).size===3,"three native graph points in general position");
 const kx=mod((X[1]-X[2])*I[mod(X[1]-X[0])]);
 const ky=mod((Y[1]-Y[2])*I[mod(Y[1]-Y[0])]);
 const [a,b,c,d]=[kx,mod(-kx*X[0]),1,mod(-X[2])];
 const [e,f,g,h]=[mod(-Y[2]),mod(ky*Y[0]),p-1,ky];
 const raw=[mod(e*a+f*c),mod(e*b+f*d),mod(g*a+h*c),mod(g*b+h*d)];
 const N=I[raw.find(x=>x)];
 return raw.map(x=>mod(x*N));
}
function hit(M,P){
 const den=mod(M[2]*P.a+M[3]);
 return den!==0&&mod(M[0]*P.a+M[1]-P.b*den)===0;
}
const distinct=new Map();for(const a of V)distinct.set(key(a.a,a.b),a);
const rich=new Map();
let mobiusChecks=0,lightJoint=0;

let frames=0, Wtests=0, inversionChecks=0, joint=0, incidences=0, maxDegree=0, checkedLiftCap=0, samePointsOccur=0;
for(let attempt=0;attempt<440 && frames<50;attempt++){
 const q0=V[next()%V.length],d0=V[next()%V.length], base=labels(q0,d0);
 if(!base)continue;
 frames++;
 const QL=new Map(), DP=new Map();
 for(const q of V){if(!sep(q,q0)||!labels(q,d0)||q.a===q0.a||q.b===q0.b)continue;
  const u=mod((d0.a-q.a)*I[mod(q.a-q0.a)]),v=mod((d0.b-q.b)*I[mod(q.b-q0.b)]);
  if(!u||!v)continue;
  const z=key(u,v);if(!QL.has(z))QL.set(z,{u,v,items:[]});QL.get(z).items.push(q);
 }
 for(const d of V){if(!sep(d,d0)||!labels(q0,d)||d.a===d0.a||d.b===d0.b)continue;
  const x=mod((d.a-q0.a)*I[mod(d.a-d0.a)]),y=mod((d.b-q0.b)*I[mod(d.b-d0.b)]);
  if(!x||!y)continue;
  const z=key(x,y);if(!DP.has(z))DP.set(z,{x,y,items:[]});DP.get(z).items.push(d);
 }
 samePointsOccur += [...QL.values(),...DP.values()].filter(c=>c.items.length>1).length;
 let actualCount=0, sumMin=0;const layers=Array(1+V.length).fill(0);
 for(const ell of QL.values())for(const P of DP.values()){
  const collide=mod(ell.u*P.x+ell.v*P.y)===p-1;
  if(collide){const k=Math.min(ell.items.length,P.items.length);sumMin+=k;incidences++;for(let t=1;t<=k;t++)layers[t]++;}
  const pre=new Map(),post=new Map();
  for(const q of ell.items)for(const d of P.items){
   const z=labels(q,d);if(!z)continue;
   Wtests++;
   assert((mod(z[1]*base[1]-W(q0,d)*W(q,d0))===0)===collide,"exact physical native W cross-ratio equals point-line equation");
   const iy=t=>[I[mod(t.a-q0.a)],I[mod(t.b-q0.b)]];
   const norm=(e,g)=>mod((e[0]-g[0])*(e[1]-g[1]));
   const IQ=iy(q), ID=iy(d), ID0=iy(d0);
   assert((norm(IQ,ID)===norm(IQ,ID0))===collide,"actual native Mellin-flat equivalent to split-norm isosceles under one-frame inversion");
   inversionChecks++;
   const M=mobius([d.a,d0.a,q.a],[d0.b,d.b,q.b]);
   assert(hit(M,q0)===collide,"native W rectangle = single Mobius match with crossed target coordinates");
   assert(hit(M,q)&&hit(M,{a:d.a,b:d0.b})&&hit(M,{a:d0.a,b:d.b}),"three true positioning constraints");
   mobiusChecks++;
   if(!collide||mod(z[0]-H(q0,d)-H(q,d0)+base[0]))continue;
   const Mk=M.join(",");if(!rich.has(Mk))rich.set(Mk,[...distinct.values()].filter(P=>hit(M,P)).length);
   if(rich.get(Mk)<=10)lightJoint++;
   assert(mod(H(d,q)-H(d0,q)-H(d,q0)+H(d0,q0))===0,"dual physical relative H");
   actualCount++;pre.set(q,1+(pre.get(q)??0));post.set(d,1+(post.get(d)??0));
  }
  maxDegree=Math.max(maxDegree,...pre.values(),...post.values());
  checkedLiftCap++;
 }
 assert(sumMin===layers.reduce((a,b)=>a+b,0),"min class load identity");
 assert(actualCount<=84*sumMin,"genuine layer envelope in this finite check");
 joint+=actualCount;
}
assert(frames===50&&Wtests&&joint&&maxDegree<=84&&samePointsOccur,"nonvacuous physical comparison");
console.log(JSON.stringify({p,M,actualConditionalRecords:Q.length,frames,Wtests,inversionChecks,mobiusChecks,joint,lightJoint,incidences,maxDegree,checkedLiftCap,samePointsOccur}));
