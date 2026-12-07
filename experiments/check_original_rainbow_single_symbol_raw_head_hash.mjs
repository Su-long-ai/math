#!/usr/bin/env node
// Same independently audited physical C=220 prefixes as
// check_original_late_prime_and_mixed_prefix_codes.mjs.
import assert from "node:assert/strict";
const f=x=>x**3n-111n*x;
function row(s){
 const t=BigInt(s+1),x=140n*t*t+118n*t+17n,y=140n*t*t+108n*t+17n;
 const X=70n*t*t+59n*t+10n,Y=70n*t*t+19n*t-10n;
 const G=f(x)-f(y);
 return {roots:[x,y,X,Y],j:x-y,r:X-Y,G,C:G-f(X)+f(Y)};
}
const rows=Array.from({length:160},(_,i)=>row(i));
const rmod=(x,p)=>((x%p)+p)%p;
function inv(x,p){for(let j=1n;j<p;j++)if(rmod(j*x,p)===1n)return j;return null;}
const P=(E,F)=>E.j*F.j-E.r*F.r;
function gam(E,B,F1,F2,p){
 const den=inv(P(E,F1)*P(B,F2),p);
 return den===null?null:rmod(P(E,F2)*P(B,F1)*den,p);
}
const fs=[
 [14,54,79,97,43,41,59,29],[27,141,76,155,59,37,43,29],
 [54,58,8,97,43,29,53,41],[76,155,27,141,59,43,37,29],
 [81,137,116,138,43,37,59,41],[124,155,141,159,41,43,29,37],
 [125,140,56,133,43,47,41,59],[137,155,54,138,43,41,29,37]
];
const bank=[3n,5n,7n,11n,13n,17n,19n,23n];
let comparisons=0,single=Array(4).fill(0),exactHead=Array(4).fill(0);
let aliases=bank.map(_=>0),max=bank.map(_=>0),slotOccurrences=Array(4).fill(0);
for(const [i,j,x,y,pp,qq,rr,ss] of fs){
 const [p,q,r,s]=[pp,qq,rr,ss].map(BigInt),[E,B,F1,F2]=[i,j,x,y].map(t=>rows[t]);
 assert.equal(new Set([p,q,r,s]).size,4);
 assert.equal(new Set([E,B,F1,F2].flatMap(t=>t.roots)).size,16);
 for(const [A,Z,l] of [[E,F1,p],[E,F2,q],[B,F1,r],[B,F2,s]]){
  assert.equal(A.C,220n);assert.equal(Z.C,220n);assert.ok(A.G-Z.G);
  assert.equal(rmod(A.G-Z.G,l),0n);assert.ok(rmod(P(A,Z),l));
 }
 const gp=gam(E,B,F1,F2,p),gq=gam(E,B,F1,F2,q);assert.ok(gp&&gq);
 for(const Z of rows){
  const match=[gam(E,Z,F1,F2,p)===gp,gam(E,Z,F1,F2,q)===gq,
               rmod(Z.G-F1.G,r)===0n,rmod(Z.G-F2.G,s)===0n];
  for(let a=0;a<4;a++)if(match[a]){
   const l=[p,q,r,s][a], D=a<2?Z.j*B.r-Z.r*B.j:Z.G-B.G;
   assert.equal(rmod(D,l),0n);
   if(Z!==B)single[a]++;
   for(let k=0;k<4;k++){
    const h=Z.roots[k]-B.roots[k],pool=bank.filter(t=>rmod(h,t)===0n);
    comparisons+=bank.length;
    if(Z===B)continue;
    if(!h){exactHead[a]++;continue;}
    let product=1n;for(const t of pool){aliases[bank.indexOf(t)]++;product*=t;}
    assert.equal(rmod(h,product),0n);slotOccurrences[k]+=pool.length;
   }
  }
 }
 for(let b=0;b<bank.length;b++)for(let a=0;a<4;a++)for(let k=0;k<4;k++){
  const ell=bank[b];
  const count=rows.filter(Z=>
    [gam(E,Z,F1,F2,p)===gp,gam(E,Z,F1,F2,q)===gq,rmod(Z.G-F1.G,r)===0n,rmod(Z.G-F2.G,s)===0n][a]
    && rmod(Z.roots[k]-B.roots[k],ell)===0n).length;
  assert.ok(count>=1);max[b]=Math.max(max[b],count);
 }
}
assert.ok(single.some(Boolean));assert.ok(aliases.every(a=>a>=0));
const bestIndex=aliases.indexOf(Math.min(...aliases));
console.log(JSON.stringify({physicalRainbowPrefixes:fs.length,oneSymbolFalseCandidates:single,
  exactPhysicalHeadFalseCandidates:exactHead,comparisons,smallPrimeAliases:aliases,
  maxFibre:max,slotOccurrences,bestSinglePrime:Number(bank[bestIndex]),
  note:"All four symbols and all four physical slots at each one chosen prime; finite fixture only."}));
