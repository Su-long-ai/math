#!/usr/bin/env node
// Finite exact-integer verification, not an asymptotic test.
"use strict";
const check = (truth, what) => { if (!truth) throw Error(what); };
function smooth(x, primes) {
  for (const p of primes) while (x % p === 0) x /= p;
  return x === 1;
}
const A = Array.from({length: 18}, (_, i) => i + 1)
  .filter(x => smooth(x, [2, 3, 5]));
const cubes = A.map(x => x ** 3);
const signs = [1,1,1,1,-1,-1,-1,-1];
const bits = x => [...x.toString(2)].filter(c => c === "1").length;
const slots = (mask, yes) => signs.filter((_, i) => Boolean(mask & (1 << i)) === yes);
function convolve(s) {
  let m = new Map([[0, 1]]);
  for (const sign of s) {
    const next = new Map();
    for (const [v, count] of m)
      for (const a of cubes) next.set(v + sign*a, (next.get(v + sign*a) || 0) + count);
    m = next;
  }
  return m;
}
const sumsq = m => [...m.values()].reduce((acc, x) => acc + x*x, 0);
const E6 = sumsq(convolve([1,1,1]));
const E8 = sumsq(convolve([1,1,1,1]));
function complete(t) {
  const rows = new Map();
  for (const a of cubes) for (const b of cubes) for (const c of cubes) {
    const w = t[0]*a + t[1]*b + t[2]*c;
    rows.set(w, (rows.get(w) || 0) + 1);
  }
  return rows;
}
let num = 0, loads = new Set();
for (let mask = 0; mask < 256; mask++) {
  if (bits(mask) !== 5) continue;
  const t = slots(mask, false), s = slots(mask, true);
  const r3 = convolve(t);
  const r5 = convolve(s.map(x => -x));
  const comp = complete(t);
  check(sumsq(r3) === E6, "remaining sign pattern altered E6");
  let pooled = 0, mass = 0, raw = 0;
  for (const [c, r] of r5) {
    pooled += r * (r3.get(c) || 0)**2;
    mass += r * (r3.get(c) || 0);
  }
  for (const a of cubes) for (const b of cubes) for (const c of cubes)
    for (const d of cubes) for (const e of cubes) {
      const target = -s[0]*a-s[1]*b-s[2]*c-s[3]*d-s[4]*e;
      raw += (comp.get(target) || 0)**2;
    }
  check(mass === E8 && pooled === raw, "five-prefix grouping/total");
  loads.add(pooled);
  num++;
}
check(num === 56 && loads.size > 1, "test coverage");
let compare = 0;
for (let mask = 0; mask < 256; mask++) {
  if (bits(mask) !== 4) continue;
  for (let j = 0; j < 8; j++)
    if (!(mask & (1 << j))) {
      check(bits(mask | (1 << j)) === 5, "coordinate extension");
      compare++;
    }
}
check(compare === 70 * 4, "cut count");
const B = 2.58780854 + 3.24871567, eps = 1/256, th = 1/8;
const costs = [4+th+0.4*1.01+eps, (4+th+B)/2+eps];
check(Math.max(...costs) < 5, "no quantitative pruning gap");
console.log(JSON.stringify({n: A.length, E6, E8, prefixes: num, pooledLoads: [...loads],
  extensions: compare, costs}));
