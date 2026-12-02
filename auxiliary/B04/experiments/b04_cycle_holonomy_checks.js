// node auxiliary/B04/experiments/b04_cycle_holonomy_checks.js
'use strict';
const p = 101;
const mod = x => ((x % p) + p) % p;
const inv = x => {
  x = mod(x);
  for (let y = 1; y < p; y++) if (mod(x * y) === 1) return y;
  throw new Error(\`nonunit \${x}\`);
};
const eq = (x, msg) => { if (!x) throw new Error(msg); };

function coefficients(alpha, L) {
  const A1 = mod(2 * alpha * L + alpha * alpha - 1);
  const A2 = mod(3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1);
  const C = mod(A1 * A1 - 4 * inv(3) * A2 * (alpha - 1));
  const E = mod(A2 - 3 * A1 + 3 * (alpha - 1));
  const mus = [];
  for (let mu = 0; mu < p; mu++) {
    if (mod(A2 * (mu - 1) ** 2 + 3 * A1 * (mu - 1) + 3 * (alpha - 1)) === 0) mus.push(mu);
  }
  return { alpha, L, A1, A2, C, E, mus };
}

function formalData(shape, D) {
  const { A1, A2, alpha, mus } = shape;
  eq(A2 !== 0 && mus.length === 2, 'generic quadratic branch');
  return mus.map(mu => {
    const den = mod(2 * A2 * (mu - 1) + 3 * A1);
    eq(den !== 0, 'simple leading branch');
    const nu = mod(-3 * (alpha - 1) * D * inv(den));
    const xi = mod(-A2 * nu * nu * inv(den));
    return { mu, nu, xi };
  });
}

function holonomies(shapes, D) {
  const branchData = shapes.map(s => formalData(s, D));
  const out = [];
  for (let mask = 0; mask < (1 << shapes.length); mask++) {
    let M = 1, H1 = 0, H2 = 0;
    const chosen = [];
    for (let i = 0; i < shapes.length; i++) {
      const b = branchData[i][(mask >> i) & 1];
      chosen.push(b);
      const nextH2 = mod(b.mu * H2 - b.nu * H1 * inv(M * M) + b.xi * inv(M * M * M));
      const nextH1 = mod(b.mu * H1 + b.nu * inv(M));
      const nextM = mod(b.mu * M);
      M = nextM; H1 = nextH1; H2 = nextH2;
    }
    out.push({ mask, M, H1, H2, chosen });
  }
  return out;
}

// For P(X)=X^3+kappa X, the mod-p switch equation in anchor w and
// graph step r=z-w is A2*r^2 + 3*A1*w*r + (alpha-1)*(3*w^2+kappa)=0.
function nextRoots(w, shape, kappa) {
  const { A1, A2, alpha } = shape;
  const out = [];
  for (let r = 0; r < p; r++) {
    if (mod(A2 * r * r + 3 * A1 * w * r + (alpha - 1) * (3 * w * w + kappa)) === 0) out.push(mod(w + r));
  }
  return out;
}

function closedCycles(shapes, kappa) {
  const cycles = [];
  for (let w0 = 0; w0 < p; w0++) {
    let states = [{ w: w0, path: [w0] }];
    for (const shape of shapes) {
      const next = [];
      for (const state of states) {
        for (const z of nextRoots(state.w, shape, kappa)) next.push({ w: z, path: [...state.path, z] });
      }
      states = next;
    }
    for (const state of states) if (state.w === w0) cycles.push(state.path);
  }
  return cycles;
}

function record(w, z, shape) {
  const r = mod(z - w), { alpha, L } = shape;
  return [mod(w + (L + alpha) * r), mod(w + L * r), mod(z), mod(w)];
}

function verifyRainbowCycle(path, shapes, kappa) {
  const records = shapes.map((s, i) => record(path[i], path[i + 1], s));
  const allRoots = records.flat();
  const g = records.map(([x, y]) => mod((x ** 3 + kappa * x) - (y ** 3 + kappa * y)));
  for (let i = 0; i < records.length; i++) {
    const [x, y, z, w] = records[i];
    eq(mod((x ** 3 + kappa * x) - (y ** 3 + kappa * y)) === mod((z ** 3 + kappa * z) - (w ** 3 + kappa * w)), 'two actual switched scores');
    eq(new Set(records[i]).size === 4, 'four roots distinct on each edge');
  }
  eq(new Set(allRoots).size === 3 * shapes.length, 'all physical roots distinct on the cycle');
  eq(new Set(g).size === shapes.length && g.every(x => x !== 0), 'row colours are nonzero and rainbow');
  eq(new Set(shapes.map(s => \`\${s.alpha}:\${s.L}\`)).size === shapes.length, 'switch shapes rainbow');
  return { records, g };
}

// D=0: pure cube. Every conic splits into two scaling maps. Their chosen
// multipliers multiply to 1, so the composite is identically the identity.
const purePairs = [[62,73],[26,89],[68,50],[2,96]];
const pureShapes = purePairs.map(([a,L]) => coefficients(a,L));
const pureBranch = [79,24,64,47];
const pureMu = pureShapes.map((s, i) => {
  eq(s.mus.includes(pureBranch[i]), 'selected pure-cube multiplier is a branch');
  return pureBranch[i];
});
eq(pureMu.reduce((v, x) => mod(v * x), 1) === 1, 'pure-cube holonomy product');
const purePath = [1,79,78,43,1];
eq(pureShapes.every((s, i) => nextRoots(purePath[i], s, 0).includes(purePath[i+1])), 'pure-cube path follows the quadratic switches');
const pureWitness = verifyRainbowCycle(purePath, pureShapes, 0);
eq(closedCycles(pureShapes, 0).length >= p, 'pure-cube identity branch supplies a full modular anchor family');
eq(holonomies(pureShapes, 0).some(h => h.M === 1 && h.H1 === 0 && h.H2 === 0), 'pure-cube identity jet');

// D=3: a generic depressed cubic X^3+X. No branch has a zero holonomy
// jet (M,H1,H2)=(1,0,0); one branch cancels M and H1 but not H2.
const genericPairs = [[31,38],[64,93],[54,81],[68,51]];
const genericShapes = genericPairs.map(([a,L]) => coefficients(a,L));
eq(genericShapes.every(s => s.A2 !== 0 && s.C !== 0 && s.E !== 0), 'generic bidegree-(2,2) irreducible stratum');
const genericHol = holonomies(genericShapes, 3);
eq(!genericHol.some(h => h.M === 1 && h.H1 === 0 && h.H2 === 0), 'no identity component through third Laurent coefficient');
eq(genericHol.some(h => h.M === 1 && h.H1 === 0 && h.H2 !== 0), 'second nontrivial holonomy defect is detected');
const genericCycles = closedCycles(genericShapes, 1);
eq(genericCycles.length === 2, 'generic finite-field cycle count');
const genericPath = [36,97,1,86,36];
eq(genericCycles.some(c => c.join(',') === genericPath.join(',')), 'generic witness is a closed cycle');
const genericWitness = verifyRainbowCycle(genericPath, genericShapes, 1);

console.log(JSON.stringify({
  pureCube: { shapes: purePairs, multipliers: pureMu, path: purePath, records: pureWitness.records, rowColors: pureWitness.g, closedCycleCount: closedCycles(pureShapes, 0).length },
  generic: { shapes: genericPairs, path: genericPath, records: genericWitness.records, rowColors: genericWitness.g, closedCycleCount: genericCycles.length,
    identityJets: genericHol.filter(h => h.M === 1 && h.H1 === 0).map(h => ({mask:h.mask,H2:h.H2})) }
}, null, 2));