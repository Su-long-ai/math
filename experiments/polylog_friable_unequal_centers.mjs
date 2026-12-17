// Exact finite replay of the center arithmetic and fixed-exponent ledgers.
// Run: node experiments/polylog_friable_unequal_centers.mjs
// This does not numerically verify any analytic asymptotic estimate.
function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
const mod = (n, m) => (n % m + m) % m;
const ceil = Math.ceil;
const check = (ok, description) => {
  if (!ok) throw new Error(description);
};
const gcdGroups = new Map();
let tuples = 0, cancellations = 0, sampled = 0;
const labels = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
const scales = [2, 4, 7, 10];
const K = 11;
const T = 1700;

for (const C of labels) for (const D of labels) if (gcd(C, D) === 1)
for (const Q of scales) for (const N of scales) {
  // Native label magnitudes and resolution don't need to match the
  // asymptotic box for the following exact identities.
  const width1 = 2 / T, width2 = 3 / T;
  for (let q = Q; q < 2*Q; q++) for (let n = N; n < 2*N; n++)
  for (let a = 0; a < C*q; a++) if (gcd(a, q) === 1)
  for (let k = -K; k <= K; k++) if (k && (a*D*n-k) % (C*q) === 0) {
    const b = (a*D*n-k) / (C*q);
    if (gcd(b, n) !== 1) continue;
    tuples++;
    const L1 = gcd(a,C), L2 = gcd(b,D), C0 = C/L1, D0 = D/L2;
    const a1 = a/L1, b1 = b/L2;
    const k0 = a1*D0*n-b1*C0*q;
    const g0 = gcd(C0*q,D0*n), e0 = gcd(g0,D0), f0 = gcd(g0,C0);
    const a0 = mod(a1,q);
    check(k === L1*L2*k0 && k0 !== 0 && k0 % g0 === 0, "canceled determinant");
    check(e0 === gcd(q,D0) && f0 === gcd(n,C0) && g0 % (e0*f0) === 0,
      "exact native intersections in the reduced denominator gcd");
    check(gcd(L1,q) === 1 && gcd(L2,n) === 1 && gcd(a0,q) === 1 &&
      mod(L1*a0,q) === mod(a,q), "permutation of reduced numerators");
    check(mod(a0*D0*n-k0,q) === 0, "one numerator residue progression");
    const j = (a1-a0)/q;
    check(mod(j*D0*n-(k0-a0*D0*n)/q,C0) === 0, "native lift congruence");
    if (L1*L2 > 1) cancellations++;
    const key = [C,D,Q,N,L1,L2,q,a0,g0].join(":");
    const old = gcdGroups.get(key);
    const bound = 2*Math.floor(K/(L1*L2*g0))*ceil(N*e0/q)*f0;
    if (old) { old.count++; check(bound >= old.bound, "invariant group bound"); }
    else gcdGroups.set(key,{count:1,bound});

    const left = a/(C*q), right = b/(D*n);
    const lo = Math.max(left-width1,right-width2);
    const hi = Math.min(left+width1,right+width2);
    if (lo <= hi) {
      // Both endpoints and midpoint are legitimate common samples.
      for (const theta of [lo,(lo+hi)/2,hi]) {
        const z = C*theta;
        const liftedOther = a/q-k/(D*q*n);
        check(Math.abs(z-liftedOther) <= C*width2+1e-10, "physical projected sample");
        check(mod(liftedOther*D*q*n - b*C*q, D*q*n) < 1e-7 ||
          Math.abs(liftedOther*D*q*n-b*C*q) < 1e-7, "correct projected center");
        sampled++;
      }
    }
  }
}
for (const {count,bound} of gcdGroups.values()) {
  check(count <= bound, "true reduced-numerator multiplicity");
}

// Native gcd weights in the small residual common-center sector.
const smooth = (n) => {
  for (const p of [2,3,5,7]) if (n % p === 0) n /= p;
  return n === 1;
};
const roots = Array.from({length:110},(_,i)=>i+1).filter(smooth);
let commonWeights = 0;
for (const C of [6,10,15]) for (const D of [7,11,13]) {
  for (const x of roots) for (const xp of roots)
  for (const z of roots) for (const zp of roots) {
    const s = C*(x-xp)+D*(z-zp);
    for (const m1 of [1,C]) for (const m2 of [1,D]) {
      check(gcd(s,m1*m2) === gcd(z-zp,m1)*gcd(x-xp,m2), "true two-shore gcd identity");
      commonWeights++;
    }
  }
}

// Exponent algebra: dense deterministic mesh and strict sample payments.
const rho = 1/12 - 0.00002, beta = 0.75 - 0.0000025;
const gamma = beta - 1/3;
let boxes = 0, transitionPayments = 0, commonPayments = 0;
for (let c=0.110; c <= 1.5*rho+1e-12; c+=0.002)
for (let d=0.111; d <= 1.5*rho+1e-12; d+=0.002)
for (let r=0.23; r <= (1-c)/2+1e-12; r+=0.006)
for (let s=0.23; s <= (1-d)/2+1e-12; s+=0.006)
for (const a of [0.03,0.15,r]) for (const b of [0.04,0.14,s]) {
  const v = c+d, t = v-2*rho, kap = r+s+v-1, x = r-a, y = s-b;
  if (kap-Math.min(x,y) < -1e-12) continue;
  boxes++;
  const k = kap-Math.min(x,y);
  const mu = Math.max(k,kap+s-r-y), nu = Math.max(k,kap+r-s-x);
  check(Math.min(x,y)+(mu+nu)/2 <= kap+Math.abs(r-s)/2+1e-11,
    "physical sample multiplicities and width");
  const Du = Math.max(0,gamma*(1-c)-r), Dv = Math.max(0,gamma*(1-d)-s);
  const rel = 2*t - (1+beta)*v/2 + kap + Math.abs(r-s)/2-(Du+Dv)/2;
  if (kap < .015) {
    check(rel < 0, "uniform unequal transition payment");
    transitionPayments++;
  }
}
for (let v=0.22; v <= 3*rho+1e-12; v+=0.00125) {
  const t=v-2*rho, k0=.123;
  check(2/3-v/2+k0/3-beta+2*t < 0, "small common residual denominator payment");
  check(2*t-(1+beta)*v/2 < 0, "common-cover zero term");
  const p=.123;
  check(2/3-beta+rho/2+p/3 < 0 && 1/2-beta+3*rho/4+p < 0,
    "small one-shore denominator payment");
  commonPayments++;
}
check(.124-.08 < 5/96 && .12-.04-.04 < 5/96,
  "two genuinely deeper arithmetic sectors");
check(tuples > 1000 && cancellations > 100 && sampled > 100 && transitionPayments > 100,
  "replay exercised the intended sectors");
console.log(JSON.stringify({tuples,cancellations,sampled,reducedGroups:gcdGroups.size,
  commonWeights,boxes,transitionPayments,commonPayments}));
