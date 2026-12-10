'use strict';

const assert = require('node:assert/strict');
const primes = (lo, hi) => {
  const out = [];
  for (let x = Math.max(2,lo); x <= hi; ++x) {
    let prime = true;
    for (let y = 2; y*y <= x; ++y) if (x%y === 0) { prime = false; break; }
    if (prime) out.push(x);
  }
  return out;
};
const residue = (x,q) => ((x%q)+q)%q;
const add = (X,k,y=1) => { X.set(k,(X.get(k)||0)+y); };
const conv = (A,B) => {
  const X = new Map();
  for (const [a,x] of A) for (const [b,y] of B) add(X,a+b,x*y);
  return X;
};
const chord = (A,f,any=()=>true) => {
  const X = new Map();
  for (const x of A) for (const y of A) if (any(x,y)) add(X,f(x)-f(y));
  return X;
};
const coeffIP = (A,B) => {
  let r = 0;
  for (const [k,x] of A) r += x*(B.get(-k)||0);
  return r;
};
const assertSame = (A,B) => {
  assert.equal(A.size,B.size);
  for (const [k,x] of A) assert.equal(x,B.get(k));
};
const collect = (A,q,tag) => {
  const leaves = new Map();
  for (const x of A) {
    const k = residue(tag(x),q);
    if (!leaves.has(k)) leaves.set(k,[]);
    leaves.get(k).push(x);
  }
  return leaves;
};
const addMap = (A,B) => { for (const [k,x] of B) add(A,k,x); };
const scoreIsGood = (a,q,deriv) => {
  for (const p of primes(2,q)) if (q%p===0 && deriv(a)%p===0) return false;
  return true;
};

// Independently enumerate every exact convolution and the marked arithmetic
// frequency identities. Include composite strides and a noninjective score
// reduction on genuinely different active raw residues.
const A0 = Array.from({length:33},(_,j)=>j-13).filter(x=>x!==0);
const f0 = x => x*x*x-7*x;
const der0 = x => 3*x*x-7;
const A = A0.filter((x,i)=>A0.findIndex(y=>f0(y)===f0(x))===i);
const H2 = chord(A,f0), H4 = conv(H2,H2), H6 = conv(H4,H2);
const pooled = new Map(), pooledTr = new Map(), budget = new Map();
let compareTerms = 0, trueMarkedPairs = 0, scoreExtra = 0, constr = 0;
const bank = [5,7,8,9,11,13,16,19,23,25];
for (const q of bank) {
  const raw = collect(A.filter(x=>scoreIsGood(x,q,der0)),q,x=>x);
  const active = [...raw.values()].filter(xs=>xs.length>=2);
  const flat = active.flat();
  const byScore = [...collect(flat,q,f0).values()];
  const Br = new Map(), Bs = new Map(), Cp = new Map();
  for (const leaf of active) {
    const C = chord(leaf,f0);
    assert.equal(leaf.length,C.get(0));
    addMap(Br,C);
    trueMarkedPairs += leaf.length*(leaf.length-1);
  }
  for (const leaf of byScore) {
    const C = chord(leaf,f0);
    addMap(Bs,C); addMap(Cp,conv(C,C));
  }
  // Construct again by directly scanning the actual marked root pairs.
  assertSame(Bs,chord(flat,f0,(x,y)=>residue(f0(x)-f0(y),q)===0));
  assertSame(Br,chord(flat,f0,(x,y)=>residue(x-y,q)===0));
  for (const [d,wt] of Br) assert(wt<=Bs.get(d));
  for (const [d,wt] of Bs) { assert.equal(residue(d,q),0); scoreExtra += wt-(Br.get(d)||0); }
  const Qr = conv(Br,Br), Qs = conv(Bs,Bs);
  for (const [d,x] of Qr) assert(x<=Qs.get(d));
  assert(coeffIP(Qr,H4)<=coeffIP(Qs,H4));
  assert(coeffIP(Br,H6)<=coeffIP(Bs,H6));
  for (const [d,x] of Qs) {
    assert.equal(residue(d,q),0);
    if (d) add(budget,d,1);
    compareTerms++;
  }
  for (const d of Cp.keys()) assert.equal(residue(d,q),0);
  addMap(pooled,Qs);
  addMap(pooledTr,Cp);
  if (active.length) constr++;
}
assert(constr>=6);
assert(scoreExtra>0);
const sq = (B,skip0=false) => [...B].reduce((s,[k,x])=>s+(k===0&&skip0?0:x*x),0);
const directSigned = {sum:new Map(),diff:new Map()};
for (const q of bank) for (const x of A) for (const y of A) {
  if (x===y || (x-y)%q!==0) continue;
  add(directSigned.sum,f0(x)+f0(y));
  add(directSigned.diff,f0(x)-f0(y));
}
assert.equal([...directSigned.sum.values()].reduce((a,b)=>a+b,0),
             [...directSigned.diff.values()].reduce((a,b)=>a+b,0));
assert(directSigned.sum.get(0)>0);
for (const [s,n] of directSigned.sum) {
  if (s===0) continue;
  for (const x of A) for (const y of A) {
    if (f0(x)+f0(y)!==s) continue;
    assert(x+y!==0 && s%(x+y)===0);
  }
}
const counts = [...pooled].reduce((s,[k,x])=>s+(k===0?0:x*x),0);
assert.equal(sq(pooled,true),counts);
const byDivisor = new Map();
for (const [d,b] of budget) {
  const cap = bank.filter(q=>d%q===0).length;
  assert(b<=cap && cap>0);
  add(byDivisor,cap);
}
for (const d of pooledTr.keys()) assert(d===0 || bank.some(q=>d%q===0));

// Signed, shifted modular labels are not the physical signs. Compare actual
// mixed equality counts with the score-leaf B_q^2 majorant on each modulus.
const FP = new Map(), FN = new Map();
for (const x of A) { add(FP,f0(x)); add(FN,-f0(x)); }
const F13 = conv(conv(FP,FN),conv(FN,FN));
let signedMixedModuli=0, signedMixedTrue=0;
for (const q of bank) {
  const good=A.filter(x=>scoreIsGood(x,q,der0));
  const activeScores=new Set(), P1=new Map(), P2=new Map();
  for (const x of good) for (const y of good) {
    if (x===y) continue;
    if (f0(x)+f0(y)-19!==0 && residue(f0(x)+f0(y)-19,q)===0) {
      activeScores.add(residue(f0(x),q)); activeScores.add(residue(f0(y),q));
      add(P1,f0(x)-f0(y));
    }
    if (f0(x)-f0(y)-5!==0 && residue(f0(x)-f0(y)-5,q)===0) {
      activeScores.add(residue(f0(x),q)); activeScores.add(residue(f0(y),q));
      add(P2,f0(x)+f0(y));
    }
  }
  const active=good.filter(x=>activeScores.has(residue(f0(x),q)));
  const B=new Map();
  for(const E of collect(active,q,f0).values()) addMap(B,chord(E,f0));
  const exact=coeffIP(conv(P1,P2),F13);
  assert(exact<=coeffIP(conv(B,B),H4));
  if(exact>0) signedMixedModuli++;
  signedMixedTrue+=exact;
}
assert(signedMixedModuli>0);

// Actual 8-distinct equality with different within-pair signs and multiple
// doubled patterns. These are not selected from abstract modular colours.
const universal = [0,4,7,11,1,2,9,10];
assert.equal(universal.slice(0,4).reduce((s,x)=>s+f0(x),0),universal.slice(4).reduce((s,x)=>s+f0(x),0));
const pattern = (xs,p) => [...collect(xs,p,x=>x).values()].map(v=>v.length).sort((a,b)=>b-a);
assert.deepEqual(pattern(universal,5),[2,2,2,2]);
assert.deepEqual(pattern(universal,7),[2,2,2,1,1]);
assert.deepEqual(pattern(universal,11),[2,1,1,1,1,1,1]);
const triple = [1,-1,14,-14,27,-27,3,-3];
assert.equal(triple.slice(0,4).reduce((s,x)=>s+f0(x),0),triple.slice(4).reduce((s,x)=>s+f0(x),0));
assert.deepEqual(pattern(triple,13),[3,3,1,1]);

// Enumerate genuine same-cubic-score quartets of the scaled endpoint alphabet.
// Full asymptotic lower belongs to the proof, not this finite fixture.
const N=57, m=127;
const P=primes(Math.floor(N/2)+1, Math.ceil(3*N/4)-1);
const cubes=Array.from({length:N+1},(_,x)=>x*x*x);
const bins=new Map();
const labelSets=(v)=>P.filter(p=>v.some((a,i)=>v.slice(i+1).some(b=>b-a===p)));
for (let a=1;a<=N;++a) for (let b=a+1;b<=N;++b)
for (let c=b+1;c<=N;++c) for (let d=c+1;d<=N;++d) {
  const v=[a,b,c,d], marks=labelSets(v);
  if (!marks.length) continue;
  const score=cubes[a]+cubes[b]+cubes[c]+cubes[d];
  if(!bins.has(score)) bins.set(score,[]);
  bins.get(score).push({v,marks});
}
let realSixSingleton=0, twoNative=0, example=null;
for (const list of bins.values()) {
  for (let i=0;i<list.length;++i) for (let j=0;j<list.length;++j) {
    if (i===j) continue;
    const x=list[i], y=list[j];
    const v=x.v.concat(y.v);
    if (new Set(v).size!==8) continue;
    for (const p of x.marks) {
      if(v.includes(p)||pattern(v,p).join(',')!=='2,1,1,1,1,1,1') continue;
      assert(y.marks.every(q=>q!==p));
      const physical=v.map(t=>BigInt(m*t));
      const score=(z)=>z*z*z;
      assert.equal(physical.slice(0,4).reduce((a,b)=>a+score(b),0n),
                   physical.slice(4).reduce((a,b)=>a+score(b),0n));
      assert(physical.every(z=>z%BigInt(p)!==0n));
      assert.deepEqual(pattern(v.map(t=>m*t),p),[2,1,1,1,1,1,1]);
      realSixSingleton++;
      twoNative+=y.marks.length;
      example ||= {p,q:y.marks[0],indices:v,physical:v.map(t=>m*t)};
    }
  }
}
assert(realSixSingleton>0);
console.log(JSON.stringify({activeModuli:constr, trueMarkedPairs, sameScoreDifferentRawPairs:scoreExtra, pooledCoefficientTerms:compareTerms, pooledTwoPairNonzeroL2Squared:counts, tripleSupport:pooledTr.size, endpointN:N, endpointPrimes:P, markedEndpointBins:bins.size, genuineSinglePairOctets:realSixSingleton, genuineTwoMarkCertificates:twoNative, example}));
