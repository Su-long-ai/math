"use strict";

function P(x) { return x*x*x+x; }
function mod(a,p) { a%=p; return a<0?a+p:a; }
function assert(x,msg){ if(!x) throw new Error(msg); }

const E=[8,33,28,34];
const F=[21,23,15,35];
const roots=E.concat(F);
const q=53, lambda=15;

function row(r){
  const [a,v,b,u]=r;
  return {
    t:P(a)+P(v)-P(b)-P(u),
    d:a+v-b-u,
    Q:a*a+v*v-b*b-u*u
  };
}
const A=row(E), B=row(F);
assert(A.t===-24828 && B.t===A.t,"common exact level");
assert(A.d===-21 && A.Q===-787,"row E moments");
assert(B.d===-6 && B.Q===-480,"row F moments");

const D=A.Q*B.d-B.Q*A.d;
const C1=A.d*B.d*(A.d-B.d);
const N=D+lambda*C1;
assert(D===-5358 && C1===-1890,"D,C1");
assert(N===-33708,"projector integer");
assert(N%(q*q)===0 && N%(q*q*q)!==0,"exact q^2 valuation");
assert(C1%q!==0,"unit denominator");

for(let i=0;i<roots.length;i++) for(let j=i+1;j<roots.length;j++){
  assert(mod(roots[i]-roots[j],q)!==0,"raw collision");
  assert(mod(roots[i]+roots[j],q)!==0,"signed raw collision");
  assert(mod(P(roots[i])-P(roots[j]),q)!==0,"score collision");
  assert(mod(P(roots[i])+P(roots[j]),q)!==0,"signed score collision");
}

// Reduced s = 893/315 and s+15 = 5618/315 = 2*53^2/315.
assert(D*315===C1*893,"reduced secant");
assert(5618===2*q*q,"shifted secant numerator");

console.log(JSON.stringify({
  roots,t:A.t,
  rowE:{d:A.d,Q:A.Q},
  rowF:{d:B.d,Q:B.Q},
  D,C1,lambda,q,N,
  shiftedSecant:"5618/315 = 2*53^2/315",
  signedRawAndScoreIsolation:true
},null,2));
