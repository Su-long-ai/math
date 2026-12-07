// Exact arithmetic only: one true original two-prime fixture, then separate polynomial stress tests.
const assert = require("node:assert/strict");
const f=x=>x*x*x, mod=(x,p)=>(x%p+p)%p, sq=x=>x*x;
const pack=(x,y,X,Y)=>({X:[x,y,X,Y],G:f(x)-f(y),C:f(x)-f(y)-f(X)+f(Y),j:x-y,r:X-Y});
const P=(j,r,k,s)=>k*s*(k-s)*(j*k-r*s);
const E=pack(12n,10n,88n,85n), F=pack(34n,33n,109n,107n), p=29n, Q=13n;
const oldLag=E.G-F.G;
assert.equal(oldLag,-2639n); assert.equal(oldLag%(p*Q),0n);
assert.equal(E.C,F.C); assert.equal(E.j-E.r,-1n); assert.equal(F.j-F.r,-1n);
assert.equal(new Set(E.X.concat(F.X).flatMap(x=>[mod(x,p),mod(-x,p)])).size,16);
const [x,y,X,Y]=E.X,[u,v,U,V]=F.X;
const a=x-u,b=y-v,c=X-U,d=Y-V;
const Hd=(a-c)*(b-d),Hn=(a*b-c*d)*(f(x)-f(X)-f(u)+f(U));
const I=E.C*(E.j-E.r)*P(E.j,E.r,F.j,F.r);
assert.deepEqual([Hd,Hn,I],[1n,25343164n,532952n]);
assert.notEqual(mod(Hd*Hn*I,p),0n); assert.notEqual(mod(Hd*Hn*I,Q),0n);
const feature=(k,s)=>[k*k*s*(k-s),k*s*s*(k-s)];
assert.deepEqual(feature(F.j,F.r),feature(-F.j,-F.r));
let cubicPairs=0, checkedCubics=0, quarticPairs=0, nonsymmetric=0, symmetric=0, reflectionPairs=0;
const ints=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>BigInt(lo+i));
for (const j of ints(-5,5)) for (const r of ints(-5,5)) for (const e of ints(-6,6)) {
 if (!j||!r||j===r||!e) continue;
 const d=j-r, seen=new Map; checkedCubics++;
 for (const k of ints(-25,25)) {
  const s=k-e, q=P(j,r,k,s);
  if (!q) continue;
  for (const z of seen.get(q)||[]) {
   const A=3n*d*k+e*(r-d),B=3n*d*z+e*(r-d);
   assert.equal(A*A+A*B+B*B,3n*e*e*(r*r+r*d+d*d));
   const [u,v]=feature(k,s);
   assert.equal(j*u-r*v,q);
   assert.equal(P(j,r,-k,-s),q); reflectionPairs++; cubicPairs++;
  }
  if (!seen.has(q)) seen.set(q,[]);
  seen.get(q).push(k);
 }
}
for (const lam of [-4n,-2n,-1n,2n,3n]) for (const mu of [-5n,-3n,-2n,1n,2n,3n,4n]) {
 const bad=new Set();
 for (const j of ints(-7,7)) for (const r of ints(-7,7)) {
  if (!j||!r||j===r||j===r*lam) continue;
  // Multiply the exact product k*(lam*k+mu)*((1-lam)*k-mu)*((j-r*lam)*k-r*mu).
  let c=[1n];
  for (const [v0,v1] of [[0n,1n],[mu,lam],[-mu,1n-lam],[-r*mu,j-r*lam]]) {
   const v=Array(c.length+1).fill(0n);
   c.forEach((w,i)=>{v[i]+=w*v0;v[i+1]+=w*v1});c=v;
  }
  const [ ,a1,a2,a3,a4]=c;
  const DD=64n*a4*a4*a1-32n*a4*a2*a3+8n*a3*a3*a3;
  const B=16n*a4*a2-6n*a3*a3;
  if (!DD) {
   symmetric++;
   // Reduced j/r labels; roots-mean pairing gives at most 3 such directions.
   let a=j,b=r; if (b<0n) { a=-a; b=-b; }
   const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
   const g=gcd(a,b); bad.add(a/g+"/"+b/g); continue;
  }
  nonsymmetric++;
  const hits=new Map;
  for (const k of ints(-28,28)) {
   const q=P(j,r,k,lam*k+mu); if (!q) continue;
   for (const l of hits.get(q)||[]) {
    const t=4n*a4*k+a3,T=4n*a4*l+a3;
    // In (4*a4)^4 P/a4, coefficients at t^4,t^2,t^1 are 1,B,DD.
    assert.equal((t+T)*(sq(t)+sq(T)+B),-DD);
    assert.notEqual(t+T,0n);
    assert.equal(DD%(t+T),0n); quarticPairs++;
   }
   if (!hits.has(q)) hits.set(q,[]);
   hits.get(q).push(k);
  }
 }
 assert.ok(bad.size<=3);
}
assert.ok(cubicPairs>0&&quarticPairs>0&&symmetric>0);
console.log(JSON.stringify({trueRows:2, trueEightPrivateNativePair:1, p:String(p), Q:String(Q), liveHAndI:true,
    cubicCases:checkedCubics,cubicPairs,quarticFamilies:nonsymmetric,symmetricFamilies:symmetric,quarticPairs,reflectionPairs,
    caveat:"polynomial stress families are not additional physical cubic rows"}));
