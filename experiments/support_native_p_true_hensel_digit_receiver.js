'use strict';
const assert=require('node:assert/strict');
const mod=(x,p)=>((x%p)+p)%p, mb=(x,p)=>((x%p)+p)%p;
const inverse=(x,p)=>{let a=mod(x,p),b=p,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1);return mod(u,p);};
const af=(x,k)=>BigInt(x)**3n+BigInt(k)*BigInt(x);
const mf=(x,k,p)=>mod(x*x*x+k*x,p);
const centered=(x,p)=>{const y=mod(x,p);return y>p/2?y-p:y;};
function noncentral(k) {
 const p=1009, p2=p*p, r=1, K=401, cap=83, lookup=new Map(), out=[], usedScore=new Set(), usedRaw=new Set();
 for(let y=0;y<p;y++){const v=mf(y,k,p);if(!lookup.has(v))lookup.set(v,[]);lookup.get(v).push(y);}
 for(let x0=1;x0<p&&out.length<cap;x0++)for(const y0 of lookup.get(mod(r-mf(x0,k,p),p))??[]){
   if(out.length>=cap)break;
   const alpha=mod(3*x0*x0+k,p),beta=mod(3*y0*y0+k,p);
   if(!alpha||!beta||alpha===beta||x0===y0||!mod(x0+y0,p))continue;
   if(usedRaw.has(x0)||usedRaw.has(y0)||usedScore.has(mf(x0,k,p))||usedScore.has(mf(y0,k,p))||mf(x0,k,p)===mf(y0,k,p))continue;
   const u=out.length-Math.floor(cap/2), C=Number((af(x0,k)+af(y0,k)-BigInt(r))/BigInt(p)), B=inverse(beta,p);
   const lifts=[], allDigits=new Uint16Array(p); let phaseValid=0;
   for(let X=0;X<K;X++){
     const rawX=x0+p*X, head=Number(mb(af(rawX,k),BigInt(p2))), phase=centered(head,p2)/p2;
     if(Math.abs(phase)>0.031)continue;
     phaseValid++;
     for(let Y=0;Y<K;Y++)allDigits[mod(C+alpha*X+beta*Y,p)]++;
     const Y=mod((u-C-alpha*X)*B,p);
     if(Y>=K)continue;
     const rawY=y0+p*Y, real=af(rawX,k)+af(rawY,k);
     assert.equal(Number(mb(real-BigInt(r),BigInt(p2))),mod(p*u,p2));
     assert(Math.abs(centered(Number(mb(af(rawY,k),BigInt(p2))),p2)/p2)<0.074);
     lifts.push({rawX,rawY,X,Y});
   }
   if(lifts.length<3||allDigits.some(a=>a===0))continue;
   assert.equal(new Set(lifts.map(o=>o.rawX+o.rawY)).size,lifts.length);
   usedRaw.add(x0);usedRaw.add(y0);usedScore.add(mf(x0,k,p));usedScore.add(mf(y0,k,p));
   const {rawX,rawY}=lifts[0], m1=beta,m2=-alpha;
   const rate3=Number(mb((af(rawX+p*m1,k)+af(rawY+p*m2,k))+(af(rawX-p*m1,k)+af(rawY-p*m2,k))-2n*(af(rawX,k)+af(rawY,k)),BigInt(p)**3n));
   assert.equal(rate3,mod(6*(x0*m1*m1+y0*m2*m2),p)*p2);
   const s=mod(x0+y0,p), quartic=mod(-k*s**4+3*r*s**3+4*k*r*s-3*r*r,p);
   assert.equal(rate3===0,quartic===0);
   out.push({x0,y0,rawX,rawY,u,lifts:lifts.length,minAllDigits:Math.min(...allDigits),phaseValid,thirdCurved:quartic!==0});
 }
 assert(out.length>=28);
 const roots=out.flatMap(o=>[o.rawX,o.rawY]);
 assert.equal(new Set(roots.map(x=>mod(x,p))).size,roots.length);
 assert.equal(new Set(roots.map(x=>mf(mod(x,p),k,p))).size,roots.length);
 let freq=0;const scores=out.map(({rawX,rawY})=>af(rawX,k)+af(rawY,k));
 for(let i=0;i<scores.length;i++)for(let j=i+1;j<scores.length;j++){
   assert.equal((scores[i]-scores[j])%BigInt(p),0n);
   assert.notEqual((scores[i]-scores[j])%BigInt(p2),0n);freq++;
 }
 let re=0,im=0;
 for(const x of roots){const t=2*Math.PI*Number(mb(af(x,k),BigInt(p2)))/p2;re+=Math.cos(t);im+=Math.sin(t);}
 assert(re/roots.length>0.93);
 return {k,r,p,K,physicalRoots:roots.length,minSameUHorizontal:Math.min(...out.map(x=>x.lifts)),
   minForAnyDigitWithHeadPhase:Math.min(...out.map(x=>x.minAllDigits)),unitOldLags:freq,
   tangentCurved:out.filter(x=>x.thirdCurved).length,angle:'1/'+p2,relRe:re/roots.length,relAbs:Math.hypot(re,im)/roots.length,sample:out.slice(0,2)};
}
const mult=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d], conj=([a,b])=>[a-b,-b];
const norm=([a,b])=>a*a-a*b+b*b;
function deepPure() {
 const p=31,p2=p*p,p3=p2*p, P=[5,6], P2=mult(P,P), branches=[P2,conj(P2)];
 assert.equal(norm(P),p);assert.equal(norm(P2),p2);
 const roots=Array.from({length:p},(_,j)=>j).filter(t=>mod(t*t+t+1,p)===0);assert.equal(roots.length,2);
 const selected=new Uint32Array(p), M=631;let restored=0;
 for(let x=-M;x<=M;x++)for(let y=-M;y<=M;y++){
   if(mod(x+y,p)===0)continue;
   const n=norm([x,y]);if(mod(n,p2)!==0)continue;
   const paths=[];
   for(const g of branches){
     const z=mult([x,y],conj(g));if(z.every(a=>mod(a,p2)===0))paths.push({g,b:z.map(a=>a/p2)});
   }
   assert.equal(paths.length,1);
   const [{g,b}]=paths;assert.deepEqual(mult(g,b),[x,y]);
   const w=x**3+y**3, dd=mod(w/p2,p);
   const e=roots.find(r=>mod(g[0]+g[1]*r,p)!==0), f=roots.find(r=>r!==e);
   assert(e!==undefined);
   const S1=mod(b[0]+b[1]*f,p),S2=mod(b[0]+b[1]*e,p),A=mod(g[0]+g[1],p);
   assert(A&&S2);assert.equal(mod(A*S1*S2*S2,p),dd);
   if(dd===0)assert.equal(mod(w,p3),0);
   selected[dd]++;restored++;
 }
 assert(restored>100);assert(selected[0]>0);
 return {p,M,splitGenerators:branches,restored,nativeDigitHistogram:[...selected],maxMass:Math.max(...selected)};
}
console.log(JSON.stringify({noncenterPure:noncentral(0),noncenterNonpure:noncentral(2),deepPure:deepPure(),finiteOnly:true}));
