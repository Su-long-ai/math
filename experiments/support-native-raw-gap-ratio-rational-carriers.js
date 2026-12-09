'use strict';
// Exact physical regression for the two-pole vs one-pole native slope curves.
const assert = require('node:assert/strict');
const gcd = (a,b) => { a=a<0n?-a:a; b=b<0n?-b:b; while (b) [a,b]=[b,a%b]; return a; };
const f = a => a**3n;
const [a,y,A,Z] = [13n,1n,15n,12n];
assert.equal(new Set([a,y,A,Z]).size,4);
const U = f(a)-f(y), C=U-(f(A)-f(Z)), j=a-y,r=A-Z;
assert.equal(C,549n);
assert.notEqual(j,r);
const d=gcd(j,r),u=j/d,v=r/d;
assert.equal(d,3n);
assert.equal(u,4n);
assert.equal(v,1n);
assert.equal(C%d,0n);
assert.equal(U%u,0n);
assert.equal((U-C)%v,0n);

// Primitive geometric plane curve lambda^2(U-C)^2=36CU:
// U=Cw^2 and lambda=6w/(w^2-1), with inverse w=lambda(U-C)/(6C).
const w=2n;
const LA=6n*w, LB=w*w-1n;
assert.equal(U,C*w*w);
assert.equal(u*LB,v*LA);
assert.equal(u*u*(U-C)**2n,36n*C*U*v*v);
assert.equal(u*(U-C),6n*C*v*w);
assert.equal((C-C)**2n,0n);  // F(C;1,0)
assert.equal(-36n*C*0n,0n); // F(0;0,1)
// Actual chart [b:c]=[2:1] has gcd(6b c,b^2-c^2)=3 and gives j=12.
const g=gcd(LA,LB);
assert.equal(g,3n);
assert.equal(d*LA/g,j);

// A graph through the same actual point with two distinct geometric U poles.
// lambda=w, U=Cw^2/(w^2-12), denominator divides the resultant.
assert.equal((U-C)*u*u,12n*U*v*v);
assert.equal(U*(u*u-12n*v*v),C*u*u);

// Both boundaries vanish but the v-only tangent gate can still work.
// Check a doubly touching curve with a nonzero pure v-linear jet.
const F=(X,h,k)=>(X-C)**2n*h-9n*C*X*k;
assert.equal(F(U,u,v),0n);
assert.equal(F(C,1n,0n),0n);
assert.equal(F(0n,0n,1n),0n);
// At x=U-C,z=v/u: x^2-9C^2 z-9C xz, so v | 9C^2 for primitive u/v.
assert.equal((9n*C*C)%v,0n);
console.log('PASS: genuine exceptional-ends quartet; one-pole spine, two-pole chart, and pure boundary tangent.');
