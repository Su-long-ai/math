#!/usr/bin/env node
"use strict";

// BigInt checks of the exact covariants on actual cubic root triples.
// This does not test analytic heights or the 3-descent input.
const fail = (label) => { throw new Error(label); };
const abs = x => x < 0n ? -x : x;
const gcd = (a,b) => b ? gcd(b,a%b) : abs(a);
const cube = x => x*x*x;
const evalp = (c,s) => c.reduce((u,v)=>u*s+v,0n);
function cubic(a,b,x,y,shift) {
  return [cube(a)-cube(b), 3n*(a*a*x-b*b*y), 3n*(a*x*x-b*y*y),
    cube(x)-cube(y)-shift];
}
function data(a,b,x,y,shift,s) {
  const [A,B,C,D] = cubic(a,b,x,y,shift);
  const P=B*B-3n*A*C;
  const Q=B*C-9n*A*D;
  const R=C*C-3n*B*D;
  const U=2n*B*B*B-9n*A*B*C+27n*A*A*D;
  const disc=B*B*C*C-4n*A*C*C*C-4n*B*B*B*D-27n*A*A*D*D+18n*A*B*C*D;
  const f=evalp([A,B,C,D],s);
  const fp=evalp([3n*A,2n*B,C],s);
  const h=evalp([P,Q,R],s);
  if (h !== fp*fp-3n*f*(3n*A*s+B)) fail("Hessian");
  const g=2n*fp*h-3n*f*(2n*P*s+Q);
  if (4n*cube(h)-g*g !== 27n*disc*f*f) fail("Cayley identity");
  if (27n*A*A*disc !== 4n*cube(P)-U*U) fail("depressed discriminant");
  const d0=a*y-b*x;
  const S=cube(a)+cube(b);
  if (P !== 9n*a*b*d0**2n) fail("fixed line invariant");
  if (U !== -27n*(S*cube(d0)+A*A*shift)) fail("parallel line invariant");
  if (disc !== -27n*((cube(d0)+S*shift)**2n-4n*cube(a*b)*shift*shift))
    fail("parallel line discriminant");
  return {f,h,g,disc,P,U};
}
let good=0, signed=0, singular=0, translated=0;
for (let a=-4n;a<=4n;a++) for (let b=-4n;b<=4n;b++) {
  if (!a || !b || a===b || gcd(a,b)!==1n) continue;
  for (let s=-4n;s<=4n;s++) for(let j=1n;j<=15n;j++) {
    const x=35n+j, y=61n+2n*j, X=a*s+x, Y=b*s+y, z=13n+j+s;
    if (X<=0n || Y<=0n || z<=0n || X===Y || X===z || Y===z) continue;
    const shift=cube(X)-cube(Y)-cube(z);
    const u=data(a,b,x,y,shift,s);
    if (u.f!==cube(z)) fail("exact physical roots");
    if (16n*u.g*u.g!==64n*cube(u.h)-432n*u.disc*z**6n) fail("Mordell lift");
    if (u.disc===0n) singular++; else good++;
    const v=data(-b,-a,y,x,-shift,-s);
    if (v.f!==cube(-z) || v.disc!==u.disc) fail("signed real lift");
    signed++;
    const m=7n;
    const w=data(a,b,a*m+x,b*m+y,shift,s-m);
    if (w.f!==u.f || w.h!==u.h || w.g!==u.g || w.disc!==u.disc ||
        w.P!==u.P || w.U!==u.U) fail("change of literal basepoint");
    translated++;
  }
}
{
  // Taken at s=21: (X,Y,z)=(115,83,105). Double root at 0,
  // simple root -62/3, both actual slopes nonzero and unequal.
  const a=4n,b=1n,x=31n,y=62n,z=105n,s=21n;
  const shift=cube(x)-cube(y);
  const u=data(a,b,x,y,shift,s);
  if (u.disc || u.f!==cube(z) || cubic(a,b,x,y,shift).join()!=="63,1302,0,0")
    fail("nontrivial singular physical record");
  singular++;
}
{
  // The triple-root obstruction: F(s)=7(s+2)^3.
  const c=cubic(2n,1n,4n,2n,0n);
  if(c.join()!=="7,42,84,56" || data(2n,1n,4n,2n,0n,17n).disc)
    fail("triple root");
}
if (!good || !singular) fail("no actual fixture");
const result={smooth:good,singular,signed,translated};
if(typeof console!=="undefined") console.log(result);
result;
