'use strict';

const assert = require('node:assert/strict');
const mod = (a, q) => ((a % q) + q) % q;
const dot = (a, b) => a.reduce((s, x, j) => s + x * b[j], 0);
const inc = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);
const sum = (a) => [...a].reduce((s, x) => s + x, 0);
const squares = (m) => sum([...m.values()].map((v) => v * v));
const convolve = (a, b) => {
  const out = new Map();
  for (const [x, u] of a) for (const [y, v] of b) inc(out, x + y, u * v);
  return out;
};
const moments = (roots, f) => {
  const scores = new Map(roots.map((a) => [f(a), 1]));
  const D = convolve(scores, new Map([...scores].map(([k, v]) => [-k, v])));
  return { scores, D, full: convolve(D, D) };
};
const autocorrelation = (m) => {
  const out = new Map();
  for (const [x, u] of m) for (const [y, v] of m) inc(out, x - y, u * v);
  return out;
};
const atShift = (m, d) => sum([...m].map(([x, v]) => v * (m.get(x - d) || 0)));
const pair = (D, c) => sum([...D].map(([d, v]) => v * (c.get(d) || 0)));
const big = BigInt;
const prod = (a, b) => big(a) * big(b);

{
  const roots = [1, 2, 3, 4, 6, 8, 9];
  const { scores, D, full } = moments(roots, x => x ** 3 + 3 * x);
  const S2 = convolve(scores, scores), S3 = convolve(S2, scores), S4 = convolve(S2, S2);
  const T4 = squares(D), T6 = squares(S3), T8 = squares(full);
  assert.equal(T4, squares(S2));
  assert.equal(T8, squares(S4));
  assert(prod(T6, T6) <= prod(T4, T8));
  const unrestricted = autocorrelation(full);
  assert.equal(unrestricted.get(0), T8);
  for (const ell of [7, 11]) {
    const classes = Array.from({ length: ell }, () => new Map());
    for (const [k, v] of full) classes[mod(k, ell)].set(k, v);
    const merged = new Map();
    let I = 0, T = 0;
    for (const C of classes) {
      const Tc = squares(C), A = autocorrelation(C), Ic = pair(D, A);
      T += Tc;
      I += Ic;
      assert.equal(A.get(0) || 0, Tc);
      assert(prod(Tc, Tc) <= prod(Ic, T6));
      for (const [d, v] of A) {
        assert.equal(mod(d, ell), 0);
        inc(merged, d, v);
      }
    }
    assert.equal(T, T8);
    assert.equal(I, pair(D, merged));
    assert(big(ell) * big(I) * big(T6) >= prod(T8, T8));
    const genuinelyUnshifted = [...unrestricted].find(([d, v]) => mod(d, ell) !== 0 && v > 0);
    assert(genuinelyUnshifted);
    for (const [d, v] of unrestricted) assert.equal(merged.get(d) || 0, mod(d, ell) === 0 ? v : 0);
    const d = genuinelyUnshifted[0];
    assert.equal(atShift(full, d), unrestricted.get(d));
    assert.equal(merged.get(d) || 0, 0);
    // B_ell can be read from p-agnostic actual score residue banks or from
    // the full polynomial. Its original double-law expectation is exact.
    const explicitChords = new Map();
    for (const a of roots) for (const b of roots) {
      const delta = (a ** 3 + 3 * a) - (b ** 3 + 3 * b);
      if (mod(delta, ell) === 0) inc(explicitChords, delta);
    }
    assert.deepEqual(new Map([...D].filter(([d]) => mod(d, ell) === 0)), explicitChords);
    let A = 0n, Aproj = 0n, B = 0n, Bproj = 0n, alias = 0n;
    for (const [d, c] of explicitChords) if (d) {
      const v = big(unrestricted.get(d) || 0), vProj = big(merged.get(d) || 0);
      alias += big(c);
      A += big(c) * v;
      B += big(c) * v * v;
      Aproj += big(c) * vProj;
      Bproj += big(c) * vProj * vProj;
    }
    assert(A > 0n && B > 0n);
    assert(A * A <= alias * B);
    assert.equal(A, Aproj);
    assert.equal(B, Bproj);
    let rawA = 0n, rawB = 0n;
    for (const a of roots) for (const b of roots) {
      if (mod(a - b, ell) !== 0) continue;
      const d = (a ** 3 + 3 * a) - (b ** 3 + 3 * b);
      const v = big(unrestricted.get(d) || 0);
      rawA += v;
      rawB += v * v;
    }
    assert(3n * rawA >= A + big(roots.length) * big(T8));
    assert(3n * rawB >= B + big(roots.length) * big(T8) ** 2n);
  }
  console.log('PASS: exact actual m_C, T4/T6/T8; residue mixture and Fourier projection; same-residue first and double original weight agree with projection; a generic unshifted mode is lost');
}

const f = x => x ** 3 + x;
const U = r => f(r[0]) - f(r[1]);
const C = r => U(r) - f(r[2]) + f(r[3]);
const label = (r, c) => dot(r.map(f), c);
const scoreIsolated = (p, max) => {
  const roots = [], abs = new Set();
  for (let x = 1; x <= max; x++) {
    const s = Math.min(mod(f(x), p), mod(-f(x), p));
    if (s === 0 || abs.has(s)) continue;
    abs.add(s);
    roots.push(x);
  }
  return roots;
};
function fullBins(p, roots, fixtures) {
  const exact = new Map(), residues = new Map();
  for (const a of roots) for (const b of roots) if (a !== b) {
    const d = f(a) - f(b);
    const item = [a, b];
    for (const [m, k] of [[exact, d], [residues, mod(d, p)]]) {
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(item);
    }
  }
  return fixtures.map(source => {
    const rows = [];
    for (const [a, b] of residues.get(mod(U(source), p))) {
      for (const [c, d] of exact.get(f(a) - f(b) - C(source)) || []) {
        if (new Set([a, b, c, d]).size === 4) rows.push([a, b, c, d]);
      }
    }
    assert(rows.some(r => r.join() === source.join()));
    assert(rows.every(r => C(r) === C(source) && mod(U(r), p) === mod(U(source), p)));
    return rows;
  });
}

{
  const p = 53, a = [5, 11, 17, 26], b = [13, 3, 1, 21], c = [-2, -2, -2, 1];
  const [rows] = fullBins(p, scoreIsolated(p, 33), [a]);
  assert(rows.some(r => r.join() === b.join()));
  assert.equal(label(a, c), label(b, c));
  assert.notEqual(U(a), U(b));
  const exactAtoms = new Map();
  for (const x of rows) {
    const z = label(x, c);
    if (!exactAtoms.has(z)) exactAtoms.set(z, new Set());
    exactAtoms.get(z).add(U(x));
  }
  const kept = rows.filter(r => exactAtoms.get(label(r, c)).size === 1);
  assert(kept.length < rows.length);
  assert(!kept.some(r => [a.join(), b.join()].includes(r.join())));
  console.log('PASS: p=53 true unequal-score collision removed in a physical bin; rows ' + rows.length + ' -> ' + kept.length);
}

function checkAuxiliaryCongruences(kept, c) {
  let distinctResidueCollisions = 0;
  for (const ell of [2, 3, 5, 7, 11, 13, 17, 19, 23]) {
    const residues = new Map(), exact = new Map();
    for (const x of kept) {
      inc(exact, label(x, c));
      inc(residues, mod(label(x, c), ell));
    }
    let explicit = 0;
    for (const x of kept) for (const y of kept) {
      const delta = label(x, c) - label(y, c);
      if (delta !== 0 && mod(delta, ell) === 0) explicit++;
    }
    assert.equal(squares(residues), squares(exact) + explicit);
    for (const cutoff of [1, 2, 4]) {
      const left = new Map();
      let removed = 0;
      for (const row of kept) {
        const z = mod(label(row, c), ell);
        if (residues.get(z) > cutoff) removed++;
        else inc(left, z);
      }
      assert([...left.values()].every(v => v <= cutoff));
      assert(cutoff * removed <= squares(residues));
    }
    distinctResidueCollisions += explicit;
  }
  return distinctResidueCollisions;
}

{
  const p = 521, E = [[5,64,11,32],[42,120,3,55],[5,120,11,32],[42,64,3,55]];
  const F = [[189,137,164,8],[248,182,250,170],[2,98,97,54],[203,259,23,208]];
  const alt = [1, 1, -1, -1];
  assert.equal(new Set([...E[0], ...E[1], ...F.flat()]).size, 24);
  const palette = scoreIsolated(p, 260), bins = fullBins(p, palette, E);
  for (let i = 0; i < 4; i++) {
    assert(bins[i].some(r => r.join() === F[i].join()));
    assert.deepEqual([E[0][i], E[1][i]].sort(), [E[2][i], E[3][i]].sort());
    assert.notEqual(U(E[i]), U(F[i]));
  }
  let nativeAuxiliaryIncidences = 0;
  for (const bin of bins) {
    // First-root score cannot have mixed-U exact ties at a score-injective
    // prime: identical first root forces the second by U modulo p.
    const c = [1, 0, 0, 0], atom = new Map();
    for (const row of bin) {
      const z = label(row, c);
      if (atom.has(z)) assert.equal(atom.get(z), U(row));
      atom.set(z, U(row));
    }
    nativeAuxiliaryIncidences += checkAuxiliaryCongruences(bin, c);
  }
  assert(nativeAuxiliaryIncidences > 0);
  console.log('PASS: actual p=521 bin auxiliary congruence incidence identity; distinct-integer auxiliary collisions ' + nativeAuxiliaryIncidences);
  assert.equal(dot(alt, F.map(C)), 0);
  assert.equal(dot(alt, F.map(U)), 23354346);
  assert.equal(mod(dot(alt, F.map(U)), p), 0);
  const fresh = F.slice(1).flatMap(r => r.slice(0, 3).map(f));
  const nonzeroTerms = [];
  const expand = (i, v, hasWord) => {
    if (i === fresh.length) {
      if (hasWord) nonzeroTerms.push(v);
      return;
    }
    for (const c of [-1, 0, 1]) expand(i + 1, v + c * fresh[i], hasWord || c !== 0);
  };
  expand(0, 0, false);
  assert.equal(nonzeroTerms.length, 3 ** 9 - 1);
  assert(nonzeroTerms.every(x => x !== 0));
  const prime = q => q >= 2 && Array.from({ length: Math.floor(Math.sqrt(q)) - 1 }, (_, i) => i + 2).every(d => q % d !== 0);
  let ell;
  for (let q = 10007; q < 200000; q += 2) {
    if (prime(q) && nonzeroTerms.every(v => mod(v, q) !== 0)) { ell = q; break; }
  }
  assert(ell && ell !== p);
  const { full } = moments([...new Set([...E.flat(), ...F.flat()])], f);
  for (const d of [fresh[0], fresh[0] - fresh[1], dot(alt, F.map(U))]) {
    assert.notEqual(mod(d, ell), 0);
    const unshifted = atShift(full, d);
    // Sum unchanged q-specific test frequencies against every projected residue
    // component; no independent random translation of individual coordinates.
    const sameClass = sum([...full].map(([x, v]) =>
      mod(x, ell) === mod(x - d, ell) ? v * (full.get(x - d) || 0) : 0));
    assert.equal(sameClass, 0);
    if (d === fresh[0] - fresh[1]) assert(unshifted > 0);
  }
  console.log('PASS: physical p=521 four-octet exchange; '+nonzeroTerms.length+' fresh nonnative short modes avoid ell='+ell+'; unchanged frequencies projected together');
}

{
  // In F_7 the singleton words 0,...,6 can all be distinct, but four
  // frames already give six 2-subsets and any five give 10 > 7.
  const ell = 7, words = [1, 2, 3, 4, 5], sums = new Map();
  let pairCollision;
  for (let i = 0; i < words.length; i++) for (let j = i + 1; j < words.length; j++) {
    const r = mod(words[i] + words[j], ell);
    if (sums.has(r)) pairCollision = [[i, j], sums.get(r)];
    sums.set(r, [i, j]);
  }
  assert(pairCollision);
  const [X, Y] = pairCollision;
  const Aa = X.filter(x => !Y.includes(x)), Bb = Y.filter(y => !X.includes(y));
  assert(Aa.length > 0 && Bb.length > 0);
  assert.equal(mod(sum(Aa.map(x => words[x])) - sum(Bb.map(y => words[y])), ell), 0);
  console.log('PASS: fixed-k exact modular exclusion has the subset-sum ceiling');
}

{
  // Evaluate the Bernstein tail as an exact rational; the endpoints and
  // strict in-between bounds verify that we used a bounded soft indicator,
  // not a signed Fourier truncation of the physical angular cutoff.
  const pow = (b, k) => big(b) ** big(k);
  const choose = (n, k) => {
    let answer = 1n;
    for (let j = 1; j <= k; j++) answer = (answer * big(n - j + 1)) / big(j);
    return answer;
  };
  const tail = (m, k, u, v) => {
    let z = 0n;
    for (let j = k; j <= m; j++) z += choose(m, j) * pow(u, j) * pow(v - u, m - j);
    return [z, pow(v, m)];
  };
  const m = 100, k = 20;
  const [low, lden] = tail(m, k, 1, 10), [high, hden] = tail(m, k, 2, 5);
  assert(low > 0n && high < hden);
  assert(10n * low < lden && 10n * (hden - high) < hden);
  assert.equal(tail(m, k, 0, 1)[0], 0n);
  assert.equal(tail(m, k, 1, 1)[0], 1n);
  console.log('PASS: exact rational positive Bernstein cutoff, with both physical amplitude tails');
}
