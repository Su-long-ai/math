"use strict";

function f(x) { return x*x*x + x; }

function mod(a,p) {
  const r = a % p;
  return r < 0 ? r + p : r;
}

function assert(cond,msg) {
  if (!cond) throw new Error(msg);
}

const roots = [1,2,3,6,21,22,27];
const R  = { a:2,  x:1, b:3,  c:6  };
const Rp = { a:27, x:1, b:21, c:22 };
const lambda = 10;
const q = 251;

function row(r) {
  const t = f(r.a)+f(r.x)-f(r.b)-f(r.c);
  const d = r.a+r.x-r.b-r.c;
  const Q = r.a*r.a+r.x*r.x-r.b*r.b-r.c*r.c;
  return {t,d,Q};
}

const u = row(R), v = row(Rp);
assert(u.t === -240 && v.t === -240, "exact common level");
assert(u.d === -6 && u.Q === -40, "first moments");
assert(v.d === -15 && v.Q === -195, "second moments");

const D = u.Q*v.d - v.Q*u.d;
const C1 = u.d*v.d*(u.d-v.d);
const N = D + lambda*C1;
assert(D === -570 && C1 === 810 && N === 7530, "projector integer");
assert(N % q === 0 && C1 % q !== 0, "true unit secant witness");
assert(mod(u.d-v.d,q) !== 0, "ordinary moments remain distinct");
assert(mod(u.Q-v.Q,q) !== 0, "quadratic moments remain distinct");

// signed raw isolation
for (let i=0;i<roots.length;i++) for (let j=i+1;j<roots.length;j++) {
  assert(mod(roots[i]-roots[j],q) !== 0, "raw collision");
  assert(mod(roots[i]+roots[j],q) !== 0, "signed raw collision");
}

// signed score isolation
for (let i=0;i<roots.length;i++) for (let j=i+1;j<roots.length;j++) {
  assert(mod(f(roots[i])-f(roots[j]),q) !== 0, "score collision");
  assert(mod(f(roots[i])+f(roots[j]),q) !== 0, "signed score collision");
}

// direct projective equality, avoiding modular division only in the test:
const lhs = mod(u.Q*v.d + lambda*u.d*v.d*u.d, q);
const rhs = mod(v.Q*u.d + lambda*u.d*v.d*v.d, q);
assert(lhs === rhs, "projective collision");

console.log(JSON.stringify({
  roots, q, lambda, t:u.t,
  row1:{d:u.d,Q:u.Q}, row2:{d:v.d,Q:v.Q},
  D,C1,N,
  dDifferenceModQ:mod(u.d-v.d,q),
  QDifferenceModQ:mod(u.Q-v.Q,q),
  signedRawAndScoreIsolation:true
}, null, 2));
