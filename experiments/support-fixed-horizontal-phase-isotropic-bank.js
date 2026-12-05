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
