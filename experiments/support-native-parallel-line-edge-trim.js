'use strict';
// Run: node experiments/support-native-parallel-line-edge-trim.js
const assert = require('node:assert/strict');
const sum = xs => xs.reduce((c, x) => c + x, 0n);
const add = (a,b) => a.map((x,j) => x+b[j]);
const scale = (a,c) => a.map(x => x*c);
const f = (a,k) => sum(a.map(x=>x**3n+k*x));
const key = a => a.join(',');
const roots = a => a.map((x,j)=>j<2?x:-x);
const privateRow = a => roots(a).every(x=>x>0n) && new Set(roots(a).map(String)).size===4;
const privateEdge = (a,b) => new Set(roots(a).concat(roots(b)).map(String)).size===8;

const k0=10374n, d=[1n,12n,-9n,-10n], c=[144n,-1n,0n,0n], t0=4469465n;
const line=Array.from({length:32},(_,j)=>add(c,scale(d,100n+BigInt(j))));
assert.equal(sum(d.map(x=>x**3n)),0n);
assert.equal(sum(d.map((x,j)=>x*x*c[j])),0n);
assert.equal(3n*sum(d.map((x,j)=>x*c[j]**2n))+k0*sum(d),0n);
assert(line.every(x=>privateRow(x)&&f(x,k0)===t0));
assert.equal(new Set(line.map(sum).map(String)).size,line.length);
let fullLive=0, removed=0;
for (const a of line) for(const b of line) if (privateEdge(a,b)) {++fullLive; ++removed;}
assert(fullLive>0&&removed===fullLive);
const p0=5n;
assert.equal(t0%p0,0n);
// A genuine independent full-shift rectangle. This tests the equations on a one-sign
// finite cubic chart; it supplies no hard scaled positive family. Group the physical
// slots in ordinary (+,+,-,-) order, and use full signed shifts.
const T=200n, a=2n,b=-1n,r=2n*T,s=-T+21n;
const step=-2n*(b*r-a*s)/(a**3n+b**3n);
assert.equal(step,12n);
const R=r+b*b*step,S=s-a*a*step;
const k=-(3n*a*r*r+3n*b*s*s+a**3n+b**3n)/(a+b);
const y=[r,R,s,S], u=[a,a,b,b], v=[a,-a,b,-b];
const delta=add(u,v).map(x=>x/2n);
const x=add(y,scale(delta,-1n));
const corners=[x,add(x,u),add(x,v),add(add(x,u),v)];
const t=f(x,k);
assert(t!==0n);
assert(corners.every(q=>privateRow(q)&&f(q,k)===t));
assert(privateEdge(corners[0],corners[1])&&privateEdge(corners[2],corners[3]));
assert(privateEdge(corners[0],corners[2])&&privateEdge(corners[1],corners[3]));
assert(u.every(Boolean)&&v.every(Boolean)&&u[0]*v[1]!==u[1]*v[0]);
assert.equal(sum(y.map((z,j)=>u[j]*v[j]*z)),0n);
const Q4=(p,q)=>sum(y.map((z,j)=>p[j]*(12n*z*z+4n*k+p[j]**2n+3n*q[j]**2n)));
assert.equal(Q4(u,v),0n); assert.equal(Q4(v,u),0n);
assert.equal(4n*f(y,k)+3n*sum(y.map((z,j)=>(u[j]**2n+v[j]**2n)*z)),4n*t);
assert.equal(new Set(corners.map(key)).size,4);
console.log('verified',line.length,'true varying-defect rows,',fullLive,'old rich-line edges removed, and one genuine independent full-shift rectangle at exact level',String(t));
