// Regression, not asymptotic evidence. node experiments/original-ordinary-defect-true-resultant.js
'use strict';
const assert=(v,m)=>{if(!v)throw Error(m)}, mod=(x,p)=>(x%p+p)%p;
const alphabet=Array.from({length:20},(_,i)=>i+1),p=23,q=5;
const counts={regular:0,regularCoprime:0,exceptionalRes:0,graph:0,nontrivialLatePairs:0,blocks:0};
for(const K of [0,2,-7]){
 const f=x=>x*x*x+K*x, by=new Map(), ck=2, a0=7,r0=4,d=r0-a0; let checkedException=false;
 for(const a of alphabet)for(const y of alphabet)for(const A of alphabet)for(const Z of alphabet){
  if(new Set([a,y,A,Z]).size!==4)continue;
  const U=f(a)-f(y),C=U-f(A)+f(Z),j=a-y,r=A-Z,h=j-r;if(C===0||U===0||C===U)continue;
  // Arbitrary adaptive line U=2h+c through the record. Specialise U=C first, not a modular forecast.
  const c=U-ck*h,z=BigInt(C-c),k=BigInt(ck),u=BigInt(a),kap=BigInt(K),l=BigInt(C);
  const N=z**3n-3n*u*k*z*z+(3n*u*u+kap)*k*k*z-l*k**3n;
  assert(N%BigInt(r)===0n,'true signed second gap does not divide resultant');
  if(N!==0n){counts.regular++;if(Math.abs(r)%2&&Math.abs(r)>4)counts.regularCoprime++;}
  // Independently force an irreducible affine line through this actual projected point and (C,1).
  // An irreducible test line with C-special section vanishing at trial J=1: C=g_a(1) on true compatible level.
  if(f(a)-f(a-1)===C){const F=(u,v)=>(1-h)*(u-C)+(U-C)*(v-1);assert(F(C,1)===0&&F(U,h)===0&&U!==C,'zero resultant lost actual incidence');counts.exceptionalRes++;checkedException=true;}
  if(a===a0&&r===r0){assert(U===f(a0)+f(h+d),'exceptional graph not exact');counts.graph++;}
  const key=[C,mod(U,p*q)].join(':');if(!by.has(key))by.set(key,[]);by.get(key).push({a,y,A,Z,U,h});
 }
 assert(checkedException,'need a real exceptional head for each cubic');
 const hits=[];
 for(const a of alphabet)for(let r=-20;r<=20;r++)if(r){
  const identity=[-2,0,1,3].every(h=>f(a)-f(a-h-r)===f(a0)+f(h+d));
  if(identity){assert(r-a===d&&f(a)===f(a0),'spurious graph exception');hits.push([a,r]);}
 }
 assert(hits.some(x=>x[0]===a0&&x[1]===r0),'lost exceptional graph');
 // Actual pQ score blocks. Look at the full roster before greedily choosing a late shift of h for every block.
 for(const B of by.values()){
  if(B.length<2)continue;counts.blocks++;let w=Array(p).fill(0);for(const x of B)w[mod(x.h,p)]++;
  const E=w.reduce((s,z)=>s+z*z,0);let best=0;
  for(let t=1;t<p;t++){const picked=w.reduce((s,x,i)=>s+x*w[(i+t)%p],0);best=Math.max(best,picked);}
  assert(best<=E,'late shift exceeded true h collision energy');
  if(B.some(x=>B.some(y=>x.U!==y.U&&mod(x.h-y.h,p)!==0)))counts.nontrivialLatePairs++;
 }
}
assert(counts.regularCoprime>1000&&counts.exceptionalRes>1&&counts.graph>50&&counts.nontrivialLatePairs>0,'insufficient physical coverage');
console.log(JSON.stringify(counts));
