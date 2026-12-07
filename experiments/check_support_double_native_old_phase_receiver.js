'use strict';
const assert=require('node:assert/strict');
const m=(x,p)=>(x%p+p)%p;
const fg=(x,k)=>x*x*x+k*x;
const exp=(a,e,p)=>{let r=1;while(e>0){if(e&1)r=m(r*a,p);a=m(a*a,p);e>>=1;}return r;};
const inv=(x,p)=>{assert.notEqual(m(x,p),0);return exp(m(x,p),p-2,p);};
const fB=x=>x**3n-111n*x;
const rowB=k=>[140n*k*k+118n*k+17n,140n*k*k+108n*k+17n,70n*k*k+59n*k+10n,70n*k*k+19n*k-10n];
const K=[22609028171353269n,20996369142064883n,16335715253133295n,19189268445854096n];
const R=K.map(rowB), P=[127,131], Q=[107,113];
const signedDistinct=(values,p)=>new Set([0,...values.map(x=>m(x,p)),...values.map(x=>m(-x,p))]).size===2*values.length+1;
function phase(A,B,k,p) {
  const [x,u,X,U]=A,[y,v,Y,V]=B;
  const f=z=>m(fg(z,k),p);
  const a=m(x-u,p),b=m(y-v,p),c=m(X-U,p),d=m(Y-V,p);
  const j=m(x-y,p),l=m(u-v,p),r=m(X-Y,p),s=m(U-V,p);
  const K1=m(f(y)-f(v),p),K2=m(f(Y)-f(V),p),S=m(K1-K2,p);
  assert.equal(m(f(x)-f(u)-K1,p),0);
  assert.equal(m(f(X)-f(U)-K2,p),0);
  const C=m(f(x)-f(y)-f(X)+f(Y),p);
  const I=m(C*m(j*l-r*s,p)*m(j-r,p)*l*s*m(l-s,p),p);
  if (!I||!S||a===c||b===d||!m(16*k**3+27*K1**2,p)||!m(16*k**3+27*K2**2,p))return null;
  const H=m(S*m(ab(a,b,c,d),p)*inv(a-c,p)*inv(b-d,p),p);
  assert.equal(H,m(S*(c*inv(a-c,p)+b*inv(b-d,p)),p));
  const slope=m(c*inv(a,p),p), h=m(H*inv(S,p)*m(b-d,p),p);
  assert.equal(slope,m((h-b)*inv(h-d,p),p));
  return {H,I,slope,K1,K2};
}
function ab(a,b,c,d){return a*b-c*d;}
for (const p of [...P,...Q]) {
  const A=R.flat().map(x=>Number(x%BigInt(p)));
  assert(signedDistinct(A,p));assert(signedDistinct(A.map(x=>fg(x,-111)),p));
}
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const p=P[j],q=Q[i], Ap=R[i].map(x=>Number(x%BigInt(p))),Bp=R[j+2].map(x=>Number(x%BigInt(p)));
  const G=R[i].map((x,l)=>fB(x)-fB(R[j+2][l]));
  const t=G[0]-G[1],C=G[0]-G[2];
  assert.equal(t,G[2]-G[3]);assert.equal(C,G[1]-G[3]);
  assert.equal(t%BigInt(p),0n);assert.equal(C%BigInt(q),0n);
  assert.notEqual(t%BigInt(q),0n);assert.notEqual(C%BigInt(p),0n);
  const W=phase(Ap,Bp,-111,p),V=phase(Bp,Ap,-111,p);
  assert(W&&V);assert.equal(W.H,V.H);assert.equal(m(W.I+V.I,p),0);
}
let state=218943;
function rand(p){state=(Math.imul(state,1664525)+1013904223)|0;return (state>>>0)%p;}
let rows=0,bins=0,max=0,minus=0,shared=0,shapes=0,shapeMax=0;
for(const p of [19,31,43,61,79,97,109])for(const coeff of [0,1,-111]) {
  const k=m(coeff,p), scores=Array.from({length:p},()=>[]);
  for(let x=0;x<p;x++)for(let u=0;u<p;u++) if(x!==u) scores[m(fg(x,k)-fg(u,k),p)].push([x,u]);
  const shape=new Map();
  // All ordered private raw triples of differences, then differentiate the x-polynomial
  // to locate the fixed-(K,L) shape information. Test the entire target state at p=19.
  if(p===19)for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let u=0;u<p;u++)for(let v=0;v<p;v++){
    if(new Set([x,y,u,v]).size!==4||m(fg(x,k)-fg(y,k)-fg(u,k)+fg(v,k),p))continue;
    const K0=m((x-y)*(u-v),p),L0=m((x-u)*(y-v),p),key=K0+':'+L0;
    assert(K0&&L0&&K0!==L0);shape.set(key,(shape.get(key)||0)+1);
  }
  for(const v of shape.values()){shapes++;shapeMax=Math.max(shapeMax,v);assert(v<=24*p);}
  for(let trial=0;trial<100;trial++){
    const B=Array.from({length:4},()=>rand(p));
    if(!signedDistinct(B,p)||!signedDistinct(B.map(x=>fg(x,k)),p))continue;
    const [y,v,Y,V]=B,f=x=>fg(x,k);
    const K1=m(f(y)-f(v),p),K2=m(f(Y)-f(V),p);
    const hist=new Map();
    for(const [x,u] of scores[K1])for(const [X,U] of scores[K2]){
      const A=[x,u,X,U],t=[...A,...B];
      if(!signedDistinct(t,p)||!signedDistinct(t.map(f),p))continue;
      const W=phase(A,B,k,p);
      if(!W)continue;
      const V=phase(B,A,k,p);assert(V);
      assert.equal(V.H,W.H);assert.equal(m(V.I+W.I,p),0);
      if(W.slope===p-1)minus++;
      if(coeff===0&&m(W.K1*W.slope**3-W.K2,p)===0)shared++;
      const key=W.H+':'+W.I;
      hist.set(key,(hist.get(key)||0)+1);rows++;
    }
    for(const v of hist.values()){bins++;max=Math.max(max,v);assert(v<=81);}
  }
}
assert(rows>10000&&minus>0&&shared>0&&shapes>0);
console.log('PASS: fully live genuine dual-marked 16-root square; old H′ reversal even/I odd; '+rows+' complete live finite rows / '+bins+' phase cells with max '+max+'; '+minus+' slope −1 rows, '+shared+' pure square-class units; '+shapes+' two-product cells with max '+shapeMax+'.');
