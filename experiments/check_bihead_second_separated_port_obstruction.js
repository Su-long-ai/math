'use strict';
// node experiments/check_bihead_second_separated_port_obstruction.js
const assert = require('node:assert/strict');
const E = [[38n,127n,19n,126n],[38n,19n,127n,126n]];
const F = [[45n,124n,7n,122n],[45n,106n,70n,113n]];
const C = 6n, Q = 2n, p0 = [191n,491n,311n,59n];
const gs = [-178012n,-893620n,1863512n,1147904n];
const vs = [-42769n,299888n,-2084293n,-1741636n];
const g0 = [1n,4n,1n,4n];
const cube = x => x*x*x;
const abs = x => x<0n ? -x : x;
const mod = (x,p) => (x%p+p)%p;
function prime(p) {
  if(p<2n) return false;
  for(let d=2n;d*d<=p;d++) if(p%d===0n) return false;
  return true;
}
function gcd(a,b) {
  a=abs(a); b=abs(b);
  while (b!==0n) [a,b]=[b,a%b];
  return a;
}
function signedIsolated(raw,p) {
  const R = raw.map(x => mod(x,p)).map(x => x*2n>p ? p-x : x);
  return !R.includes(0n) && new Set(R).size === R.length;
}
const support = [...new Set([...E.flat(),...F.flat()])];
const G = ([x,y]) => cube(x)-cube(y);
const W = ([x,,X]) => cube(x)-cube(X);
const level = ([x,y,X,Y]) => cube(x)-cube(y)-cube(X)+cube(Y);
assert(E.every(row => row[0]===38n) && F.every(row => row[0]===45n));
for(const row of [...E,...F]) {
  assert.equal(level(row),C);
  assert(G(row)!==0n && G(row)!==C);
  assert.equal(mod(G(row),Q),1n);
}
assert.equal(new Set(p0).size,4);
for(let i=0;i<2;i++) for(let l=0;l<2;l++) {
  const e=E[i], f=F[l], n=2*i+l, p=p0[n];
  const [x,y,X,Y]=e,[u,v,U,V]=f;
  const raw=[...e,...f];
  assert.equal(new Set(raw).size,8);
  assert(prime(p) && p>BigInt(support.length));
  assert(signedIsolated(raw,p)); assert(signedIsolated(raw.map(cube),p));
  assert(signedIsolated(support,p)); assert(signedIsolated(support.map(cube),p));
  const g=G(e)-G(f), w=W(e)-W(f);
  assert.equal(g,gs[n]); assert.equal(w,vs[n]); assert.equal(gcd(g,w),g0[n]);
  assert.equal(mod(g,Q*p),0n);
  assert(gs.every((v,m) => m===n || mod(v/Q,p)!==0n));
  const A=x-u, B=y-v, c=X-U, d=Y-V;
  const j=x-y, r=X-Y, k=u-v, s=U-V;
  const N=w*(A*B-c*d), D=(A-c)*(B-d);
  const I=C*(j-r)*k*s*(k-s)*(j*k-r*s);
  assert.notEqual(mod(N,p),0n); assert.notEqual(mod(D,p),0n); assert.notEqual(mod(I,p),0n);
  assert.equal((c*(B-d)+B*(A-c)),A*B-c*d);
  assert.equal(cube(y)-cube(v),cube(x)-cube(u)-g);
  assert.equal(cube(Y)-cube(V),cube(X)-cube(U)-g);
  assert(w%p!==0n && g0[n]<5n);
}
console.log('PASS: four old-private, signed-isolated live octets; joint lag/vertical gcd 1,4,1,4.');
