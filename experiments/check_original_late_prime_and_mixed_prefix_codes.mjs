#!/usr/bin/env node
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
let cmp=0, max=Array(6).fill(0),aliases=Array(6).fill(0);
for (const [i,j,x,y,pp,qq,rr,ss] of fs) {
 const [p,q,r,s]=[pp,qq,rr,ss].map(BigInt),[E,B,F1,F2]=[i,j,x,y].map(t=>rows[t]);
 assert.equal(new Set([p,q,r,s]).size,4);
 assert.equal(new Set([E,B,F1,F2].flatMap(t=>t.roots)).size,16);
 for (const [M,N,l] of [[E,F1,p],[E,F2,q],[B,F1,r],[B,F2,s]]) {
   assert.equal(M.C,N.C);assert.ok(M.G-N.G);assert.equal(rmod(M.G-N.G,l),0n);
   assert.ok(rmod(P(M,N),l));
 }
 const gp=gam(E,B,F1,F2,p),gq=gam(E,B,F1,F2,q);
 assert.ok(gp&&gq);
 const counts=Array(6).fill(0);
 for (const Z of rows) {
   const labels=[gam(E,Z,F1,F2,p)===gp,gam(E,Z,F1,F2,q)===gq,
     rmod(Z.G-F1.G,r)===0n,rmod(Z.G-F2.G,s)===0n];
   const det=Z.j*B.r-Z.r*B.j, ds=Z.G-B.G;
   if(labels[0]&&labels[1]){assert.equal(rmod(det,p*q),0n);counts[0]++;}
   if(labels[2]&&labels[3]){assert.equal(rmod(ds,r*s),0n);counts[1]++;}
   for(const [u,v,a,b,k] of [[0,2,p,r,2],[0,3,p,s,3],[1,2,q,r,4],[1,3,q,s,5]]){
    if(labels[u]&&labels[v]){assert.equal(rmod(det,a),0n);assert.equal(rmod(ds,b),0n);counts[k]++;}
   }
   cmp+=6;
 }
 for(let i=0;i<6;i++){assert.ok(counts[i]>=1);max[i]=Math.max(max[i],counts[i]);aliases[i]+=counts[i]-1;}
}
console.log(JSON.stringify({physicalRainbowPrefixes:fs.length,pairTests:cmp,maxFibre:max,extraCandidates:aliases}));
