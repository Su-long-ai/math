'use strict';
const assert = require('node:assert/strict');
const m = (v, p) => ((v % p) + p) % p;
const inv = (v, p) => {
  for (let i = 1n; i < p; i++) if (m(i * v, p) === 1n) return i;
  throw Error('nonunit');
};
const f = x => x ** 3n;
const z = ([a, b, c, d]) => [a - b, c - d, f(a) - f(b), f(a) - f(b) - f(c) + f(d)];
const E = [195n, 272n, 416n, 344n], F = [106n, 340n, 348n, 331n];
const p = 30029n, q = 23n, h0 = 5n;
const [j, k, g, t] = z(E), [r, s, G, T] = z(F);
const num = (g - G) * (j * k - r * s), den = (j - r) * (k - s);
assert.equal(new Set([...E, ...F]).size, 8);
assert.equal(t, T);
assert.equal(t, -43992485n);
assert.equal(t % p, 0n);
assert.equal(m(t, q), 6n);
assert.notEqual(m(j * k * r * s * den, q), 0n);
assert.equal(num, -39782994426n);
assert.equal(den, 8635n);
assert.notEqual(num, h0 * den);
assert.equal(m(num - h0 * den, q), 0n);
const lambda = m((g - G) * inv(j - r, q), q);
assert.equal(lambda, 12n);
const key = (j, k, g) => [m(g - lambda * j, q), m(j * k - h0 * inv(lambda, q) * k, q)];
assert.deepEqual(key(j, k, g), [19n, 15n]);
assert.deepEqual(key(r, s, G), key(j, k, g));
assert.equal(s * (num * (j - r) - den * r * (g - G)),
             k * (num * (j - r) - den * j * (g - G)));
const counts = [0, 0, 0, 0, 0];
for (const p of [5n, 7n, 11n]) {
  for (let a = 1n; a < p; a++) for (let b = 1n; b < p; b++) {
    for (let c = 1n; c < p; c++) for (let d = 1n; d < p; d++) {
      for (let dg = 0n; dg < p; dg++) for (let h = 1n; h < p; h++) {
        let actual = 0n;
        for (let l = 1n; l < p; l++) {
          if (m(dg - l * (a - c), p) === 0n &&
              m(l * (a * b - c * d) - h * (b - d), p) === 0n) actual++;
        }
        const typ = a === c ? (b === d ? (dg === 0n ? 0 : 1) : 2) : b === d ? 3 : 4;
        counts[typ]++;
        const want = typ === 0 ? p - 1n :
          typ === 2 && dg === 0n ? 1n :
          typ === 4 && m(dg * (a * b - c * d) - h * (a - c) * (b - d), p) === 0n ? 1n : 0n;
        assert.equal(actual, want);
      }
    }
  }
}
assert.deepEqual(counts, [1280, 11552, 107520, 107520, 931680]);
console.log(JSON.stringify({ cases: counts.reduce((a, b) => a + b), counts, q: Number(q), h0: Number(h0), lambda: Number(lambda) }));

const R = [
  [1n, 9n, 25n, 26n], [82n, 76n, 193n, 192n],
  [83n, 85n, 42n, 49n], [187n, 223n, 142n, 195n]
];
const Q = (x, y) => x*x + x*y + y*y;
const phi = ([x, y], [u, v], p) => m(
  (f(u)-f(x)) * ((x-y)*Q(u,v)-(u-v)*Q(x,y)) *
  inv((u-x)*Q(v,y)-(v-y)*Q(u,x), p), p);
const vs = [];
assert.equal(new Set(R.flat()).size, 16);
for (const x of [1n,-1n]) for (const y of R.flat()) {
  assert.notEqual(m(x*y,1223n), 0n);
  assert.notEqual(m(x*f(y),1223n), 0n);
}
assert.equal(new Set(R.flat().flatMap(y => [m(y,1223n), m(-y,1223n)])).size, 32);
assert.equal(new Set(R.flat().flatMap(y => [m(f(y),1223n), m(-f(y),1223n)])).size, 32);
for (const [e, i, p] of [[0,2,11n],[0,3,11n],[1,2,11n],[1,3,11n],
                         [0,2,1223n],[0,3,1223n],[1,2,1223n],[1,3,1223n]]) {
  const [j,k,g,t]=z(R[e]), [r,s,G,T]=z(R[i]);
  assert.equal(t,1223n); assert.equal(t,T);
  if (p===11n) {
    assert.equal(m(t,p),2n);
    for(const [J,K,g0] of [[j,k,g],[r,s,G]]) {
      assert.equal(m(g0-6n*J,p),2n);
      assert.equal(m(J*K-5n*inv(6n,p)*K,p),7n);
    }
  }
  const Hn=(g-G)*(j*k-r*s), Hd=(j-r)*(k-s);
  const H=m(Hn*inv(Hd,p),p);
  const Vterm=m(t*(k*inv(k-j,p)+r*inv(s-r,p)),p);
  if (p===11n) { assert.equal(H,5n); assert.notEqual(Hn,5n*Hd); }
  else assert.equal(Vterm,0n);
  const a=R[e].slice(0,2),b=R[e].slice(2),c=R[i].slice(0,2),d=R[i].slice(2);
  const v=m(phi(a,c,p)*phi(b,d,p)*inv(phi(a,b,p)*phi(c,d,p),p),p);
  assert.notEqual(v,0n);
  vs.push(Number(v));
}
assert.deepEqual(vs,[4,7,7,2,586,564,136,1070]);
const hol=m(4n*2n*inv(7n*7n,11n),11n);
assert.equal(hol,6n); assert.equal(m(hol**5n,11n),10n);
console.log(JSON.stringify({mixedRectangle: vs, quadraticHolonomy: Number(hol)}));
