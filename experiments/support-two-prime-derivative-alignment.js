'use strict';
const assert = require('node:assert/strict');
const p = 101, q = 107, L = 23;
const M = (p * L) ** 2;
const good = (x, r) => {
  const a = x % r, d = Math.floor(x/r) % r;
  return a !== 0 && (a*a*d)%r >= 1 && (a*a*d)%r <= L;
};
const usedP = new Set(), usedQ = new Set(), A = [];
for (let up = 1; up < p*p; up++) {
  if (!good(up,p)) continue;
  for (let x = up; x <= M; x += p*p) {
    const uq = x % (q*q);
    if (!good(uq,q) || usedQ.has(uq)) continue;
    usedP.add(up);
    usedQ.add(uq);
    A.push(x);
    break;
  }
}
assert.equal(A.length, usedP.size);
assert.equal(A.length, usedQ.size);
assert.equal(new Set(A).size, A.length);
assert.ok(A.length > 1500);
const data = [];
for (const r of [p,q]) {
  const rr = BigInt(r), rr2 = rr*rr;
  const R = Array.from({length:r}, () => []);
  for (const x of A) R[x%r].push(x);
  assert.ok(R.every(z => z.length <= L));
  const H = Array(r).fill(0n);
  let N=0n;
  for (const row of R) for (const x of row) for (const y of row) if (x!==y) {
    const score = BigInt(x)**3n - BigInt(y)**3n;
    assert.equal(score % rr, 0n);
    const phase = Number(((score/rr)%rr+rr)%rr);
    H[phase]++;
    N++;
  }
  const S = Array(r).fill(0n);
  for (let a=0; a<r; a++) for (let b=0; b<r; b++) S[(a+b)%r]+=H[a]*H[b];
  const congruent = S.reduce((s,x)=>s+x*x,0n);
  const tot = N**4n;
  const relative = Number(congruent*rr)/Number(tot);
  assert.ok(relative > 1.5);
  assert.equal(new Set(A.map(x=>String(BigInt(x)**3n%rr2))).size, A.length);
  data.push({prime:r, chords:String(N), qSquaredCongruence:String(congruent), overUniform:relative});
}
console.log(JSON.stringify({height:M, roots:A.length, data}));
