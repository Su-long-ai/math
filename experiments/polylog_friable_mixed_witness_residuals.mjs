// Exact finite replay of genuine background witness residuals.
import assert from 'node:assert/strict';

const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53];
function sf(x) {
  if(x<1)return false;
  for(const p of primes) if(x%p===0) { x/=p; if(x%p===0)return false; }
  return x===1;
}
function gcd(a,b) { while(b) [a,b]=[b,a%b];return a<0n?-a:a; }
function divisors(a) {
  a=Number(a<0n?-a:a);
  const ds=[];
  for(let d=1;d*d<=a;d++)if(a%d===0){ds.push(d);if(d*d!==a)ds.push(a/d);}
  return ds;
}
let seed=11788017;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const C=5,D=7,h=35,T=2350;
const S=Array.from({length:T},(_,i)=>i+1).filter(sf);
const B=S.filter(x=>x%C!==0&&x%D!==0), t=new Set(B);
const X=S.filter(x=>x%C===0&&x%D!==0&&sf(x-h));
const Z=S.filter(x=>x%D===0&&x%C!==0&&sf(x-h));
const mem=new Map();
function row(b) {
  if(!mem.has(b))mem.set(b,B.filter(w=>t.has(w-b)));
  return mem.get(b);
}
let cases=0,reconstructions=0,nonunit=0,degenerate=0,affineHits=0,gcdTests=0,curvatureDirect=0;
for(let i=0;i<25500;i++) {
 const x=X[rnd()%X.length], xp=X[rnd()%X.length], z=Z[rnd()%Z.length], zp=Z[rnd()%Z.length];
 if(x===xp||z===zp)continue;
 const b=x-z, l=xp-x,m=z-zp;
 const rr=[b,b+l,b+m,b+l+m].map(row);
 if(rr.some(r=>r.length<2))continue;
 const BB=BigInt(b), L=BigInt(l), M=BigInt(m);
 const w=BigInt(rr[0][rnd()%rr[0].length]),v=w-BB;
 for(let j=0;j<8;j++){
  const a=BigInt(rr[1][rnd()%rr[1].length]), c=BigInt(rr[2][rnd()%rr[2].length]);
  const d=BigInt(rr[3][rnd()%rr[3].length]);
  const A=a-w,B1=c-w,Delta=d-a-c+w;
  const dW=w*d-a*c;
  const dV=v*(d-BB-L-M)-(a-BB-L)*(c-BB-M);
  const u=A*B1, vprod=(A-L)*(B1-M);
  const linear=M*A+L*B1;
  const P=w*Delta-dW, Q=BB*Delta+L*M-(dW-dV);
  assert.equal(P,A*B1);assert.equal(Q,linear);
  assert.equal(u,w*Delta-dW);assert.equal(vprod,v*Delta-dV);
  assert.equal(Delta,(d-BB-L-M)-(a-BB-L)-(c-BB-M)+v);
  const found=[];
  // Inverse using the exact quadratic after eliminating the second anchor.
  for(const ap of rr[1]){
   const A1=BigInt(ap)-w;
   const znum=Q-M*A1;
   if(znum%L)continue;
   const B2=znum/L;
   if(A1*B2!==P)continue;
   if(!rr[2].includes(Number(w+B2))||!rr[3].includes(Number(w+A1+B2+Delta)))continue;
   found.push([A1,B2]);
  }
  assert(found.length<=2);
  assert(found.some(([a,b])=>a===A&&b===B1));
  if(u!==0n&&vprod!==0n){
    for(const q of [A,B1])assert(divisors(u).includes(Number(q<0n?-q:q)));
    for(const q of [A-L,B1-M])assert(divisors(vprod).includes(Number(q<0n?-q:q)));
    reconstructions++;
  }
  for(const [an,ad] of [[0n,1n],[1n,1n],[2n,1n],[-1n,2n],[1n,3n]]){
    // beta=Bn/ad is chosen for this finite equality check only.
    const Bn=ad*vprod-an*u,k=ad-an;
    assert.equal((k*A-ad*L)*(k*B1-ad*M),an*ad*L*M+k*Bn);
    if(k!==0n&&an*ad*L*M+k*Bn===0n)degenerate++;
    affineHits++;
  }
  const R=v*dW-w*dV;
  assert.equal(R,BB*a*c-w*(BB+M)*a-w*(BB+L)*c+w*(BB+L)*(BB+M)+w*v*(BB+L+M));
  if(R!==0n){
   const g=gcd(dW,dV);
   if(g>1n){
    assert.equal(R%g,0n);
    const g0=gcd(g,gcd(w,v));
    if(g0>1n)nonunit++;
    const step=g/g0;
    for(const q0 of rr[3]){
      const q=BigInt(q0);
      const Xdet=w*q-a*c,Ydet=v*(q-BB-L-M)-(a-BB-L)*(c-BB-M);
      if(Xdet%g===0n&&Ydet%g===0n)assert.equal((d-q)%step,0n);
    }
    gcdTests++;
   }
  }
  if(Delta!==0n) {
   const stepA=L/gcd(L,M), stepB=-M/gcd(L,M);
   assert.equal(M*(A+stepA)+L*(B1+stepB),Q);
   assert.equal((dW+A*B1)%Delta,0n);
   curvatureDirect++;
  }
  cases++;
 }
}
assert(cases>100&&reconstructions>100&&gcdTests>50&&nonunit>0);

let allMenuTerms=0,deltaCases=0;
const small=[1,2,3,5,6,7,10,11,13], smallSet=new Set(small);
const qCounts=new Map();
for(const a of small)for(const b of small)for(const c of small)for(const d of small){
 const e=a-b-c+d;qCounts.set(e,(qCounts.get(e)??0)+1);
}
for(const delta of [-9,-5,-1,0,1,6,10]){
 let total=0;
 // Choose all true affine colors without assuming an equal witness anchor.
 for(let base=-12;base<=12;base++)for(let l=-24;l<=24;l++)for(let m=-24;m<=24;m++){
  const r=[base,base+l,base+m,base+l+m].map(b=>small.filter(w=>smallSet.has(w-b)));
  if(r.some(a=>!a.length))continue;
  const four=new Set(r[3]);
  for(const a of r[0])for(const b of r[1])for(const c of r[2])
    if(four.has(delta-a+b+c))total++;
 }
 assert.equal(total,(qCounts.get(delta)??0)**2);
 allMenuTerms+=total;deltaCases++;
}
console.log(JSON.stringify({cases,reconstructions,curvatureDirect,affineHits,degenerate,gcdTests,nonunit,deltaCases,allMenuTerms}));
