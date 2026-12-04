"use strict";
const assert = require("node:assert/strict");
const mod = (a, p) => ((a % p) + p) % p;
const power = (a, k, p) => { let z = 1; for (; k; k >>= 1, a = mod(a*a,p)) if (k&1) z = mod(z*a,p); return z; };
const gcd = (a,b) => { a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a; };
const f = (x,k) => x*x*x+k*x;
const labels = ([x,y,u,v],k) => {
  const d=x+v-y-u, Q=x*x+v*v-y*y-u*u, t=f(x,k)+f(v,k)-f(y,k)-f(u,k);
  const g=Math.sign(d)*gcd(d,Q);
  return {d,Q,t,A:Q/g,B:d/g,g};
};
const mon = (z,D,A,B) => 2*B*z-A-B*D;

// Exact signed-shift polynomial identity and pivot remainder over the integers.
let checked=0;
for (const k of [-11,0,5]) for(let x=-7;x<=12;x++) for(let y=-7;y<=12;y++)
for(let u=-7;u<=12;u++) for(let v=-7;v<=12;v++) {
  if (new Set([x,y,u,v]).size!==4) continue;
  const {d,Q,t,A,B,g}=labels([x,y,u,v],k);
  if (!d || !t) continue;
  const norm=B*B*(d*d*d+4*k*d-4*t)+3*d*A*A;
  const U=mon(x,d,A,B), I=mon(v,d,A,B);
  assert.equal(3*d*U*I-norm,0);
  assert.equal(3*d*mon(y,-d,A,B)*mon(u,-d,A,B)-norm,0);
  assert.notEqual(norm,0);
  assert.equal(mod(2*t,Math.abs(g)),0);
  const c=d*(2*x-d)-Q;
  assert.equal(c,-2*(v-y)*(v-u));
  assert.notEqual(c,0);
  assert.equal(3*c*(v-d+x)-2*(f(x,k)-f(x-d,k)-t),0);
  assert.equal(gcd(U,B),1);
  assert.equal(mod(4*(f(x,k)-f(x-d,k)-t),Math.abs(U)),0);
  // An adaptive nonzero polyheight quadratic predictor passing through this row.
  const C=A*A+B*B*(d*d-2*d), polynomial=z=> B*B*(z*z+d*d-2*d)-C;
  assert.equal(mod(polynomial(2*x-d),Math.abs(U)),0);
  checked++;
}

const E=[2,165,238,262], F=[76,81,91,95], p=23, k=0;
const A=[...E,...F], S=A.flatMap(x=>[x,-x]);
for(const fn of [x=>x,x=>f(x,k)]) assert.equal(new Set(S.map(x=>mod(fn(x),p))).size,S.length);
const e=labels(E,k), b=labels(F,k);
assert.equal(e.t,11339);assert.equal(e.t,b.t);assert.equal(e.t%p,0);
assert.notEqual(e.d,b.d);assert.notEqual(e.Q*b.d,b.Q*e.d);
assert.equal(mod(e.d-b.d,p),0);assert.equal(mod(e.Q-b.Q,p),0);
const d=mod(e.d,p), rho=mod(e.Q*power(d,p-2,p),p);
const N=mod((d*d+3*rho*rho+4*k-4*mod(e.t,p)*power(d,p-2,p))*power(3,p-2,p),p);
assert.notEqual(N,0);
for (const [x,y,u,v] of [E,F]) {
  const pivot=mod(2*x-rho-d,p);assert.notEqual(pivot,0);
  const vv=mod((rho+d+N*power(pivot,p-2,p))*power(2,p-2,p),p);
  assert.equal(vv,mod(v,p));
  const Sm=mod(x+vv-d,p);
  const Qm=mod(x*x+vv*vv-d*rho,p);
  const Pm=mod((Sm*Sm-Qm)*power(2,p-2,p),p);
  const roots=Array.from({length:p},(_,j)=>j).filter(j=>mod(j*j-Sm*j+Pm,p)===0);
  assert.deepEqual(roots,[mod(y,p),mod(u,p)].sort((a,b)=>a-b));
}
console.log(JSON.stringify({checked,t:e.t,p,n:A.length,d,rho,E,F,exact:[e,b]}));
