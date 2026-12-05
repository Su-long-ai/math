'use strict';
const assert = require('node:assert/strict');
const plus = (f,g) => Array.from({length:Math.max(f.length,g.length)},(_,i)=>(f[i]??0n)+(g[i]??0n));
const scale = (c,g) => g.map(x=>BigInt(c)*x);
function prod(f,g) {
  const h = Array(f.length+g.length-1).fill(0n);
  f.forEach((x,i)=>g.forEach((y,j)=>{ h[i+j]+=x*y; }));
  return h;
}
const sq=f=>prod(f,f), cube=f=>prod(f,sq(f)), poly=f=>f.map(BigInt);
const evalp=(f,x)=>f.reduceRight((v,c)=>v*x+c,0n);
const der=f=>f.slice(1).map((x,i)=>x*BigInt(i+1));
function gcdMod(f,g,p) {
  const red=v=>{v=v.map(x=>(x%p+p)%p);while(v.length&&v.at(-1)===0n)v.pop();return v;};
  f=red(f);g=red(g);
  while(g.length) {
    let b=[...f], inv=1n;
    while(inv*g.at(-1)%p!==1n) inv++;
    while(b.length>=g.length) {
      const d=b.length-g.length, c=b.at(-1)*inv%p;
      b=red(plus(b,scale(-c,[...Array(d).fill(0n),...g])));
    }
    [f,g]=[g,b];
  }
  return f;
}
function pointCount(d,p) {
  const red=v=>(v%p+p)%p;
  const squares=new Set(Array.from({length:Number(p)},(_,i)=>red(BigInt(i)**2n)));
  const chi=v=>red(v)===0n?0:squares.has(red(v))?1:-1;
  return Number(p)+1+chi(d.at(-1))+Array.from(
    {length:Number(p)},(_,i)=>chi(evalp(d,BigInt(i)))
  ).reduce((a,b)=>a+b,0);
}
function genusCertificate() {
  const J=1n,K=1n,G=7n,t=-30n,z=2n,h=G-t,V=3n*2n,
    B0=3n*J*J-2n*J-45n,B=B0+V,A=J,S=7n;
  assert.equal(2n**3n-1n**3n-4n**3n+3n**3n,t);
  assert.equal(A*K*K+B*K+h,0n);
  assert.equal((K+2n*A)**2n+3n*S*S,4n*A*A-4n*B);
  assert.equal(J*(G-t)+J*J*K*K+J*K*B0+K*(G-J**3n),0n);
  assert.equal(V,3n*z*(z-J));
  const aa=poly([0,1]),bb=poly([-33,-8,3]),hh=poly([30,12,-6,1]);
  const l1=plus(scale(4,sq(aa)),scale(-1,bb));
  const l0=plus(scale(4,prod(aa,bb)),scale(-1,hh));
  const delta=plus(sq(bb),scale(-4,prod(aa,hh)));
  const n=plus(plus(sq(l0),scale(-4,prod(aa,prod(l0,l1)))),scale(4,prod(bb,sq(l1))));
  assert.deepEqual(delta,poly([1089,408,-182,-24,5]));
  assert.deepEqual(n,poly([-142848,-91944,21276,15052,-1620,-660,89]));
  assert.equal(gcdMod(delta,der(delta),11n).length,1);
  assert.equal(gcdMod(n,der(n),11n).length,1);
  assert.equal(gcdMod(n,prod(aa,l1),11n).length,1);
  for(const p of [13n,19n]) assert.equal(gcdMod(delta,der(delta),p).length,1);
  assert.equal(pointCount(delta,13n),17);
  assert.equal(pointCount(delta,19n),22);
}
function surfaceCertificate() {
  const a=poly([5]),b=poly([-12,-6]),c=poly([-266,12,15]),
    d=poly([60,270,-12,-18]),e=poly([2025,0,-270,0,9]);
  const i=plus(plus(scale(12,prod(a,e)),scale(-3,prod(b,d))),sq(c));
  const j=[scale(72,prod(a,prod(c,e))),scale(9,prod(b,prod(c,d))),
    scale(-27,prod(a,sq(d))),scale(-27,prod(sq(b),e)),scale(-2,cube(c))].reduce(plus,[]);
  assert.deepEqual(i,poly([194416,4416,-19608,-504,441]));
  assert.deepEqual(j,poly([-162907328,-52992,23133888,285984,-880200,-20088,3942]));
  const disc=plus(scale(4,cube(i)),scale(-1,sq(j)));
  assert.equal(disc.length,13);
  assert.equal(disc.at(-1),327525120n);
  assert.equal(gcdMod(disc,der(disc),7n).length,1);
  for(const z of [-7n,0n,2n,11n]) {
    const l=-2n-3n*z,h=-45n+3n*z*z;
    const delta=plus(sq([h,l,3n]),scale(-4,prod([0n,1n],[30n,3n*z*z,-3n*z,1n])));
    assert.deepEqual(delta,[e,d,c,b,a].map(f=>evalp(f,z)));
  }
}
function constantNumeratorCertificate() {
  const t=-30n,a=1n,a0=-23n,b=2n,b1=-23n,b0=0n,c=1n;
  const A=j=>a*j+a0,B=j=>b*j*j+b1*j+b0;
  const N=(j,k)=>t-j**3n-A(j)*k*k-B(j)*k;
  for(let k=-10n;k<=10n;k++) assert.equal(N(-c*k,k),t);
  assert.equal(N(1n,1n),(1n+c)*6n); // Same actual J,K,V witness.
}
genusCertificate(); surfaceCertificate(); constantNumeratorCertificate();
console.log('actual rows, six branch-point certificate, torsion-free surface certificate, constant numerator passed');
