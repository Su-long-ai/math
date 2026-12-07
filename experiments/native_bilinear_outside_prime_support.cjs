#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function outside(x,b){x=abs(x);let g;while((g=gcd(x,b))>1n)x/=g;return x;}
const score=x=>x**3n-111n*x;
const data=Array.from({length:9},(_,i)=>{
  const a=BigInt(i+1),x=140n*a*a+118n*a+17n,y=140n*a*a+108n*a+17n,
     X=70n*a*a+59n*a+10n,Y=70n*a*a+19n*a-10n;
  return {j:x-y,r:X-Y,G:score(x)-score(y),C:score(x)-score(y)-score(X)+score(Y)};
});
const P=(E,F)=>E.j*F.j-E.r*F.r, det=(E,F)=>E.j*F.r-E.r*F.j;
const S=E=>E.C*E.j*E.r*(E.j-E.r)*17n;
const B=Array.from({length:450},(_,i)=>BigInt(i+2)).filter(x=>{for(let k=2n;k*k<=x;k++)if(x%k===0n)return false;return true;});
let edges=0,offEdges=0,labels=0,nonadj=0;
for(const E of data)for(const F of data){
  const D=P(E,F);if(!D)continue;
  assert.equal(E.C,220n);assert.equal(F.C,220n);
  assert.equal(E.C%gcd(E.j,E.r),0n);assert.equal(E.C%gcd(F.j,F.r),0n);
  const o=outside(D,S(E));assert.equal(D%o,0n);assert.equal(gcd(o,S(E)),1n);
  assert.equal(gcd(o,E.C*(E.j-E.r)*F.j*F.r*(F.j-F.r)),1n);
  nonadj+=o>1n;edges++;
  for(const p of B)if(E.G!==F.G&&(E.G-F.G)%p===0n)labels++;
}
for(const E of data)for(const E1 of data)for(const E2 of data)for(const F of data)for(const F1 of data)for(const F0 of data){
  const q=[P(E,F),P(E1,F1),P(E2,F0)],m=[P(E1,F),P(E2,F1),P(E,F0)];
  if(!q.every(Boolean)||!m.every(Boolean)||q[0]*q[1]*q[2]!==m[0]*m[1]*m[2]||!det(E,E1))continue;
  const o=outside(q[0],S(E)*m[2]*det(E,E1));
  if(o<=1n)continue;
  assert.equal(gcd(o,m[0]*m[2]),1n);
  assert.equal(m[1]%o,0n);offEdges++;
}
for(const cells of [[[1,1],[2,-1],[3,1],[4,-1]],[[1,-2],[3,2],[2,-1],[1,1]]]){
  for(let mask=0;mask<(1<<cells.length);mask++){
    const M=cells.reduce((v,[w])=>v+w,0), M0=cells.reduce((v,[w],i)=>v+((mask>>i)&1?w:0),0),d=M-M0;
    const s=cells.reduce((v,[w,z])=>v+w*z,0),s0=cells.reduce((v,[w,z],i)=>v+((mask>>i)&1?w*z:0),0);
    if(M0)assert.ok(Math.abs(s0-M0*s/M)<=4*d+1e-8);
  }
}
assert.ok(edges>0&&nonadj>0&&labels>0&&offEdges>0);
console.log("PASS",edges,"true C-level edges;",nonadj,"nontrivial outside parts;",labels,"actual prime marks;",offEdges,"nonadjacent whole-power transfers; 32 weighted cell cuts");
