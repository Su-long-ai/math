#!/usr/bin/env node
"use strict";

function mod(a, p) {
  const r = a % p;
  return r < 0 ? r + p : r;
}

function powmod(a, e, p) {
  let x = BigInt(mod(a, p));
  let n = BigInt(e);
  const P = BigInt(p);
  let out = 1n;
  while (n > 0n) {
    if (n & 1n) out = (out * x) % P;
    x = (x * x) % P;
    n >>= 1n;
  }
  return Number(out);
}

function inv(a, p) {
  if (mod(a, p) === 0) throw new Error("division by zero");
  return powmod(a, p - 2, p);
}

function legendre(a, p) {
  a = mod(a, p);
  if (a === 0) return 0;
  return powmod(a, (p - 1) / 2, p) === 1 ? 1 : -1;
}

function squareRoots(a, p) {
  a = mod(a, p);
  const out = [];
  for (let x = 0; x < p; x++) {
    if (mod(x * x, p) === a) out.push(x);
  }
  return out;
}

function findSqrt(a, p) {
  const roots = squareRoots(a, p);
  if (!roots.length) throw new Error(`no square root of ${a} mod ${p}`);
  return roots[0];
}

function recordFamily(p) {
  const a = findSqrt(-3, p);
  const inv2 = inv(2, p);
  const inv4 = inv(4, p);
  const inv8 = inv(8, p);

  const m = mod(-1 - a, p);
  const kappa = mod(3 * inv8 - 3 * inv(mod(4 * a, p), p), p);
  const D = mod((1 - 3 * inv(a, p)) * inv4, p);
  const etaCoeff = mod(3 * inv8 * mod(m * m - 1, p), p);
  if (etaCoeff === 0) throw new Error("neutral eta coefficient");

  const P = x => mod(x * x * x + kappa * x, p);
  const records = [];

  for (let s = 0; s < p; s++) {
    const Sigma = s;
    const h = mod(a * s + 1, p);
    const Tau = s;
    const k = mod(m * s, p);

    const rhs = mod(
      -h * h * h
      - 3 * h * Sigma * Sigma
      + 6 * h * Tau
      + 6 * k * Sigma
      + 8 * kappa * h,
      p
    );
    if (rhs !== mod(8 * D, p)) {
      throw new Error(`level identity failed p=${p}, s=${s}`);
    }

    const Splus = mod((Sigma + h) * inv2, p);
    const Sminus = mod((Sigma - h) * inv2, p);
    const Qplus = mod((Tau + k) * inv2, p);
    const Qminus = mod((Tau - k) * inv2, p);
    const DeltaPlus = mod(2 * Qplus - Splus * Splus, p);
    const DeltaMinus = mod(2 * Qminus - Sminus * Sminus, p);

    if (legendre(DeltaPlus, p) !== 1 || legendre(DeltaMinus, p) !== 1) {
      continue;
    }

    const dplus = findSqrt(DeltaPlus, p);
    const dminus = findSqrt(DeltaMinus, p);
    const x = mod((Splus + dplus) * inv2, p);
    const w = mod((Splus - dplus) * inv2, p);
    const y = mod((Sminus + dminus) * inv2, p);
    const z = mod((Sminus - dminus) * inv2, p);

    const check = {
      Sigma: mod(x + y + z + w, p),
      h: mod(x - y - z + w, p),
      Tau: mod(x*x + y*y + z*z + w*w, p),
      k: mod(x*x - y*y - z*z + w*w, p),
      D: mod(P(x) - P(y) - P(z) + P(w), p)
    };
    if (
      check.Sigma !== Sigma || check.h !== h ||
      check.Tau !== Tau || check.k !== k || check.D !== D
    ) {
      throw new Error(`physical reconstruction failed p=${p}, s=${s}`);
    }

    records.push({s, roots:[x,y,z,w], Sigma, h, Tau, k});
  }

  const incidence = new Map();
  for (const rec of records) {
    for (const r of new Set(rec.roots)) {
      if (!incidence.has(r)) incidence.set(r, []);
      incidence.get(r).push(rec.s);
    }
  }
  const maxRootIncidence = Math.max(0, ...[...incidence.values()].map(v => v.length));
  if (maxRootIncidence > 4) {
    throw new Error(`root incidence >4 at p=${p}: ${maxRootIncidence}`);
  }

  // Greedy globally root-disjoint subfamily.
  const used = new Set();
  const disjoint = [];
  for (const rec of records) {
    if (rec.roots.some(r => used.has(r))) continue;
    disjoint.push(rec);
    for (const r of rec.roots) used.add(r);
  }

  // Every pair in the selected family lies on the exact C04 natural edge
  // equation for the color determined by c = Delta Sigma.
  for (const q of disjoint) {
    for (const r of disjoint) {
      if (q === r) continue;
      const c = mod(r.Sigma - q.Sigma, p);
      if (c === 0) throw new Error("duplicate Sigma in disjoint family");
      const z = mod(r.Tau - q.Tau, p);
      const y = mod(r.k - q.k, p);
      const eta = mod(etaCoeff * c, p);
      const lhs = mod(y*y - z*z, p);
      const rhs = mod(8 * eta * inv(3, p) * c, p);
      if (z === 0 || eta === 0 || lhs !== rhs) {
        throw new Error(`natural edge equation failed p=${p}`);
      }
    }
  }

  return {p, a, m, kappa, D, etaCoeff, records, disjoint, maxRootIncidence};
}

function traceSurvivorCount(p) {
  const C = [];
  for (let c = 1; c < p; c++) C.push(c);
  const buckets = new Map();
  for (const a of C) {
    for (const b of C) {
      const key = `${mod(a+b,p)},${mod(a*b,p)}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
  }
  let count = 0;
  for (const n of buckets.values()) count += n*n;
  const expected = 2*C.length*C.length - C.length;
  if (count !== expected) {
    throw new Error(`sum/product survivor count mismatch p=${p}: ${count} != ${expected}`);
  }
  return {K:C.length, count, expected, averageS4Fourth: count/(p*p*p)};
}

const primes = [19, 31, 37, 43, 61, 67, 73, 79, 97, 103, 109];
for (const p of primes) {
  if (p % 3 !== 1) continue;
  const fam = recordFamily(p);
  const tr = traceSurvivorCount(p);
  console.log(JSON.stringify({
    p,
    sqrtMinus3: fam.a,
    goodPhysicalRecords: fam.records.length,
    greedyRootDisjoint: fam.disjoint.length,
    maxRootIncidence: fam.maxRootIncidence,
    shiftColors: tr.K,
    fullCharacterS4Fourth: tr.averageS4Fourth,
    targetOrder: 1/p
  }));
}

console.log("PASS c06 z/eta color replication + global-character stress");
