// node auxiliary/B04/experiments/b04_tangent_phase_fiber_checks.js
'use strict';
const p = 101;
const mod = x => ((x % p) + p) % p;
const inv = x => {
  x = mod(x);
  for (let y = 1; y < p; y++) if (mod(x * y) === 1) return y;
  throw new Error(\`nonunit \${x}\`);
};
const eq = (x, m) => { if (!x) throw new Error(m); };

function coefficients(alpha, L) {
  const A1 = mod(2 * alpha * L + alpha * alpha - 1);
  const A2 = mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1);
  const C = mod(A1 * A1 - 4 * inv(3) * A2 * (alpha - 1));
  const E = mod(A2 - 3 * A1 + 3 * (alpha - 1));
  return { A1, A2, C, E };
}

function resultantAt(alpha, s, ell, L) {
  const { A1, A2 } = coefficients(alpha, L);
  const B = mod(3 * A1 - 2 * A2);
  const C = mod(A2 - 3 * A1 + 3 * (alpha - 1) * (1 + s));
  const r1 = mod(2 * A2 * (ell - 1) + 3 * A1);
  const r0 = mod(ell * B + 2 * (A2 - 3 * A1 + 3 * (alpha - 1)));
  return mod(A2 * r0 * r0 - B * r0 * r1 + C * r1 * r1);
}

function infinityResultantAt(alpha, s, L) {
  const { A1, A2 } = coefficients(alpha, L);
  const B = mod(3 * A1 - 2 * A2);
  const C = mod(A2 - 3 * A1 + 3 * (alpha - 1) * (1 + s));
  return mod(A2 * B * B - B * B * (2 * A2) + C * (2 * A2) ** 2);
}

function infinityFibre(alpha, s) {
  const solutions = [];
  let resultantRoots = 0;
  let nonzeroResultantValues = 0;
  for (let L = 0; L < p; L++) {
    const { A1, A2, C: disc, E } = coefficients(alpha, L);
    const B = mod(3 * A1 - 2 * A2);
    const C = mod(A2 - 3 * A1 + 3 * (alpha - 1) * (1 + s));
    const res = infinityResultantAt(alpha, s, L);
    if (A2 !== 0) { if (res === 0) resultantRoots++; else nonzeroResultantValues++; }
    if (A2 === 0 || disc === 0 || E === 0) continue;
    for (let mu = 0; mu < p; mu++) {
      const Q = mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1) + 3 * (alpha - 1));
      const Qp = mod(2 * A2 * (mu - 1) + 3 * A1);
      const F = mod(Q + 3 * (alpha - 1) * s);
      if (F === 0 && Qp === 0) solutions.push({ L, mu });
    }
  }
  return { solutions, resultantRoots, nonzeroResultantValues };
}

function finiteFibre(alpha, s, ell) {
  const solutions = [];
  let resultantRoots = 0;
  let nonzeroResultantValues = 0;
  for (let L = 0; L < p; L++) {
    const { A1, A2, C: disc, E } = coefficients(alpha, L);
    if (A2 === 0 || disc === 0 || E === 0) continue;
    const B = mod(3 * A1 - 2 * A2);
    const C = mod(A2 - 3 * A1 + 3 * (alpha - 1) * (1 + s));
    const r1 = mod(2 * A2 * (ell - 1) + 3 * A1);
    const r0 = mod(ell * B + 2 * (A2 - 3 * A1 + 3 * (alpha - 1)));
    const res = resultantAt(alpha, s, ell, L);
    if (res === 0) resultantRoots++; else nonzeroResultantValues++;
    for (let mu = 0; mu < p; mu++) {
      const Q = mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1) + 3 * (alpha - 1));
      const Qp = mod(2 * A2 * (mu - 1) + 3 * A1);
      const F = mod(Q + 3 * (alpha - 1) * s);
      const R = mod((ell - mu) * Qp + 2 * Q);
      if (F === 0 && R === 0) {
        eq(Qp !== 0, 'finite tangent slope requires nonzero Q-prime');
        solutions.push({ L, mu });
      }
    }
  }
  return { solutions, resultantRoots, nonzeroResultantValues };
}

// Deterministic pseudo-random parameter stream; no external dependencies.
let seed = 0x5a17;
function rnd() { seed = (1664525 * seed + 1013904223) >>> 0; return seed % p; }
let maxSolutions = 0;
let maxCase = null;
let samples = 0;
for (let i = 0; i < 256; i++) {
  const alpha = 2 + rnd() % (p - 2);
  const s = rnd();
  const ell = rnd();
  const r = finiteFibre(alpha, s, ell);
  const ri = infinityFibre(alpha, s);
  eq(ri.nonzeroResultantValues > 0, 'infinite-slope resultant polynomial is not identically zero');
  eq(ri.resultantRoots <= 2, 'infinite-slope resultant has at most two generic L roots');
  eq(ri.solutions.length <= 2, 'at most two (L,mu) solutions per alpha at infinite slope');
  eq(r.nonzeroResultantValues > 0, 'finite-slope resultant polynomial is not identically zero');
  eq(r.resultantRoots <= 4, 'finite-slope resultant degree at most four');
  eq(r.solutions.length <= 8, 'at most eight (L,mu) solutions per alpha');
  if (r.solutions.length > maxSolutions) {
    maxSolutions = r.solutions.length;
    maxCase = { alpha, s, ell, solutions: r.solutions };
  }
  samples++;
}

// Force the coefficient-degenerate branches in the nonvanishing proof.
for (const alpha of [2, 7, 17, 100]) {
  const s = mod(inv(alpha - 1));
  for (const ell of [0, 1, 2, 37]) {
    const r = finiteFibre(alpha, s, ell);
    const ri = infinityFibre(alpha, s);
    eq(ri.nonzeroResultantValues > 0 && ri.resultantRoots <= 2 && ri.solutions.length <= 2, 'special infinite-slope fibre bound');
    eq(r.nonzeroResultantValues > 0, 'special s=(alpha-1)^-1 finite resultant nonzero');
    eq(r.resultantRoots <= 4 && r.solutions.length <= 8, 'special finite-slope fibre bound');
  }
  const sValues = [0, mod(inv(alpha))];
  if (mod(alpha + 1) !== 0) sValues.push(mod(inv(alpha + 1)));
  for (const s0 of sValues) {
    const r = finiteFibre(alpha, s0, 1);
    const ri = infinityFibre(alpha, s0);
    eq(ri.nonzeroResultantValues > 0 && ri.resultantRoots <= 2 && ri.solutions.length <= 2, 'ell=1 infinite-slope fibre bound');
    eq(r.nonzeroResultantValues > 0, 'ell=1 finite resultant nonzero');
    eq(r.resultantRoots <= 4 && r.solutions.length <= 8, 'ell=1 finite-slope fibre bound');
  }
}

console.log(JSON.stringify({ p, samples, maxSolutions, maxCase }, null, 2));