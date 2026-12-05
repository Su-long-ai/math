#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const stocks=[
 {k:0,S:-46584,Y:[1,5,37,3,46],X:[[2,4,36],[9,71,74],[11,54,59],[15,17,38]]},
 {k:1,S:-98018,Y:[2,5,65,48,64],X:[[1,18,47],[6,37,53],[16,80,85],[26,43,58]]}
];
const kinds={determinant:0,balanced:0,dilated:0};
let exact=0, fourier=0, cuts=0;
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
for(const {k,S,Y,X} of stocks){
 const f=x=>x*x*x+k*x, W=Y.map((y,i)=>f(y)*(i<3?1:-1));
 assert.equal(W.reduce((s,x)=>s+x,0),S);
 const T=X.map(t=>t.map((x,i)=>f(x)*(i<2?1:-1)));
 for(const t of T)assert.equal(t.reduce((s,x)=>s+x,0),S);
 for(let bits=0;bits<64;bits++){
  const [a,b,c,d,e,g]=Array.from({length:6},(_,j)=>bits&(1<<j)?-1:1);
  const x0=1,x1=-a/b,x2=-c*x1/d,x3=-e*x2/g;
  const ker=x0+x1+x2+x3;
  const sigma=[a*W[0]+b*W[1],c*W[1]+d*W[2],e*W[2]+g*W[3]];
  const l1=a,l2=(1-b/a)/c,l3=g;
  const isBalanced=ker===0;
  if(!isBalanced){
    kinds.determinant++;
    const w2=n=>(sigma[0]-a*n)/b;
    const w3=n=>(sigma[1]-c*w2(n))/d;
    const w4=n=>(sigma[2]-e*w3(n))/g;
    const base=w2(0)+w3(0)+w4(0);
    assert.equal((S-W[4]-base)/ker,W[0]);
    continue;
  }
  kinds[l2===0?"balanced":"dilated"]++;
  assert.equal(l1*sigma[0]+l2*sigma[1]+l3*sigma[2]+W[4],S);
  if(l2===0){assert.equal(a,b);assert.equal(e,g);continue;}
  assert.equal(Math.abs(l2),2);assert.equal(a,-b);assert.equal(e,-g);
  const L=[l1,l2,l3], top=(1+l1+l2+l3)*S;
  assert.equal(L.reduce((s,l,j)=>s+l*(sigma[j]+S),0)+W[4],top);
  assert.equal(l1*(sigma[0]+S)+l3*(sigma[2]+S),
       2*(W[0]+W[3])+W[4]-(1-l1-l3)*S);
  exact++;
  const p=k?23:19, I=Array.from({length:p},(_,i)=>i), mod=x=>((x%p)+p)%p;
  const chi=I.map(x=>x===0?0:-1);for(let x=1;x<p;x++)chi[x*x%p]=1;
  const kprod=sites=>u=>sites.reduce((v,x)=>v*chi[mod(u-x)],1);
  const D=kprod(X.map(x=>x[0]));
  const Dp=I.map(()=>0);
  for(const y of I)Dp[mod(f(y))]+=D(y);
  const inputs=L.map((l,j)=>I.map(kprod(T.map(x=>l*x[j]))));inputs.push(Dp);
  const Fs=(a,b,c,d)=>inputs[0][a]*inputs[1][b]*inputs[2][c]*inputs[3][d];
  const ps=[[[0,2],[1,3]],[[0,3],[1,2]],[[2,3],[0,1]]];
  let total=0;const measuredCut=[0,0,0];
  for(const x of I)for(const y of I)for(const z of I){
    const w=mod(top-x-y-z), v=Fs(x,y,z,w);
    total+=v;
    const a=[x,y,z,w];
    ps.forEach(([[i,j]],k)=>{if(mod(a[i]+a[j])===0)measuredCut[k]+=v;});
  }
  for(let k=0;k<3;k++){
    const pairSum=([i,j],sum)=>I.reduce((s,x)=>s+inputs[i][x]*inputs[j][mod(sum-x)],0);
    assert.equal(measuredCut[k],pairSum(ps[k][0],0)*pairSum(ps[k][1],top));cuts++;
  }
  const dft=F=>I.map(x=>I.reduce(([a,b],y)=>{
    const z=2*Math.PI*(x*y%p)/p;return [a+F[y]*Math.cos(z),b+F[y]*Math.sin(z)];
  },[0,0]));
  const H=inputs.map(dft);
  const est=I.reduce((s,x)=>{
    const t=2*Math.PI*mod(-x*top)/p;
    return s+mul(mul(mul(H[0][x],H[1][x]),mul(H[2][x],H[3][x])),[Math.cos(t),Math.sin(t)])[0]/p;
  },0);
  assert(Math.abs(est-total)<1e-5);
  let fromActualY=0;
  for(const sx of I)for(const sy of I)for(const y5 of I){
    const z1=mod(l1*(sx+S)),z2=mod(l2*(sy+S)),z4=mod(f(y5));
    const z3=mod(top-z1-z2-z4);
    fromActualY+=inputs[0][z1]*inputs[1][z2]*inputs[2][z3]*D(y5);
  }
  assert.equal(total,fromActualY);
  fourier++;
 }
}
assert.equal(exact,16);assert.equal(fourier,16);assert.equal(cuts,48);
console.log("PASS:",JSON.stringify(kinds),"orientation cases;",fourier,
 "dilated exact complete score/real-cubic raw lifts;",cuts,"physical pairing cuts");
